// Cloudflare Worker Entrypoint: BRC Inventory (Multi-User Isolated Auth + Static Assets + D1 Free Tier)

const SCHEMA_STATEMENTS = [
  `CREATE TABLE IF NOT EXISTS users (
    id TEXT PRIMARY KEY,
    email TEXT UNIQUE NOT NULL,
    name TEXT NOT NULL DEFAULT '',
    picture TEXT NOT NULL DEFAULT '',
    provider TEXT NOT NULL DEFAULT 'email',
    password_hash TEXT NOT NULL DEFAULT '',
    google_sub TEXT,
    workspace_id TEXT UNIQUE NOT NULL,
    created_at TEXT NOT NULL,
    updated_at TEXT NOT NULL
  )`,
  `CREATE UNIQUE INDEX IF NOT EXISTS idx_users_google_sub ON users(google_sub) WHERE google_sub IS NOT NULL AND google_sub != ''`,
  `CREATE TABLE IF NOT EXISTS auth_sessions (
    token_hash TEXT PRIMARY KEY,
    user_id TEXT NOT NULL,
    workspace_id TEXT NOT NULL,
    expires_at TEXT NOT NULL,
    created_at TEXT NOT NULL
  )`,
  `CREATE INDEX IF NOT EXISTS idx_sessions_user ON auth_sessions(user_id)`,
  `CREATE TABLE IF NOT EXISTS app_workspaces (
    workspace_id TEXT PRIMARY KEY,
    profile_json TEXT NOT NULL DEFAULT '{}',
    settings_json TEXT NOT NULL DEFAULT '{}',
    revision INTEGER NOT NULL DEFAULT 1,
    updated_at TEXT NOT NULL
  )`,
  `CREATE TABLE IF NOT EXISTS orders (
    id TEXT PRIMARY KEY,
    workspace_id TEXT NOT NULL,
    order_number TEXT,
    customer_name TEXT,
    customer_phone TEXT,
    event_date TEXT,
    event_type TEXT,
    event_meal TEXT,
    guest_count INTEGER DEFAULT 0,
    status TEXT,
    total_amount REAL DEFAULT 0,
    advance_paid REAL DEFAULT 0,
    balance_due REAL DEFAULT 0,
    venue TEXT,
    data_json TEXT NOT NULL,
    sort_index INTEGER DEFAULT 0,
    updated_at TEXT
  )`,
  `CREATE INDEX IF NOT EXISTS idx_orders_workspace ON orders(workspace_id, sort_index)`,
  `CREATE TABLE IF NOT EXISTS inventory_items (
    id TEXT PRIMARY KEY,
    workspace_id TEXT NOT NULL,
    name TEXT NOT NULL,
    category TEXT,
    stock REAL DEFAULT 0,
    min_stock REAL DEFAULT 0,
    unit TEXT,
    price REAL DEFAULT 0,
    data_json TEXT NOT NULL,
    sort_index INTEGER DEFAULT 0,
    updated_at TEXT
  )`,
  `CREATE INDEX IF NOT EXISTS idx_inventory_workspace ON inventory_items(workspace_id, sort_index)`,
  `CREATE TABLE IF NOT EXISTS vendors (
    id TEXT PRIMARY KEY,
    workspace_id TEXT NOT NULL,
    name TEXT NOT NULL,
    contact_person TEXT,
    phone TEXT,
    category TEXT,
    balance_due REAL DEFAULT 0,
    address TEXT,
    data_json TEXT NOT NULL,
    sort_index INTEGER DEFAULT 0,
    updated_at TEXT
  )`,
  `CREATE INDEX IF NOT EXISTS idx_vendors_workspace ON vendors(workspace_id, sort_index)`,
  `CREATE TABLE IF NOT EXISTS vendor_transactions (
    id TEXT PRIMARY KEY,
    workspace_id TEXT NOT NULL,
    vendor_id TEXT NOT NULL,
    title TEXT NOT NULL,
    description TEXT,
    entry_type TEXT,
    amount REAL DEFAULT 0,
    event_time TEXT,
    timestamp TEXT
  )`,
  `CREATE INDEX IF NOT EXISTS idx_vendor_tx_vendor ON vendor_transactions(workspace_id, vendor_id)`,
  `CREATE TABLE IF NOT EXISTS customers (
    id TEXT PRIMARY KEY,
    workspace_id TEXT NOT NULL,
    name TEXT NOT NULL,
    phone TEXT,
    balance REAL DEFAULT 0,
    address TEXT,
    data_json TEXT NOT NULL,
    sort_index INTEGER DEFAULT 0,
    updated_at TEXT
  )`,
  `CREATE INDEX IF NOT EXISTS idx_customers_workspace ON customers(workspace_id, sort_index)`,
  `CREATE TABLE IF NOT EXISTS catering_dishes (
    id TEXT PRIMARY KEY,
    workspace_id TEXT NOT NULL,
    name TEXT NOT NULL,
    category TEXT,
    food_type TEXT,
    unit TEXT,
    default_qty TEXT,
    data_json TEXT NOT NULL,
    sort_index INTEGER DEFAULT 0,
    updated_at TEXT
  )`,
  `CREATE INDEX IF NOT EXISTS idx_dishes_workspace ON catering_dishes(workspace_id, sort_index)`,
  `CREATE TABLE IF NOT EXISTS master_vessels (
    id TEXT PRIMARY KEY,
    workspace_id TEXT NOT NULL,
    name TEXT NOT NULL,
    category TEXT,
    total_qty INTEGER DEFAULT 0,
    unit TEXT,
    data_json TEXT NOT NULL,
    sort_index INTEGER DEFAULT 0,
    updated_at TEXT
  )`,
  `CREATE INDEX IF NOT EXISTS idx_vessels_workspace ON master_vessels(workspace_id, sort_index)`,
  `CREATE TABLE IF NOT EXISTS custom_menus (
    id TEXT PRIMARY KEY,
    workspace_id TEXT NOT NULL,
    name TEXT NOT NULL,
    event_type TEXT,
    food_type TEXT,
    data_json TEXT NOT NULL,
    sort_index INTEGER DEFAULT 0,
    updated_at TEXT
  )`,
  `CREATE INDEX IF NOT EXISTS idx_menus_workspace ON custom_menus(workspace_id, sort_index)`
];

