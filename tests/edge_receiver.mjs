// In-memory Deno, Auth and PostgREST for test_receivers.py. Never delegate to real fetch.
import { createInterface } from "node:readline";
import assert from "node:assert/strict";

const env = {
  SUPABASE_URL: "https://mock.invalid",
  SUPABASE_ANON_KEY: "test-anon",
  SUPABASE_SERVICE_ROLE_KEY: "test-service",
};
let handle;
globalThis.Deno = {
  env: { get: (key) => env[key] },
  serve: (handler) => { handle = handler; },
};
const tables = { share_tokens: [], install_answers: [], bug_reports: [] };
globalThis.fetch = async (url, init) => {
  const { origin, pathname, searchParams } = new URL(url);
  assert.equal(origin, env.SUPABASE_URL);
  const headers = new Headers(init.headers);
  if (pathname === "/auth/v1/user") {
    assert.equal(headers.get("apikey"), env.SUPABASE_ANON_KEY);
    const admin = headers.get("authorization") === "Bearer admin";
    return Response.json({
      app_metadata: { role: admin ? "cinecam_admin" : "player" },
      user_metadata: { role: "cinecam_admin" },
    });
  }
  assert.equal(headers.get("authorization"), `Bearer ${env.SUPABASE_SERVICE_ROLE_KEY}`);
  const name = pathname.slice("/rest/v1/".length);
  const table = tables[name];
  assert.ok(table);
  if (init.method === "POST") {
    const row = JSON.parse(init.body);
    if (name === "install_answers") row.setup ??= null;
    table.unshift({ id: table.length + 1, created_at: new Date().toISOString(), ...row });
    return new Response(null, { status: 201 });
  }
  const rows = name === "share_tokens"
    ? table.filter((row) => searchParams.get("token_hash") === "eq." + row.token_hash)
    : table;
  if (init.method === "PATCH") {
    for (const row of rows) Object.assign(row, JSON.parse(init.body));
    return new Response(null, { status: 204 });
  }
  // Respect projection so a forgotten admin select column fails the roundtrip.
  const keys = searchParams.get("select").split(",");
  return Response.json(rows.map((row) => Object.fromEntries(keys.map((key) => [key, row[key]]))));
};

await import("../supabase/functions/cinecam/index.ts");
for await (const line of createInterface({ input: process.stdin })) {
  const { path, body, auth } = JSON.parse(line);
  const response = await handle(new Request("https://mock.invalid/functions/v1/cinecam" + path, {
    method: body === null ? "GET" : "POST",
    headers: auth ? { Authorization: "Bearer " + auth } : {},
    body: body === null ? undefined : JSON.stringify(body),
  }));
  console.log(JSON.stringify([response.status, await response.json()]));
}
