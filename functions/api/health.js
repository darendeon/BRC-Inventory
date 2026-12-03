import { ensureD1Schema, jsonResponse } from "../_lib/d1.js";

export async function onRequestGet(context) {
  const db = context.env && context.env.DB;
  if (!db) {
    return jsonResponse(
      {
        ok: false,
        configured: false,
        error: "D1 binding 'DB' is not configured in Cloudflare Pages."
      },
      503
    );
  }

  try {
    await ensureD1Schema(db);
    await db.prepare("SELECT 1 AS ok").first();
    return jsonResponse({
      ok: true,
      configured: true,
      database: "cloudflare-d1",
      timestamp: new Date().toISOString()
    });
  } catch (err) {
    return jsonResponse(
      {
        ok: false,
        configured: true,
        error: err && err.message ? err.message : "Database check failed"
      },
      500
    );
  }
}
