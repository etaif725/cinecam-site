/// <reference path="./edge.d.ts" />
// CineCam share API. Deploy as function "cinecam" with JWT verification off.
// The installer is public. Admin reads verify a Supabase Auth user token here.
// Secrets stay in the function environment. The installer and admin page never see the service role.

const LANGS = new Set(["en", "es", "ru", "uk", "fr", "de", "pt", "he", "ar", "fa", "ur", "ja", "ko", "zh"]);
const CAMERAS = new Set([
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
]);
const ANSWER_KEYS = ["version", "lang", "input", "cars", "preset", "kept_settings", "answered_setup"];
const MODES = new Set(["fresh", "upgrade", "keep", "quiet_fresh", "quiet_keep"]);
const ENUMS: Record<string, Set<string>> = {
  ui_lang: LANGS,
  cam_input: new Set(["controller", "mkb"]),
  cam_mode: new Set(["auto", "hotkey"]),
  camera_preset: new Set([...CAMERAS, "custom"]),
  override_preset: new Set([...CAMERAS, "off", "custom"]),
  picture_preset: new Set([
    "b:original", "b:vanilla_enhanced", "b:night_drive", "b:the_one", "b:saturday_hue",
    "b:quarter_mile", "b:cape_hour", "b:neon_after_dark", "custom",
  ]),
};
const SWITCHES = new Set([
  "cam_enabled", "passenger_cam", "garage_off", "drive_hud_enabled", "hud_rpm", "hud_fuel",
  "hud_nos", "arrows_enabled", "road_enabled", "signals_enabled", "hazards_enabled",
  "crash_slowmo", "drunk_enabled", "nos_enabled", "drift_enabled", "speed_rumble",
  "brake_fov", "drone_autozoom",
]);
const CONTROLS = [...SWITCHES, ...Object.keys(ENUMS)];

const cors = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "Content-Type, Authorization",
  "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
};

function json(code: number, payload: unknown) {
  return new Response(JSON.stringify(payload), {
    status: code,
    headers: { ...cors, "Content-Type": "application/json" },
  });
}

async function sha256Hex(text: string) {
  const bytes = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(text));
  return Array.from(new Uint8Array(bytes)).map((b) => b.toString(16).padStart(2, "0")).join("");
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return value !== null && typeof value === "object" && !Array.isArray(value);
}

function exactKeys(value: Record<string, unknown>, keys: string[]) {
  return Object.keys(value).length === keys.length && keys.every((key) => Object.hasOwn(value, key));
}

function validAnswers(answers: unknown) {
  if (!isRecord(answers)) return false;
  const v3 = Object.hasOwn(answers, "setup");
  if (!exactKeys(answers, v3 ? [...ANSWER_KEYS, "setup"] : ANSWER_KEYS)) return false;
  const { version, lang, input, cars, preset, setup } = answers;
  if (typeof version !== "string" || version.length < 1 || version.length > 32
    || typeof lang !== "string" || !LANGS.has(lang) || typeof input !== "string"
    || typeof cars !== "string" || typeof preset !== "string"
    || typeof answers.answered_setup !== "boolean" || typeof answers.kept_settings !== "boolean") return false;
  if (!v3) {
    return (input === "" || ENUMS.cam_input.has(input))
      && (cars === "" || ENUMS.cam_mode.has(cars))
      && (preset === "" || preset === "b:low_tight" || CAMERAS.has(preset));
  }

  if (!isRecord(setup) || !exactKeys(setup, ["schema", "mode", "sources", "choices"])) return false;
  const { schema, mode, sources, choices } = setup;
  if (schema !== 3 || typeof mode !== "string" || !MODES.has(mode)
    || !isRecord(choices) || !isRecord(sources) || !exactKeys(sources, CONTROLS)) return false;
  if (answers.kept_settings !== (mode === "keep" || mode === "quiet_keep")) return false;
  if (Object.keys(choices).length && mode !== "fresh" && mode !== "upgrade") return false;
  let explicit = 0;
  for (const key of CONTROLS) {
    const source = sources[key];
    if (source === "inherited" && (mode === "fresh" || mode === "quiet_fresh")) return false;
    if (source === "default" || source === "inherited") continue;
    if (source !== "explicit" || !Object.hasOwn(choices, key)) return false;
    explicit++;
    const value = choices[key];
    if (SWITCHES.has(key) ? typeof value !== "boolean" : typeof value !== "string" || !ENUMS[key].has(value)) {
      return false;
    }
  }
  return Object.keys(choices).length === explicit && answers.answered_setup === (explicit > 0)
    && input === (choices.cam_input ?? "") && cars === (choices.cam_mode ?? "")
    && preset === (choices.camera_preset ?? "") && lang === (choices.ui_lang ?? lang);
}

