"""Local CineCam share API. Players never receive database credentials."""
from __future__ import annotations

import hashlib
import hmac
import json
import math
import os
import secrets
import time
from decimal import Decimal
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from urllib.error import HTTPError, URLError
from urllib.parse import urlparse
from urllib.request import Request, urlopen

HOST = "127.0.0.1"
PORT = int(os.environ.get("CINECAM_SHARE_PORT", "8787"))
SUPABASE_URL = os.environ.get("CINECAM_SUPABASE_URL", "").rstrip("/")
SUPABASE_ANON_KEY = os.environ.get("CINECAM_SUPABASE_ANON_KEY", "")
TOKEN_TTL = 120
MAX_BODY = 65536
STORE = os.environ.get("CINECAM_SHARE_STORE", os.path.join(os.path.dirname(__file__), "share_data.json"))

LANGS = {"en", "es", "ru", "uk", "fr", "de", "pt", "he", "ar", "fa", "ur", "ja", "ko", "zh"}
CAMERAS = {
    "b:cinematic",
    "b:street_chase",
    "b:coil_v15",
    "b:rider_close",
    "b:rider_far",
    "b:scooter",
    "b:fly_drone",
    "b:fly_drone_dyn",
    "b:chopper_chase",
    "b:vanilla_close",
    "b:vanilla_normal",
    "b:vanilla_far",
}
ANSWER_KEYS = {"version", "lang", "input", "cars", "preset", "kept_settings", "answered_setup"}
MODES = ("fresh", "upgrade", "keep", "quiet_fresh", "quiet_keep")
ENUMS = {
    "ui_lang": LANGS,
    "cam_input": {"controller", "mkb"},
    "cam_mode": {"auto", "hotkey"},
    "camera_preset": CAMERAS | {"custom"},
    "override_preset": CAMERAS | {"off", "custom"},
    "picture_preset": {
        "b:original", "b:vanilla_enhanced", "b:night_drive", "b:the_one", "b:saturday_hue",
        "b:quarter_mile", "b:cape_hour", "b:neon_after_dark", "custom",
    },
}
SWITCHES = {
    "cam_enabled", "passenger_cam", "garage_off", "drive_hud_enabled", "hud_rpm", "hud_fuel",
    "hud_nos", "arrows_enabled", "road_enabled", "signals_enabled", "hazards_enabled",
    "crash_slowmo", "drunk_enabled", "nos_enabled", "drift_enabled", "speed_rumble",
    "brake_fov", "drone_autozoom",
}
CONTROLS = SWITCHES | ENUMS.keys()


def sha256_hex(text: str) -> str:
    return hashlib.sha256(text.encode("utf-8")).hexdigest()


def canonical(answers: dict) -> str:
    return canonical_json(answers)


def canonical_json(value) -> str:
    if value is None:
        return "null"
    if isinstance(value, bool):
        return "true" if value else "false"
    if isinstance(value, int) and not isinstance(value, bool):
        return str(value)
    if isinstance(value, float):
        # Match the report helper's JS number formatting, including small sensor values.
        if not math.isfinite(value):
            return "null"
        if value == 0:
            return "0"
        if 1e-6 <= abs(value) < 1e21:
            return format(Decimal(repr(value)), "f").removesuffix(".0")
        return repr(value).replace("e-0", "e-")
    if isinstance(value, str):
        return json.dumps(value, ensure_ascii=False, separators=(",", ":"))
    if isinstance(value, list):
        return "[" + ",".join(canonical_json(item) for item in value) + "]"
    if isinstance(value, dict):
        parts = []
        for key in sorted(value):
            parts.append(json.dumps(str(key), ensure_ascii=False) + ":" + canonical_json(value[key]))
        return "{" + ",".join(parts) + "}"
    return json.dumps(str(value), ensure_ascii=False)


def load_store() -> dict:
    if not os.path.exists(STORE):
        return {"tokens": {}, "answers": [], "bugs": []}
    with open(STORE, encoding="utf-8") as handle:
        data = json.load(handle)
    data.setdefault("tokens", {})
    data.setdefault("answers", [])
    data.setdefault("bugs", [])
    return data


def save_store(data: dict) -> None:
    with open(STORE, "w", encoding="utf-8") as handle:
        json.dump(data, handle, indent=2)