const SESSION_COOKIE_NAME = "brc_session";
const SESSION_MAX_AGE_SEC = 60 * 60 * 24 * 30; // 30 days
let schemaReady = false;

async function ensureD1Schema(db) {
  if (schemaReady) return;
  const stmts = SCHEMA_STATEMENTS.map(sql => db.prepare(sql));
  for (let i = 0; i < stmts.length; i += 20) {
    await db.batch(stmts.slice(i, i + 20));
  }
  schemaReady = true;
}

function getD1Binding(env) {
  if (!env) return { db: null, bindingName: null };
  if (env.MY_DB) return { db: env.MY_DB, bindingName: "MY_DB" };
  if (env.DB) return { db: env.DB, bindingName: "DB" };
  return { db: null, bindingName: null };
}

function jsonResponse(body, status = 200, extraHeaders = {}) {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "no-store",
      ...extraHeaders
    }
  });
}

function parseJsonSafe(raw, fallback) {
  try {
    return raw ? JSON.parse(raw) : fallback;
  } catch (_) {
    return fallback;
  }
}

function toHex(bytes) {
  return Array.from(bytes, b => b.toString(16).padStart(2, "0")).join("");
}

function fromHex(hex) {
  const clean = String(hex || "");
  if (clean.length % 2 !== 0) return new Uint8Array(0);
  const out = new Uint8Array(clean.length / 2);
  for (let i = 0; i < out.length; i++) {
    out[i] = parseInt(clean.slice(i * 2, i * 2 + 2), 16) || 0;
  }
  return out;
}

function randomTokenHex(byteLen = 32) {
  const bytes = new Uint8Array(byteLen);
  crypto.getRandomValues(bytes);
  return toHex(bytes);
}

