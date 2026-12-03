// Cloudflare Worker Entrypoint: BRC Inventory (Static Assets + Cloudflare D1 Free Tier)

const SCHEMA_STATEMENTS = [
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

let schemaReady = false;

async function ensureD1Schema(db) {
  if (schemaReady) return;
  const stmts = SCHEMA_STATEMENTS.map(sql => db.prepare(sql));
  await db.batch(stmts);
  schemaReady = true;
}

function getD1Binding(env) {
  if (!env) return { db: null, bindingName: null };
  if (env.MY_DB) return { db: env.MY_DB, bindingName: "MY_DB" };
  if (env.DB) return { db: env.DB, bindingName: "DB" };
  return { db: null, bindingName: null };
}

function getWorkspaceId(request, url) {
  const raw =
    request.headers.get("X-BRC-Workspace") ||
    url.searchParams.get("workspace") ||
    "brc_main";
  const clean = String(raw).replace(/[^a-zA-Z0-9_-]/g, "").slice(0, 64);
  return clean || "brc_main";
}

function jsonResponse(body, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "no-store"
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

async function handleGetState(request, env, url) {
  const { db } = getD1Binding(env);
  if (!db) {
    return jsonResponse(
      { ok: false, configured: false, error: "D1 binding ('MY_DB' or 'DB') missing." },
      503
    );
  }

  const workspaceId = getWorkspaceId(request, url);
  await ensureD1Schema(db);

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
      initialized: false,
      workspaceId,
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
    initialized: true,
    workspaceId,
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

async function handleSaveState(request, env, url) {
  const { db } = getD1Binding(env);
  if (!db) {
    return jsonResponse(
      { ok: false, configured: false, error: "D1 binding ('MY_DB' or 'DB') missing." },
      503
    );
  }

  const workspaceId = getWorkspaceId(request, url);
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

  await ensureD1Schema(db);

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
    workspaceId,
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

      if (url.pathname === "/api/state") {
        if (request.method === "GET") {
          return await handleGetState(request, env, url);
        }
        if (request.method === "PUT" || request.method === "POST") {
          return await handleSaveState(request, env, url);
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
