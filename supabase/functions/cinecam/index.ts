/// <reference path="../edge.d.ts" />
// CineCam share API. Deploy as function "cinecam" with JWT verification off.
// The installer is public. Admin reads verify a Supabase Auth user token here.
// Secrets stay in the function environment. The installer and admin page never see the service role.

const LANGS = new Set(["en", "es", "ru", "uk", "fr", "de", "pt"]);
const INPUTS = new Set(["", "controller", "mkb"]);
const CARS = new Set(["", "auto", "hotkey"]);
const PRESETS = new Set([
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
]);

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

function canonical(answers: Record<string, unknown>) {
  return JSON.stringify({
    answered_setup: Boolean(answers.answered_setup),
    cars: String(answers.cars || ""),
    input: String(answers.input || ""),
    kept_settings: Boolean(answers.kept_settings),
    lang: String(answers.lang || ""),
    preset: String(answers.preset || ""),
    version: String(answers.version || ""),
  });
}

function validAnswers(answers: Record<string, unknown>) {
  const version = String(answers.version || "");
  return version.length >= 1 && version.length <= 32
    && LANGS.has(String(answers.lang || ""))
    && INPUTS.has(String(answers.input || ""))
    && CARS.has(String(answers.cars || ""))
    && PRESETS.has(String(answers.preset || ""));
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

function validReport(report: Record<string, unknown>) {
  const version = String(report.version || "");
  const lang = String(report.lang || "");
  const raw = canonicalJson(report);
  return version.length >= 1 && version.length <= 32
    && (lang === "" || LANGS.has(lang))
    && report.settings !== null && typeof report.settings === "object" && !Array.isArray(report.settings)
    && report.debug !== null && typeof report.debug === "object" && !Array.isArray(report.debug)
    && Array.isArray(report.samples)
    && Array.isArray(report.events)
    && Array.isArray(report.errors)
    && raw.length >= 1 && raw.length <= 48000;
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
      const answers = (body.answers || {}) as Record<string, unknown>;
      const expect = await sha256Hex(token + "\n" + exp + "\n" + canonical(answers));
      if (!sameText(hash, expect) || exp < now || !validAnswers(answers)) return json(403, { error: "share rejected" });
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
        body: JSON.stringify(JSON.parse(canonical(answers))),
      });
      if (!stored.ok) return json(500, { error: "share failed" });
      return json(200, { ok: true });
    }

    if (req.method === "POST" && route === "bug") {
      const body = await req.json();
      const token = String(body.token || "");
      const exp = Number(body.exp || 0);
      const hash = String(body.hash || "");
      const report = (body.report || {}) as Record<string, unknown>;
      const expect = await sha256Hex(token + "\n" + exp + "\n" + canonicalJson(report));
      if (!sameText(hash, expect) || exp < now || !validReport(report)) return json(403, { error: "bug report rejected" });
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
      const answers = await rest("install_answers?select=id,created_at,version,lang,input,cars,preset,kept_settings,answered_setup&order=created_at.desc");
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