async function sha256Hex(text) {
  const data = new TextEncoder().encode(String(text || ""));
  const digest = await crypto.subtle.digest("SHA-256", data);
  return toHex(new Uint8Array(digest));
}

async function hashPassword(password, saltBytes = null) {
  const salt = saltBytes || crypto.getRandomValues(new Uint8Array(16));
  const iterations = 100000;
  const keyMaterial = await crypto.subtle.importKey(
    "raw",
    new TextEncoder().encode(String(password)),
    { name: "PBKDF2" },
    false,
    ["deriveBits"]
  );
  const derived = await crypto.subtle.deriveBits(
    { name: "PBKDF2", salt, iterations, hash: "SHA-256" },
    keyMaterial,
    256
  );
  return `pbkdf2_sha256$${iterations}$${toHex(salt)}$${toHex(new Uint8Array(derived))}`;
}

async function verifyPassword(password, storedHash) {
  const parts = String(storedHash || "").split("$");
  if (parts.length !== 4 || parts[0] !== "pbkdf2_sha256") return false;
  const iterations = parseInt(parts[1], 10);
  if (!iterations || iterations < 1000) return false;
  const salt = fromHex(parts[2]);
  const expected = fromHex(parts[3]);
  const keyMaterial = await crypto.subtle.importKey(
    "raw",
    new TextEncoder().encode(String(password)),
    { name: "PBKDF2" },
    false,
    ["deriveBits"]
  );
  const derived = await crypto.subtle.deriveBits(
    { name: "PBKDF2", salt, iterations, hash: "SHA-256" },
    keyMaterial,
    expected.length * 8
  );
  const actual = new Uint8Array(derived);
  if (actual.length !== expected.length) return false;
  let diff = 0;
  for (let i = 0; i < actual.length; i++) {
    diff |= actual[i] ^ expected[i];
  }
  return diff === 0;
}

function parseCookies(request) {
  const raw = request.headers.get("Cookie") || "";
  const map = {};
  raw.split(";").forEach(pair => {
    const idx = pair.indexOf("=");
    if (idx > 0) {
      const k = pair.slice(0, idx).trim();
      const v = pair.slice(idx + 1).trim();
      if (k) map[k] = decodeURIComponent(v);
    }
  });
  return map;
}

function buildCookieHeader(name, value, maxAgeSec, isHttps) {
  const parts = [
    `${name}=${encodeURIComponent(value)}`,
    "Path=/",
    "HttpOnly",
    "SameSite=Lax",
    `Max-Age=${maxAgeSec}`
  ];
  if (isHttps) parts.push("Secure");
  return parts.join("; ");
}

function getRequestSessionToken(request) {
  const authHeader = request.headers.get("Authorization") || "";
  if (authHeader.startsWith("Bearer ")) {
    const token = authHeader.slice(7).trim();
    if (token) return token;
  }
  const cookies = parseCookies(request);
  return cookies[SESSION_COOKIE_NAME] || "";
}

async function createSessionForUser(db, user, isHttps) {
  const rawToken = randomTokenHex(32);
  const tokenHash = await sha256Hex(rawToken);
  const now = new Date();
  const expires = new Date(now.getTime() + SESSION_MAX_AGE_SEC * 1000);

  await db.prepare(
    `INSERT INTO auth_sessions (token_hash, user_id, workspace_id, expires_at, created_at)
     VALUES (?, ?, ?, ?, ?)`
  ).bind(tokenHash, user.id, user.workspace_id, expires.toISOString(), now.toISOString()).run();

  return {
    cookieHeader: buildCookieHeader(SESSION_COOKIE_NAME, rawToken, SESSION_MAX_AGE_SEC, isHttps)
  };
}

