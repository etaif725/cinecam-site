"""Run from the site root: python -B -m unittest discover -s tests (Node 22.6+)."""
import hashlib
import io
import json
import re
import subprocess
import unittest
from copy import deepcopy
from pathlib import Path
from unittest.mock import Mock, patch

import share_server


ROOT = Path(__file__).resolve().parents[1]
LANGS = "en es ru uk fr de pt he ar fa ur ja ko zh".split()
CAMERAS = ["b:" + name for name in (
    "coil_v15 street_chase rider_close rider_far scooter cinematic fly_drone fly_drone_dyn "
    "chopper_chase vanilla_close vanilla_normal vanilla_far"
).split()]
SWITCHES = (
    "cam_enabled passenger_cam garage_off drive_hud_enabled hud_rpm hud_fuel hud_nos "
    "arrows_enabled road_enabled signals_enabled hazards_enabled crash_slowmo drunk_enabled "
    "nos_enabled drift_enabled speed_rumble brake_fov drone_autozoom"
).split()
CONTROLS = SWITCHES + "ui_lang cam_input cam_mode camera_preset override_preset picture_preset".split()
LEGACY = dict(version="2.2.0", lang="en", input="mkb", cars="auto", preset="b:low_tight",
              kept_settings=False, answered_setup=True)
REPORT = dict(version="2.2.0", lang="es", settings={"camera": True}, debug={}, session_seconds=5,
              samples={}, events={}, errors=[{"t": 1.5, "text": "test"}])
REPORT_V3 = dict(REPORT, version="3.0.0", lang="ja", report_schema=3, errors={},
                 features={"hud": {"active": False, "reason": "車", "count": 4}},
                 changes=[{"ms": 10, "feature": "hud", "state": "off", "reason": "switch", "value": False}],
                 timeline=[{"ms": 10, "frame": {"fps": 60}}])


def install(mode="fresh", **choices):
    sources = dict.fromkeys(CONTROLS, "default" if mode.endswith("fresh") else "inherited")
    sources.update(dict.fromkeys(choices, "explicit"))
    return dict(version="3.0.0", lang=choices.get("ui_lang", "zh"), input=choices.get("cam_input", ""),
                cars=choices.get("cam_mode", ""), preset=choices.get("camera_preset", ""),
                kept_settings=mode in ("keep", "quiet_keep"), answered_setup=bool(choices),
                setup=dict(schema=3, mode=mode, choices=choices, sources=sources))


def compact(value):
    return json.dumps(value, sort_keys=True, ensure_ascii=False, separators=(",", ":"))