def valid_answers(answers: dict) -> bool:
    if not isinstance(answers, dict) or answers.keys() - {"setup"} != ANSWER_KEYS:
        return False
    if not all(isinstance(answers[key], str) for key in ("version", "lang", "input", "cars", "preset")):
        return False
    if not (1 <= len(answers["version"]) <= 32 and answers["lang"] in LANGS
            and isinstance(answers["kept_settings"], bool) and isinstance(answers["answered_setup"], bool)):
        return False
    if "setup" not in answers:
        return (
            answers["input"] in ENUMS["cam_input"] | {""}
            and answers["cars"] in ENUMS["cam_mode"] | {""}
            and answers["preset"] in CAMERAS | {"", "b:low_tight"}
        )

    setup = answers["setup"]
    if not isinstance(setup, dict) or setup.keys() != {"schema", "mode", "sources", "choices"}:
        return False
    sources, choices = setup["sources"], setup["choices"]
    if not (setup["schema"] == 3 and setup["mode"] in MODES and isinstance(choices, dict)
            and isinstance(sources, dict) and sources.keys() == CONTROLS):
        return False
    if any(source not in ("explicit", "default", "inherited") for source in sources.values()):
        return False
    mode = setup["mode"]
    if answers["kept_settings"] != (mode in ("keep", "quiet_keep")):
        return False
    if choices and mode not in ("fresh", "upgrade"):
        return False
    if mode in ("fresh", "quiet_fresh") and "inherited" in sources.values():
        return False
    if choices.keys() != {key for key, source in sources.items() if source == "explicit"}:
        return False
    for key, value in choices.items():
        if key in SWITCHES:
            if not isinstance(value, bool):
                return False
        elif not isinstance(value, str) or value not in ENUMS[key]:
            return False
    return (
        answers["answered_setup"] == bool(choices)
        and answers["input"] == choices.get("cam_input", "")
        and answers["cars"] == choices.get("cam_mode", "")
        and answers["preset"] == choices.get("camera_preset", "")
        and answers["lang"] == choices.get("ui_lang", answers["lang"])
    )


def as_list(value):
    if isinstance(value, list):
        return value
    if isinstance(value, dict) and not value:
        return []
    return value


def scalar_fields(row) -> bool:
    return isinstance(row, dict) and all(
        value is None or isinstance(value, (str, bool, int)) or (isinstance(value, float) and math.isfinite(value))
        for value in row.values()
    )


def valid_change(row) -> bool:
    return (
        scalar_fields(row) and type(row.get("ms")) in (int, float) and row["ms"] >= 0
        and all(isinstance(row.get(key), str) for key in ("feature", "state", "reason"))
        and bool(row["feature"])
    )


def valid_report(report: dict) -> bool:
    version, lang = report.get("version"), report.get("lang", "")
    if not (isinstance(version, str) and 1 <= len(version) <= 32
            and isinstance(lang, str) and (not lang or lang in LANGS)
            and isinstance(report.get("settings"), dict) and isinstance(report.get("debug"), dict)
            and all(isinstance(report.get(key), list) for key in ("samples", "events", "errors"))):
        return False
    if "timeline" in report and not isinstance(report["timeline"], list):
        return False
    if report.get("report_schema", 2) == 2:
        return "features" not in report and "changes" not in report
    features = report.get("features")
    return (
        report.get("report_schema") == 3 and isinstance(features, dict)
        and all(key and scalar_fields(fields) for key, fields in features.items())
        and isinstance(report.get("changes"), list) and all(map(valid_change, report["changes"]))
        and isinstance(report.get("timeline"), list)
    )


def supabase_admin(token: str) -> dict | None:
    if not SUPABASE_URL or not SUPABASE_ANON_KEY or not token:
        return None
    req = Request(
        SUPABASE_URL + "/auth/v1/user",
        headers={"Authorization": "Bearer " + token, "apikey": SUPABASE_ANON_KEY},
    )
    try:
        with urlopen(req, timeout=8) as res:
            user = json.loads(res.read().decode("utf-8"))
    except (HTTPError, URLError, TimeoutError, json.JSONDecodeError):
        return None
    role = str((user.get("app_metadata") or {}).get("role") or "")
    return user if role == "cinecam_admin" else None


def take_token(data: dict, token: str, exp: int, digest: str, expect: str, now: int) -> bool:
    record = data["tokens"].get(sha256_hex(token))
    if (
        not record
        or record.get("used_at")
        or record.get("expires_at") != exp
        or exp < now
        or not hmac.compare_digest(digest, expect)
    ):
        return False
    record["used_at"] = now
    return True