async function getAuthenticatedSession(request, db) {
  const rawToken = getRequestSessionToken(request);
  if (!rawToken) return null;

  await ensureD1Schema(db);
  const tokenHash = await sha256Hex(rawToken);
  const row = await db.prepare(
    `SELECT s.token_hash, s.user_id, s.workspace_id, s.expires_at,
            u.email, u.name, u.picture, u.provider
     FROM auth_sessions s
     INNER JOIN users u ON u.id = s.user_id
     WHERE s.token_hash = ?`
  ).bind(tokenHash).first();

  if (!row) return null;
  if (new Date(row.expires_at).getTime() <= Date.now()) {
    await db.prepare("DELETE FROM auth_sessions WHERE token_hash = ?").bind(tokenHash).run();
    return null;
  }

  return {
    tokenHash: row.token_hash,
    userId: row.user_id,
    workspaceId: row.workspace_id,
    user: {
      id: row.user_id,
      email: row.email,
      name: row.name,
      picture: row.picture || "",
      provider: row.provider || "email"
    }
  };
}

function normalizeEmail(raw) {
  return String(raw || "").trim().toLowerCase();
}

function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function deriveNameFromEmail(email) {
  const local = String(email || "").split("@")[0] || "User";
  return local.replace(/[._-]+/g, " ").replace(/\b\w/g, c => c.toUpperCase()).trim() || "User";
}

function parseVendorTxMeta(title) {
  const str = String(title || "");
  const m = str.match(/₹\s*([\d,]+(?:\.\d+)?)/);
  const amount = m ? Number(m[1].replace(/,/g, "")) || 0 : 0;
  const lower = str.toLowerCase();
  let entryType = "account";
  if (lower.startsWith("paid") || lower.includes("payment")) entryType = "paid";
  else if (lower.includes("purchase") || lower.includes("billed")) entryType = "billed";
  else if (lower.includes("balance")) entryType = "balance";
  return { entryType, amount };
}

async function handleHealth(env) {
  const { db, bindingName } = getD1Binding(env);
  if (!db) {
    return jsonResponse(
      {
        ok: false,
        configured: false,
        error: "D1 binding ('MY_DB' or 'DB') is not configured in Settings -> Bindings."
      },
      503
    );
  }
  await ensureD1Schema(db);
  await db.prepare("SELECT 1 AS ok").first();
  return jsonResponse({
    ok: true,
    configured: true,
    database: "cloudflare-d1",
    binding: bindingName,
    timestamp: new Date().toISOString()
  });
}

async function handleAuthMe(request, env) {
  const { db } = getD1Binding(env);
  if (!db) {
    return jsonResponse(
      { ok: false, configured: false, authenticated: false },
      503
    );
  }
  const session = await getAuthenticatedSession(request, db);
  if (!session) {
    return jsonResponse({
      ok: true,
      configured: true,
      authenticated: false,
      user: null
    });
  }
  return jsonResponse({
    ok: true,
    configured: true,
    authenticated: true,
    user: session.user
  });
}

async function handleAuthRegister(request, env, url) {
  const { db } = getD1Binding(env);
  if (!db) return jsonResponse({ ok: false, error: "Database not configured." }, 503);

  let body;
  try {
    body = await request.json();
  } catch (_) {
    return jsonResponse({ ok: false, error: "Invalid request JSON." }, 400);
  }

  const email = normalizeEmail(body && body.email);
  const password = String((body && body.password) || "");
  const name = String((body && body.name) || "").trim() || deriveNameFromEmail(email);

  if (!isValidEmail(email)) {
    return jsonResponse({ ok: false, error: "Please enter a valid email address." }, 400);
  }
  if (password.length < 6) {
    return jsonResponse({ ok: false, error: "Password must be at least 6 characters." }, 400);
  }

  await ensureD1Schema(db);
  const existing = await db.prepare("SELECT id FROM users WHERE email = ?").bind(email).first();
  if (existing) {
    return jsonResponse({ ok: false, error: "An account with this email already exists. Please sign in." }, 409);
  }

  const pwHash = await hashPassword(password);
  const userId = `usr_${crypto.randomUUID()}`;
  const workspaceId = `ws_${crypto.randomUUID()}`;
  const nowIso = new Date().toISOString();

  await db.prepare(
    `INSERT INTO users (id, email, name, picture, provider, password_hash, google_sub, workspace_id, created_at, updated_at)
     VALUES (?, ?, ?, '', 'email', ?, NULL, ?, ?, ?)`
  ).bind(userId, email, name, pwHash, workspaceId, nowIso, nowIso).run();

  const user = { id: userId, email, name, picture: "", provider: "email", workspace_id: workspaceId };
  const isHttps = url.protocol === "https:";
  const { cookieHeader } = await createSessionForUser(db, user, isHttps);

  return jsonResponse(
    {
      ok: true,
      authenticated: true,
      user: { id: user.id, email: user.email, name: user.name, picture: "", provider: "email" }
    },
    200,
    { "Set-Cookie": cookieHeader }
  );
}

