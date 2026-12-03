-- BRC Inventory & Catering Management - Cloudflare D1 Schema
-- Free Tier Compatible (SQLite)

CREATE TABLE IF NOT EXISTS app_workspaces (
  workspace_id TEXT PRIMARY KEY,
  profile_json TEXT NOT NULL DEFAULT '{}',
  settings_json TEXT NOT NULL DEFAULT '{}',
  revision INTEGER NOT NULL DEFAULT 1,
  updated_at TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS orders (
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
);
CREATE INDEX IF NOT EXISTS idx_orders_workspace ON orders(workspace_id, sort_index);

CREATE TABLE IF NOT EXISTS inventory_items (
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
);
CREATE INDEX IF NOT EXISTS idx_inventory_workspace ON inventory_items(workspace_id, sort_index);

CREATE TABLE IF NOT EXISTS vendors (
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
);
CREATE INDEX IF NOT EXISTS idx_vendors_workspace ON vendors(workspace_id, sort_index);

CREATE TABLE IF NOT EXISTS vendor_transactions (
  id TEXT PRIMARY KEY,
  workspace_id TEXT NOT NULL,
  vendor_id TEXT NOT NULL,
  title TEXT NOT NULL,
  description TEXT,
  entry_type TEXT,
  amount REAL DEFAULT 0,
  event_time TEXT,
  timestamp TEXT
);
CREATE INDEX IF NOT EXISTS idx_vendor_tx_vendor ON vendor_transactions(workspace_id, vendor_id);

CREATE TABLE IF NOT EXISTS customers (
  id TEXT PRIMARY KEY,
  workspace_id TEXT NOT NULL,
  name TEXT NOT NULL,
  phone TEXT,
  balance REAL DEFAULT 0,
  address TEXT,
  data_json TEXT NOT NULL,
  sort_index INTEGER DEFAULT 0,
  updated_at TEXT
);
CREATE INDEX IF NOT EXISTS idx_customers_workspace ON customers(workspace_id, sort_index);

CREATE TABLE IF NOT EXISTS catering_dishes (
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
);
CREATE INDEX IF NOT EXISTS idx_dishes_workspace ON catering_dishes(workspace_id, sort_index);

CREATE TABLE IF NOT EXISTS master_vessels (
  id TEXT PRIMARY KEY,
  workspace_id TEXT NOT NULL,
  name TEXT NOT NULL,
  category TEXT,
  total_qty INTEGER DEFAULT 0,
  unit TEXT,
  data_json TEXT NOT NULL,
  sort_index INTEGER DEFAULT 0,
  updated_at TEXT
);
CREATE INDEX IF NOT EXISTS idx_vessels_workspace ON master_vessels(workspace_id, sort_index);

CREATE TABLE IF NOT EXISTS custom_menus (
  id TEXT PRIMARY KEY,
  workspace_id TEXT NOT NULL,
  name TEXT NOT NULL,
  event_type TEXT,
  food_type TEXT,
  data_json TEXT NOT NULL,
  sort_index INTEGER DEFAULT 0,
  updated_at TEXT
);
CREATE INDEX IF NOT EXISTS idx_menus_workspace ON custom_menus(workspace_id, sort_index);
