"""Local CineCam share API. Players never receive database credentials."""
from __future__ import annotations

import hashlib
import hmac
import json
import os
import secrets
import time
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

LANGS = {"en", "es", "ru", "uk", "fr", "de", "pt"}
INPUTS = {"", "controller", "mkb"}
CARS = {"", "auto", "hotkey"}
PRESETS = {
    "",
    "b:cinematic",
    "b:street_chase",
    "b:low_tight",
    "b:coil_v15",
    "b:rider_close",
    "b:rider_far",
    "b:scooter",
    "b:fly_drone",
    "b:fly_drone_dyn",
    "b:chopper_chase",
}


def sha256_hex(text: str) -> str:
    return hashlib.sha256(text.encode("utf-8")).hexdigest()


def canonical(answers: dict) -> str:
    payload = {
        "answered_setup": bool(answers.get("answered_setup")),
        "cars": str(answers.get("cars") or ""),
        "input": str(answers.get("input") or ""),
        "kept_settings": bool(answers.get("kept_settings")),
        "lang": str(answers.get("lang") or ""),
        "preset": str(answers.get("preset") or ""),
        "version": str(answers.get("version") or ""),
    }
    return json.dumps(payload, separators=(",", ":"), sort_keys=True)


def canonical_json(value) -> str:
    if value is None:
        return "null"
    if isinstance(value, bool):
        return "true" if value else "false"
    if isinstance(value, int) and not isinstance(value, bool):
        return str(value)
    if isinstance(value, float):
        if value.is_integer():
            return str(int(value))
        return json.dumps(value, separators=(",", ":"))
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
    version = str(answers.get("version") or "")
    return (
        1 <= len(version) <= 32
        and str(answers.get("lang") or "") in LANGS
        and str(answers.get("input") or "") in INPUTS
        and str(answers.get("cars") or "") in CARS
        and str(answers.get("preset") or "") in PRESETS
    )


def valid_report(report: dict) -> bool:
    version = str(report.get("version") or "")
    lang = str(report.get("lang") or "")
    raw = canonical_json(report)
    return (
        1 <= len(version) <= 32
        and (lang == "" or lang in LANGS)
        and isinstance(report.get("settings"), dict)
        and isinstance(report.get("debug"), dict)
        and isinstance(report.get("samples"), list)
        and isinstance(report.get("events"), list)
        and isinstance(report.get("errors"), list)
        and 1 <= len(raw) <= 48000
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
            expect = sha256_hex(f"{token}\n{exp}\n{canonical(answers)}")
            if not valid_answers(answers) or not take_token(data, token, exp, digest, expect, now):
                self._json(403, {"error": "share rejected"})
                return
            row = json.loads(canonical(answers))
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
            if not isinstance(report, dict) or not valid_report(report):
                self._json(403, {"error": "bug report rejected"})
                return
            expect = sha256_hex(f"{token}\n{exp}\n{canonical_json(report)}")
            if not take_token(data, token, exp, digest, expect, now):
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