async function handleAuthLogin(request, env, url) {
  const { db } = getD1Binding(env);
  if (!db) return jsonResponse({ ok: false, error: "Database not configured." }, 503);

  let body;
  try {
    body = await request.json();
  } catch (_) {
    return jsonResponse({ ok: false, error: "Invalid request JSON." }, 400);
  }

  const email = normalizeEmail(body && body.email);
  const password = String((body && body.password) || "");
  if (!isValidEmail(email) || !password) {
    return jsonResponse({ ok: false, error: "Enter both your email and password." }, 400);
  }

  await ensureD1Schema(db);
  const user = await db.prepare("SELECT * FROM users WHERE email = ?").bind(email).first();
  if (!user) {
    return jsonResponse(
      {
        ok: false,
        code: "USER_NOT_FOUND",
        error: "No account found with this email. Please Sign Up to create an account."
      },
      404
    );
  }
  if (!user.password_hash) {
    return jsonResponse({ ok: false, error: "No password is set for this account." }, 400);
  }

  const valid = await verifyPassword(password, user.password_hash);
  if (!valid) {
    return jsonResponse({ ok: false, error: "Invalid email or password." }, 401);
  }

  const isHttps = url.protocol === "https:";
  const { cookieHeader } = await createSessionForUser(db, user, isHttps);

  return jsonResponse(
    {
      ok: true,
      authenticated: true,
      user: {
        id: user.id,
        email: user.email,
        name: user.name,
        picture: user.picture || "",
        provider: user.provider || "email"
      }
    },
    200,
    { "Set-Cookie": cookieHeader }
  );
}

async function handleAuthLogout(request, env, url) {
  const { db } = getD1Binding(env);
  const rawToken = getRequestSessionToken(request);
  if (db && rawToken) {
    try {
      await ensureD1Schema(db);
      const tokenHash = await sha256Hex(rawToken);
      await db.prepare("DELETE FROM auth_sessions WHERE token_hash = ?").bind(tokenHash).run();
    } catch (_) {}
  }
  const clearCookie = buildCookieHeader(SESSION_COOKIE_NAME, "", 0, url.protocol === "https:");
  return jsonResponse({ ok: true, authenticated: false }, 200, { "Set-Cookie": clearCookie });
}