class ReceiverContract:
    def signed(self, path, value):
        status, ticket = self.call("/token", {})
        self.assertEqual(status, 200)
        raw = f"{ticket['token']}\n{ticket['exp']}\n{compact(value)}"
        return {**ticket, "hash": hashlib.sha256(raw.encode()).hexdigest(),
                "answers" if path == "/share" else "report": value}

    def submit(self, path, value, expected=200):
        status, response = self.call(path, self.signed(path, value))
        self.assertEqual(status, expected, response)

    def rows(self, table):
        status, rows = self.call("/admin/" + table, auth="admin")
        self.assertEqual(status, 200)
        return rows

    def test_authorization(self):
        for path in ("/admin/answers", "/admin/bugs"):
            for auth in (None, "player"):
                self.assertEqual(self.call(path, auth=auth)[0], 403)

    def test_installs(self):
        full = dict.fromkeys(SWITCHES, False)
        full.update(cam_input="controller", cam_mode="hotkey", override_preset="off",
                    picture_preset="b:neon_after_dark")
        answers = [LEGACY, install("keep"), install("quiet_fresh"), install("quiet_keep"),
                   install("upgrade", brake_fov=False), install(camera_preset="custom",
                       picture_preset="custom", override_preset="custom")]
        for i, lang in enumerate(LANGS):
            answers.append(install(ui_lang=lang, camera_preset=CAMERAS[i % len(CAMERAS)], **full))
        for item in answers:
            self.submit("/share", item)
        rows = self.rows("answers")
        self.assertGreaterEqual(len(rows), len(answers))
        for expected, row in zip(reversed(answers), rows):
            for key, value in {"setup": None, **expected}.items():
                self.assertEqual(row[key], value)

    def test_reject_invalid_installs(self):
        before = self.rows("answers")
        good = install(cam_enabled=True)
        bad = [
            install(cam_enabled=1), install(cam_mode="all"), install(cam_input="pad"),
            install(camera_preset="u:123"), install(override_preset="private name"),
            install(picture_preset="b:cinematic"), install("invalid"), install(ui_lang="xx"),
            install("keep", hud_rpm=True), install("quiet_keep", cam_mode="auto"),
            install("quiet_fresh", ui_lang="ja"), dict(install("keep"), kept_settings=False),
            install(keep=True), install(folder="C:/private"), dict(good, preset="b:cinematic"),
            dict(good, input="mkb"), dict(good, cars="hotkey"), dict(good, answered_setup=False),
            dict(install(), answered_setup=True), dict(install(ui_lang="ar"), lang="en"),
            dict(good, setup=None), dict(good, folder="path"), dict(LEGACY, preset="u:42"),
        ]
        for change in ({"schema": 4}, {"sources": {}}, {"choices": {}}, {"extra": 1},
                       {"choices": {"cam_enabled": True, "hud_rpm": False}},
                       {"sources": dict(good["setup"]["sources"], hud_nos="inherited")},
                       {"sources": dict(good["setup"]["sources"], hud_nos="unknown")}):
            bad.append(dict(good, setup={**good["setup"], **change}))
        for item in bad:
            with self.subTest(item=item):
                self.submit("/share", item, 403)
        self.assertEqual(self.rows("answers"), before)

    def test_reports(self):
        reports = [REPORT, dict(REPORT, timeline={}), REPORT_V3,
                   dict(REPORT_V3, features={}, changes={}, timeline={})]
        for report in reports:
            self.submit("/bug", report)
        rows = self.rows("bugs")
        self.assertGreaterEqual(len(rows), len(reports))
        for report, row in zip(reversed(reports), rows):
            expected = deepcopy(report)
            for key in ("changes", "timeline", "samples", "events", "errors"):
                if expected.get(key) == {}:
                    expected[key] = []
            self.assertEqual(row["payload"], expected)
            self.assertEqual(row["error_count"], len(report["errors"]))

    def test_report_limits(self):
        report = dict(REPORT_V3, detail="🚗")
        report["detail"] += "x" * (48000 - len(compact(report).encode("utf-16-le")) // 2)
        self.submit("/bug", report)
        self.submit("/bug", dict(report, detail=report["detail"] + "x"), 403)

    def test_reject_invalid_reports(self):
        before = self.rows("bugs")
        for change in ({"report_schema": 4}, {"report_schema": 2}, {"features": []},
                       {"features": {"hud": {"nested": []}}}, {"changes": [{"ms": 0}]},
                       {"changes": [dict(REPORT_V3["changes"][0], ms="1")]},
                       {"timeline": {"bad": 1}}, {"errors": "oops"}, {"lang": "xx"}):
            self.submit("/bug", dict(REPORT_V3, **change), 403)
        self.assertEqual(self.rows("bugs"), before)

    def test_signed_before_normalization_and_single_use(self):
        for path, value in (("/bug", REPORT_V3), ("/share", install(brake_fov=True))):
            body = self.signed(path, value)
            tampered = deepcopy(body)
            if path == "/bug":
                tampered["report"]["errors"] = []
            else:
                tampered["answers"]["setup"]["choices"]["brake_fov"] = False
            self.assertEqual(self.call(path, tampered)[0], 403)
            self.assertEqual(self.call(path, body)[0], 200)
            self.assertEqual(self.call(path, body)[0], 403)


class LocalReceiver(ReceiverContract, unittest.TestCase):
    def setUp(self):
        store = {"tokens": {}, "answers": [], "bugs": []}

        def auth(request, timeout):
            self.assertEqual(request.full_url, "https://mock.invalid/auth/v1/user")
            admin = request.get_header("Authorization") == "Bearer admin"
            user = {"app_metadata": {"role": "cinecam_admin" if admin else "player"},
                    "user_metadata": {"role": "cinecam_admin"}}
            return io.BytesIO(compact(user).encode())

        mocks = patch.multiple(share_server, SUPABASE_URL="https://mock.invalid", SUPABASE_ANON_KEY="test",
                               urlopen=auth, load_store=lambda: deepcopy(store), save_store=store.update)
        mocks.start()
        self.addCleanup(mocks.stop)

    def call(self, path, body=None, auth=None):
        # Route through the real HTTP handler with an in-memory socket.
        data = json.dumps(body, ensure_ascii=False).encode() if body is not None else b""
        method = "POST" if body is not None else "GET"
        headers = f"{method} {path} HTTP/1.0\r\nContent-Length: {len(data)}\r\n"
        if auth:
            headers += "Authorization: Bearer " + auth + "\r\n"
        sock = Mock()
        sock.makefile.return_value = io.BytesIO(headers.encode() + b"\r\n" + data)
        response = io.BytesIO()
        sock.sendall.side_effect = response.write
        share_server.Handler(sock, ("127.0.0.1", 0), None)
        status, payload = response.getvalue().split(b"\r\n\r\n", 1)
        return int(status.split()[1]), json.loads(payload)


class EdgeReceiver(ReceiverContract, unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.edge = subprocess.Popen(
            ["node", "--experimental-strip-types", "tests/edge_receiver.mjs"], cwd=ROOT,
            stdin=subprocess.PIPE, stdout=subprocess.PIPE, text=True, encoding="utf-8",
        )

    @classmethod
    def tearDownClass(cls):
        cls.edge.stdin.close()
        cls.edge.wait(timeout=5)
        cls.edge.stdout.close()

    def call(self, path, body=None, auth=None):
        print(json.dumps(dict(path=path, body=body, auth=auth)), file=self.edge.stdin, flush=True)
        return json.loads(self.edge.stdout.readline())


class SchemaContract(unittest.TestCase):
    def test_fresh_and_upgrade_allowlists(self):
        for filename in ("install_answers.sql", "upgrade_v3.sql"):
            sql = (ROOT / "supabase" / filename).read_text(encoding="utf-8")
            for name, allowed in (
                ("install_answers_lang", set(LANGS)), ("bug_reports_lang", {"", *LANGS}),
                ("install_answers_preset", {"", "custom", "b:low_tight", *CAMERAS}),
            ):
                check = re.search(rf"constraint {name} check \(\s*\w+ in \(([^)]*)\)", sql)
                self.assertIsNotNone(check, f"{filename}: missing {name}")
                self.assertEqual(set(re.findall(r"'([^']*)'", check[1])), allowed)
            self.assertIn("setup jsonb", sql)
            if filename == "upgrade_v3.sql":
                self.assertNotRegex(sql.lower(), r"\b(drop\s+(table|column)|delete|truncate)\b")