class Handler(BaseHTTPRequestHandler):
    def log_message(self, fmt: str, *args) -> None:
        return

    def _cors(self) -> None:
        self.send_header("Access-Control-Allow-Origin", "*")
        self.send_header("Access-Control-Allow-Headers", "Content-Type, Authorization")
        self.send_header("Access-Control-Allow-Methods", "GET, POST, OPTIONS")

    def _json(self, code: int, payload) -> None:
        raw = json.dumps(payload).encode("utf-8")
        self.send_response(code)
        self._cors()
        self.send_header("Content-Type", "application/json")
        self.send_header("Content-Length", str(len(raw)))
        self.end_headers()
        self.wfile.write(raw)

    def _read(self) -> dict:
        length = int(self.headers.get("Content-Length") or 0)
        if length <= 0 or length > MAX_BODY:
            return {}
        return json.loads(self.rfile.read(length).decode("utf-8"))

    def do_OPTIONS(self) -> None:
        self.send_response(204)
        self._cors()
        self.end_headers()

    def do_POST(self) -> None:
        path = urlparse(self.path).path.rstrip("/") or "/"
        now = int(time.time())
        data = load_store()
        if path == "/token":
            token = secrets.token_urlsafe(24)
            exp = now + TOKEN_TTL
            data["tokens"][sha256_hex(token)] = {"expires_at": exp, "used_at": None}
            save_store(data)
            self._json(200, {"token": token, "exp": exp})
            return
        if path == "/share":
            body = self._read()
            token = str(body.get("token") or "")
            exp = int(body.get("exp") or 0)
            digest = str(body.get("hash") or "")
            answers = body.get("answers") or {}
            if not valid_answers(answers):
                self._json(403, {"error": "share rejected"})
                return
            expect = sha256_hex(f"{token}\n{exp}\n{canonical(answers)}")
            if not take_token(data, token, exp, digest, expect, now):
                self._json(403, {"error": "share rejected"})
                return
            row = dict(answers)
            row["id"] = max([int(item.get("id") or 0) for item in data["answers"]] or [0]) + 1
            row["created_at"] = time.strftime("%Y-%m-%dT%H:%M:%SZ", time.gmtime(now))
            data["answers"].insert(0, row)
            save_store(data)
            self._json(200, {"ok": True})
            return
        if path == "/bug":
            body = self._read()
            token = str(body.get("token") or "")
            exp = int(body.get("exp") or 0)
            digest = str(body.get("hash") or "")
            report = body.get("report") or {}
            if not isinstance(report, dict):
                self._json(403, {"error": "bug report rejected"})
                return
            raw = canonical_json(report)
            expect = sha256_hex(f"{token}\n{exp}\n{raw}")
            # Count UTF-16 units, like JavaScript's canonicalJson(report).length.
            if len(raw.encode("utf-16-le")) > 48000 * 2 or not hmac.compare_digest(digest, expect) or exp < now:
                self._json(403, {"error": "bug report rejected"})
                return
            # VISE writes an empty Lua list as {}, so a clean session arrives with errors: {}.
            for key in ("samples", "events", "errors", "timeline", "changes"):
                if key in report:
                    report[key] = as_list(report[key])
            if not valid_report(report) or not take_token(data, token, exp, digest, expect, now):
                self._json(403, {"error": "bug report rejected"})
                return
            row = {
                "id": max([int(item.get("id") or 0) for item in data["bugs"]] or [0]) + 1,
                "created_at": time.strftime("%Y-%m-%dT%H:%M:%SZ", time.gmtime(now)),
                "version": str(report.get("version") or ""),
                "lang": str(report.get("lang") or ""),
                "input": str(report.get("input") or ""),
                "preset": str(report.get("preset") or ""),
                "session_seconds": int(report.get("session_seconds") or 0),
                "error_count": len(report.get("errors") or []),
                "payload": report,
            }
            data["bugs"].insert(0, row)
            save_store(data)
            self._json(200, {"ok": True})
            return
        self._json(404, {"error": "not found"})

    def _admin_rows(self, key: str):
        if not SUPABASE_URL or not SUPABASE_ANON_KEY:
            self._json(503, {"error": "supabase auth is not configured"})
            return
        auth = self.headers.get("Authorization") or ""
        token = auth[7:] if auth.startswith("Bearer ") else ""
        if not supabase_admin(token):
            self._json(403, {"error": "sign in required"})
            return
        data = load_store()
        rows = []
        for index, item in enumerate(data[key], 1):
            row = dict(item)
            row["id"] = int(row.get("id") or index)
            if key == "answers":
                row.setdefault("setup", None)
            rows.append(row)
        self._json(200, rows)

    def do_GET(self) -> None:
        path = urlparse(self.path).path.rstrip("/") or "/"
        if path == "/admin/answers":
            self._admin_rows("answers")
            return
        if path == "/admin/bugs":
            self._admin_rows("bugs")
            return
        self._json(404, {"error": "not found"})


if __name__ == "__main__":
    ThreadingHTTPServer((HOST, PORT), Handler).serve_forever()
