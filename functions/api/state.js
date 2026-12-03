import { ensureD1Schema, getWorkspaceId, jsonResponse, parseJsonSafe } from "../_lib/d1.js";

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

export async function onRequestGet(context) {
  const db = context.env && context.env.DB;
  if (!db) {
    return jsonResponse(
      { ok: false, configured: false, error: "D1 binding 'DB' missing." },
      503
    );
  }

  const workspaceId = getWorkspaceId(context.request);

  try {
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

    const data = {
      profile: parseJsonSafe(wsRow.profile_json, {}),
      settings: parseJsonSafe(wsRow.settings_json, {}),
      orders: unwrap(results[1]),
      inventory: unwrap(results[2]),
      vendors: unwrap(results[3]),
      customers: unwrap(results[4]),
      cateringDishes: unwrap(results[5]),
      masterVessels: unwrap(results[6]),
      customMenus: unwrap(results[7])
    };

    return jsonResponse({
      ok: true,
      configured: true,
      initialized: true,
      workspaceId,
      revision: Number(wsRow.revision || 1),
      updatedAt: wsRow.updated_at,
      data
    });
  } catch (err) {
    return jsonResponse(
      { ok: false, error: err && err.message ? err.message : "Failed to load state from D1" },
      500
    );
  }
}

export async function onRequestPut(context) {
  const db = context.env && context.env.DB;
  if (!db) {
    return jsonResponse(
      { ok: false, configured: false, error: "D1 binding 'DB' missing." },
      503
    );
  }

  const workspaceId = getWorkspaceId(context.request);

  let payload;
  try {
    payload = await context.request.json();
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

  try {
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

    // Execute all statements in batches of 60 (safe for Cloudflare D1 free tier batch limits)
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
  } catch (err) {
    return jsonResponse(
      { ok: false, error: err && err.message ? err.message : "Failed to save state to D1" },
      500
    );
  }
}

export async function onRequestPost(context) {
  return onRequestPut(context);
}