function env(name: string) {
  const value = Deno.env.get(name) || "";
  if (!value) throw new Error(name + " is missing");
  return value;
}

function sameText(a: string, b: string) {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return diff === 0;
}

async function rest(path: string, init: RequestInit = {}) {
  const url = env("SUPABASE_URL").replace(/\/$/, "") + "/rest/v1/" + path;
  const key = env("SUPABASE_SERVICE_ROLE_KEY");
  const headers = new Headers(init.headers);
  headers.set("apikey", key);
  headers.set("Authorization", "Bearer " + key);
  headers.set("Content-Type", "application/json");
  return fetch(url, { ...init, headers });
}

async function adminUser(req: Request) {
  const auth = req.headers.get("Authorization") || "";
  const token = auth.startsWith("Bearer ") ? auth.slice(7) : "";
  if (!token) return null;
  const res = await fetch(env("SUPABASE_URL").replace(/\/$/, "") + "/auth/v1/user", {
    headers: {
      Authorization: "Bearer " + token,
      apikey: env("SUPABASE_ANON_KEY"),
    },
  });
  if (!res.ok) return null;
  const user = await res.json() as { app_metadata?: { role?: string } };
  return user?.app_metadata?.role === "cinecam_admin" ? user : null;
}

function canonicalJson(value: unknown): string {
  if (value === null || value === undefined) return "null";
  if (typeof value === "boolean") return value ? "true" : "false";
  if (typeof value === "number") {
    if (!Number.isFinite(value)) return "null";
    if (Number.isInteger(value)) return String(value);
    return JSON.stringify(value);
  }
  if (typeof value === "string") return JSON.stringify(value);
  if (Array.isArray(value)) return "[" + value.map((item) => canonicalJson(item)).join(",") + "]";
  if (typeof value === "object") {
    const record = value as Record<string, unknown>;
    return "{" + Object.keys(record).sort().map((key) => JSON.stringify(key) + ":" + canonicalJson(record[key])).join(",") + "}";
  }
  return JSON.stringify(String(value));
}

function asList(value: unknown) {
  return isRecord(value) && Object.keys(value).length === 0 ? [] : value;
}

function scalarFields(row: unknown): row is Record<string, unknown> {
  return isRecord(row) && Object.values(row).every((value) => value === null
    || typeof value === "string" || typeof value === "boolean" || Number.isFinite(value));
}

function validChange(row: unknown) {
  return scalarFields(row) && typeof row.ms === "number" && row.ms >= 0
    && typeof row.feature === "string" && row.feature.length > 0
    && typeof row.state === "string" && typeof row.reason === "string";
}

function validReport(report: Record<string, unknown>) {
  const { version, lang = "", report_schema = 2, features, changes, timeline } = report;
  if (typeof version !== "string" || version.length < 1 || version.length > 32
    || typeof lang !== "string" || (lang !== "" && !LANGS.has(lang))
    || !isRecord(report.settings) || !isRecord(report.debug)
    || !Array.isArray(report.samples) || !Array.isArray(report.events) || !Array.isArray(report.errors)
    || (timeline !== undefined && !Array.isArray(timeline))) return false;
  if (report_schema === 2) return features === undefined && changes === undefined;
  return report_schema === 3 && isRecord(features)
    && Object.entries(features).every(([key, fields]) => key.length > 0 && scalarFields(fields))
    && Array.isArray(changes) && changes.every(validChange) && Array.isArray(timeline);
}

function routeOf(pathname: string) {
  const clean = pathname.replace(/\/+$/, "");
  if (clean.endsWith("/admin/answers")) return "admin/answers";
  if (clean.endsWith("/admin/bugs")) return "admin/bugs";
  if (clean.endsWith("/token")) return "token";
  if (clean.endsWith("/share")) return "share";
  if (clean.endsWith("/bug")) return "bug";
  return "";
}