async function handleGetState(request, env) {
  const { db } = getD1Binding(env);
  if (!db) {
    return jsonResponse({ ok: false, configured: false, error: "D1 binding ('MY_DB' or 'DB') missing." }, 503);
  }

  const session = await getAuthenticatedSession(request, db);
  if (!session) {
    return jsonResponse({ ok: false, authenticated: false, error: "Sign in required." }, 401);
  }

  // Strictly scoped to this authenticated user's private workspace_id
  const workspaceId = session.workspaceId;

  const results = await db.batch([
    db.prepare("SELECT profile_json, settings_json, revision, updated_at FROM app_workspaces WHERE workspace_id = ?").bind(workspaceId),
    db.prepare("SELECT data_json FROM orders WHERE workspace_id = ? ORDER BY sort_index ASC").bind(workspaceId),
    db.prepare("SELECT data_json FROM inventory_items WHERE workspace_id = ? ORDER BY sort_index ASC").bind(workspaceId),
    db.prepare("SELECT data_json FROM vendors WHERE workspace_id = ? ORDER BY sort_index ASC").bind(workspaceId),
    db.prepare("SELECT data_json FROM customers WHERE workspace_id = ? ORDER BY sort_index ASC").bind(workspaceId),
    db.prepare("SELECT data_json FROM catering_dishes WHERE workspace_id = ? ORDER BY sort_index ASC").bind(workspaceId),
    db.prepare("SELECT data_json FROM master_vessels WHERE workspace_id = ? ORDER BY sort_index ASC").bind(workspaceId),
    db.prepare("SELECT data_json FROM custom_menus WHERE workspace_id = ? ORDER BY sort_index ASC").bind(workspaceId)
  ]);

  const wsRow = results[0].results && results[0].results[0];
  if (!wsRow) {
    return jsonResponse({
      ok: true,
      configured: true,
      authenticated: true,
      initialized: false,
      user: session.user,
      revision: 0,
      data: null
    });
  }

  const unwrap = (res) =>
    (res.results || [])
      .map(r => parseJsonSafe(r.data_json, null))
      .filter(Boolean);

  return jsonResponse({
    ok: true,
    configured: true,
    authenticated: true,
    initialized: true,
    user: session.user,
    revision: Number(wsRow.revision || 1),
    updatedAt: wsRow.updated_at,
    data: {
      profile: parseJsonSafe(wsRow.profile_json, {}),
      settings: parseJsonSafe(wsRow.settings_json, {}),
      orders: unwrap(results[1]),
      inventory: unwrap(results[2]),
      vendors: unwrap(results[3]),
      customers: unwrap(results[4]),
      cateringDishes: unwrap(results[5]),
      masterVessels: unwrap(results[6]),
      customMenus: unwrap(results[7])
    }
  });
}