Deno.serve(async (req: Request) => {
  if (req.method === "OPTIONS") return new Response(null, { status: 204, headers: cors });
  const route = routeOf(new URL(req.url).pathname);
  const now = Math.floor(Date.now() / 1000);

  try {
    if (req.method === "POST" && route === "token") {
      const token = crypto.randomUUID() + crypto.randomUUID();
      const exp = now + 120;
      const insert = await rest("share_tokens", {
        method: "POST",
        headers: { Prefer: "return=minimal" },
        body: JSON.stringify({ token_hash: await sha256Hex(token), expires_at: new Date(exp * 1000).toISOString() }),
      });
      if (!insert.ok) return json(500, { error: "token failed" });
      return json(200, { token, exp });
    }

    if (req.method === "POST" && route === "share") {
      const body = await req.json();
      const token = String(body.token || "");
      const exp = Number(body.exp || 0);
      const hash = String(body.hash || "");
      const answers = body.answers;
      if (!validAnswers(answers) || exp < now) return json(403, { error: "share rejected" });
      const canonical = canonicalJson(answers);
      const expect = await sha256Hex(token + "\n" + exp + "\n" + canonical);
      if (!sameText(hash, expect)) return json(403, { error: "share rejected" });
      const tokenHash = await sha256Hex(token);
      const found = await rest("share_tokens?token_hash=eq." + tokenHash + "&select=expires_at,used_at");
      const rows = await found.json();
      const record = rows[0];
      const storedExp = record ? Math.floor(Date.parse(record.expires_at) / 1000) : 0;
      if (!record || record.used_at || Math.abs(storedExp - exp) > 2) {
        return json(403, { error: "share rejected" });
      }
      const used = await rest("share_tokens?token_hash=eq." + tokenHash, {
        method: "PATCH",
        headers: { Prefer: "return=minimal" },
        body: JSON.stringify({ used_at: new Date().toISOString() }),
      });
      if (!used.ok) return json(500, { error: "share failed" });
      const stored = await rest("install_answers", {
        method: "POST",
        headers: { Prefer: "return=minimal" },
        body: canonical,
      });
      if (!stored.ok) return json(500, { error: "share failed" });
      return json(200, { ok: true });
    }

    if (req.method === "POST" && route === "bug") {
      const body = await req.json();
      const token = String(body.token || "");
      const exp = Number(body.exp || 0);
      const hash = String(body.hash || "");
      const report = body.report;
      if (!isRecord(report)) return json(403, { error: "bug report rejected" });
      const raw = canonicalJson(report);
      if (raw.length > 48000) return json(403, { error: "bug report rejected" });
      const expect = await sha256Hex(token + "\n" + exp + "\n" + raw);
      if (!sameText(hash, expect) || exp < now) return json(403, { error: "bug report rejected" });
      // VISE writes an empty Lua list as {}, so a clean session arrives with errors: {}.
      for (const key of ["samples", "events", "errors", "timeline", "changes"]) {
        if (Object.hasOwn(report, key)) report[key] = asList(report[key]);
      }
      if (!validReport(report)) return json(403, { error: "bug report rejected" });
      const tokenHash = await sha256Hex(token);
      const found = await rest("share_tokens?token_hash=eq." + tokenHash + "&select=expires_at,used_at");
      const rows = await found.json();
      const record = rows[0];
      const storedExp = record ? Math.floor(Date.parse(record.expires_at) / 1000) : 0;
      if (!record || record.used_at || Math.abs(storedExp - exp) > 2) {
        return json(403, { error: "bug report rejected" });
      }
      const used = await rest("share_tokens?token_hash=eq." + tokenHash, {
        method: "PATCH",
        headers: { Prefer: "return=minimal" },
        body: JSON.stringify({ used_at: new Date().toISOString() }),
      });
      if (!used.ok) return json(500, { error: "bug report failed" });
      const stored = await rest("bug_reports", {
        method: "POST",
        headers: { Prefer: "return=minimal" },
        body: JSON.stringify({
          version: String(report.version || ""),
          lang: String(report.lang || ""),
          input: String(report.input || ""),
          preset: String(report.preset || ""),
          session_seconds: Number(report.session_seconds || 0),
          error_count: Array.isArray(report.errors) ? report.errors.length : 0,
          payload: report,
        }),
      });
      if (!stored.ok) return json(500, { error: "bug report failed" });
      return json(200, { ok: true });
    }

    if (req.method === "GET" && route === "admin/answers") {
      if (!await adminUser(req)) return json(403, { error: "sign in required" });
      const answers = await rest("install_answers?select=id,created_at,version,lang,input,cars,preset,kept_settings,answered_setup,setup&order=created_at.desc");
      if (!answers.ok) return json(500, { error: "read failed" });
      return json(200, await answers.json());
    }

    if (req.method === "GET" && route === "admin/bugs") {
      if (!await adminUser(req)) return json(403, { error: "sign in required" });
      const bugs = await rest("bug_reports?select=id,created_at,version,lang,input,preset,session_seconds,error_count,payload&order=created_at.desc");
      if (!bugs.ok) return json(500, { error: "read failed" });
      return json(200, await bugs.json());
    }

    return json(404, { error: "not found" });
  } catch (_err) {
    return json(500, { error: "share api failed" });
  }
});