async function handleSaveState(request, env) {
  const { db } = getD1Binding(env);
  if (!db) {
    return jsonResponse({ ok: false, configured: false, error: "D1 binding ('MY_DB' or 'DB') missing." }, 503);
  }

  const session = await getAuthenticatedSession(request, db);
  if (!session) {
    return jsonResponse({ ok: false, authenticated: false, error: "Sign in required." }, 401);
  }

  // Strictly scoped to this authenticated user's private workspace_id
  const workspaceId = session.workspaceId;

  let payload;
  try {
    payload = await request.json();
  } catch (_) {
    return jsonResponse({ ok: false, error: "Invalid JSON request body." }, 400);
  }

  const data = payload && payload.data ? payload.data : payload;
  if (!data || typeof data !== "object") {
    return jsonResponse({ ok: false, error: "Missing application data object." }, 400);
  }

  const nowIso = new Date().toISOString();
  const profile = data.profile && typeof data.profile === "object" ? data.profile : {};
  const settings = data.settings && typeof data.settings === "object" ? data.settings : {};
  const orders = Array.isArray(data.orders) ? data.orders : [];
  const inventory = Array.isArray(data.inventory) ? data.inventory : [];
  const vendors = Array.isArray(data.vendors) ? data.vendors : [];
  const customers = Array.isArray(data.customers) ? data.customers : [];
  const cateringDishes = Array.isArray(data.cateringDishes) ? data.cateringDishes : [];
  const masterVessels = Array.isArray(data.masterVessels) ? data.masterVessels : [];
  const customMenus = Array.isArray(data.customMenus) ? data.customMenus : [];

  const existingWs = await db
    .prepare("SELECT revision FROM app_workspaces WHERE workspace_id = ?")
    .bind(workspaceId)
    .first();
  const nextRevision = (existingWs ? Number(existingWs.revision || 0) : 0) + 1;

  const stmts = [
    db.prepare(
      `INSERT INTO app_workspaces (workspace_id, profile_json, settings_json, revision, updated_at)
       VALUES (?, ?, ?, ?, ?)
       ON CONFLICT(workspace_id) DO UPDATE SET
         profile_json = excluded.profile_json,
         settings_json = excluded.settings_json,
         revision = excluded.revision,
         updated_at = excluded.updated_at`
    ).bind(workspaceId, JSON.stringify(profile), JSON.stringify(settings), nextRevision, nowIso),
    db.prepare("DELETE FROM orders WHERE workspace_id = ?").bind(workspaceId),
    db.prepare("DELETE FROM inventory_items WHERE workspace_id = ?").bind(workspaceId),
    db.prepare("DELETE FROM vendors WHERE workspace_id = ?").bind(workspaceId),
    db.prepare("DELETE FROM vendor_transactions WHERE workspace_id = ?").bind(workspaceId),
    db.prepare("DELETE FROM customers WHERE workspace_id = ?").bind(workspaceId),
    db.prepare("DELETE FROM catering_dishes WHERE workspace_id = ?").bind(workspaceId),
    db.prepare("DELETE FROM master_vessels WHERE workspace_id = ?").bind(workspaceId),
    db.prepare("DELETE FROM custom_menus WHERE workspace_id = ?").bind(workspaceId)
  ];

  // Keep user's display name synced if edited in Settings Profile
  if (profile.name && String(profile.name).trim()) {
    stmts.push(
      db.prepare("UPDATE users SET name = ?, updated_at = ? WHERE id = ?")
        .bind(String(profile.name).trim(), nowIso, session.userId)
    );
  }

  orders.forEach((o, idx) => {
    const id = String(o.id || `ord_${idx}`);
    stmts.push(
      db.prepare(
        `INSERT INTO orders (id, workspace_id, order_number, customer_name, customer_phone, event_date, event_type, event_meal, guest_count, status, total_amount, advance_paid, balance_due, venue, data_json, sort_index, updated_at)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
      ).bind(
        `${workspaceId}:${id}`,
        workspaceId,
        o.orderNumber || "",
        o.customerName || "",
        o.customerPhone || "",
        o.eventDate || "",
        o.eventType || "",
        o.eventMeal || "",
        Number(o.guestCount || 0),
        o.status || "Booked",
        Number(o.totalAmount || 0),
        Number(o.advancePaid || 0),
        Number(o.balanceDue !== undefined ? o.balanceDue : (Number(o.totalAmount || 0) - Number(o.advancePaid || 0))),
        o.venue || "",
        JSON.stringify(o),
        idx,
        o.updatedAt || nowIso
      )
    );
  });

  inventory.forEach((it, idx) => {
    const id = String(it.id || `inv_${idx}`);
    stmts.push(
      db.prepare(
        `INSERT INTO inventory_items (id, workspace_id, name, category, stock, min_stock, unit, price, data_json, sort_index, updated_at)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
      ).bind(
        `${workspaceId}:${id}`,
        workspaceId,
        it.name || "Item",
        it.category || "",
        Number(it.stock || 0),
        Number(it.minStock || 0),
        it.unit || "kg",
        Number(it.price || 0),
        JSON.stringify(it),
        idx,
        it.updatedAt || nowIso
      )
    );
  });

  vendors.forEach((v, idx) => {
    const id = String(v.id || `ven_${idx}`);
    stmts.push(
      db.prepare(
        `INSERT INTO vendors (id, workspace_id, name, contact_person, phone, category, balance_due, address, data_json, sort_index, updated_at)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
      ).bind(
        `${workspaceId}:${id}`,
        workspaceId,
        v.name || "Vendor",
        v.contactPerson || "",
        v.phone || "",
        v.category || "",
        Number(v.balanceDue || 0),
        v.address || "",
        JSON.stringify(v),
        idx,
        v.updatedAt || nowIso
      )
    );

    if (Array.isArray(v.history)) {
      v.history.forEach((h, hIdx) => {
        const txId = String(h.id || `${id}_tx_${hIdx}`);
        const meta = parseVendorTxMeta(h.title);
        stmts.push(
          db.prepare(
            `INSERT INTO vendor_transactions (id, workspace_id, vendor_id, title, description, entry_type, amount, event_time, timestamp)
             VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`
          ).bind(
            `${workspaceId}:${txId}`,
            workspaceId,
            id,
            String(h.title || "Entry"),
            String(h.description || ""),
            meta.entryType,
            meta.amount,
            String(h.time || ""),
            String(h.timestamp || v.updatedAt || nowIso)
          )
        );
      });
    }
  });

  customers.forEach((c, idx) => {
    const id = String(c.id || `cust_${idx}`);
    stmts.push(
      db.prepare(
        `INSERT INTO customers (id, workspace_id, name, phone, balance, address, data_json, sort_index, updated_at)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`
      ).bind(
        `${workspaceId}:${id}`,
        workspaceId,
        c.name || "Customer",
        c.phone || "",
        Number(c.balance || 0),
        c.address || "",
        JSON.stringify(c),
        idx,
        c.updatedAt || nowIso
      )
    );
  });

  cateringDishes.forEach((d, idx) => {
    const dishObj = typeof d === "string" ? { id: `dish_${idx}`, name: d } : d;
    const id = String(dishObj.id || `dish_${idx}`);
    stmts.push(
      db.prepare(
        `INSERT INTO catering_dishes (id, workspace_id, name, category, food_type, unit, default_qty, data_json, sort_index, updated_at)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
      ).bind(
        `${workspaceId}:${id}`,
        workspaceId,
        dishObj.name || "Dish",
        dishObj.category || "",
        dishObj.foodType || "Veg",
        dishObj.unit || "plates",
        String(dishObj.defaultQty || ""),
        JSON.stringify(d),
        idx,
        nowIso
      )
    );
  });

  masterVessels.forEach((v, idx) => {
    const vesselObj = typeof v === "string" ? { id: `ves_${idx}`, name: v } : v;
    const id = String(vesselObj.id || `ves_${idx}`);
    stmts.push(
      db.prepare(
        `INSERT INTO master_vessels (id, workspace_id, name, category, total_qty, unit, data_json, sort_index, updated_at)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`
      ).bind(
        `${workspaceId}:${id}`,
        workspaceId,
        vesselObj.name || "Vessel",
        vesselObj.category || "",
        Number(vesselObj.totalQty || vesselObj.qty || 0),
        vesselObj.unit || "pcs",
        JSON.stringify(v),
        idx,
        nowIso
      )
    );
  });

  customMenus.forEach((m, idx) => {
    const id = String(m.id || `menu_${idx}`);
    stmts.push(
      db.prepare(
        `INSERT INTO custom_menus (id, workspace_id, name, event_type, food_type, data_json, sort_index, updated_at)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?)`
      ).bind(
        `${workspaceId}:${id}`,
        workspaceId,
        m.name || "Menu",
        m.eventType || "",
        m.foodType || "Veg",
        JSON.stringify(m),
        idx,
        m.updatedAt || nowIso
      )
    );
  });

  for (let i = 0; i < stmts.length; i += 60) {
    await db.batch(stmts.slice(i, i + 60));
  }

  return jsonResponse({
    ok: true,
    configured: true,
    authenticated: true,
    revision: nextRevision,
    updatedAt: nowIso
  });
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    try {
      if (url.pathname === "/api/health") {
        return await handleHealth(env);
      }
      if (url.pathname === "/api/auth/me" && request.method === "GET") {
        return await handleAuthMe(request, env);
      }
      if (url.pathname === "/api/auth/register" && request.method === "POST") {
        return await handleAuthRegister(request, env, url);
      }
      if (url.pathname === "/api/auth/login" && request.method === "POST") {
        return await handleAuthLogin(request, env, url);
      }
      if (url.pathname === "/api/auth/logout" && request.method === "POST") {
        return await handleAuthLogout(request, env, url);
      }
      if (url.pathname === "/api/state") {
        if (request.method === "GET") {
          return await handleGetState(request, env);
        }
        if (request.method === "PUT" || request.method === "POST") {
          return await handleSaveState(request, env);
        }
        return jsonResponse({ ok: false, error: "Method not allowed" }, 405);
      }

      if (env && env.ASSETS) {
        return await env.ASSETS.fetch(request);
      }

      return new Response("Not Found", { status: 404 });
    } catch (err) {
      console.error(JSON.stringify({
        message: "worker request failed",
        method: request.method,
        path: url.pathname,
        error: err instanceof Error ? err.message : String(err)
      }));
      return jsonResponse(
        { ok: false, error: err && err.message ? err.message : "Internal Worker error" },
        500
      );
    }
  }
};
