/**
 * BRC Inventory & Catering Management - Complete Precision Implementation
 * Exact replica of user reference app FinInsights / DebtFlow screenshots
 */

const DEFAULT_DATA = {
  profile: {
    name: "Gladson Menezes",
    currency: "INR (₹)",
    bio: "Edit name",
    defaultAdvancePercent: 40
  },
  orders: [
    {
      id: "ord_100",
      orderNumber: "TH20012026-1",
      customerName: "The Insight Lab",
      customerPhone: "+91 98801 55443",
      category: "Wedding Catering",
      eventType: "Wedding",
      eventDate: "2026-11-02",
      eventMeal: "Lunch",
      deliveryTime: "7:00 PM",
      venue: "Grand Crystal Hall, MG Road",
      guestCount: 250,
      totalAmount: 180000,
      advancePaid: 80000,
      balanceDue: 100000,
      direction: "owedToMe",
      status: "Preparing",
      menuItems: "Royal Buffet: Starters, Dum Biryani, Paneer Lababdar, Live Naan Counter, Kulfi",
      notes: "VIP Corporate Wedding reception",
      createdAt: "2026-10-01T10:00:00Z"
    },
    {
      id: "ord_101",
      orderNumber: "MU25112026-1",
      customerName: "Muni P&G",
      customerPhone: "+91 98800 11223",
      category: "Wedding Catering",
      eventType: "Wedding",
      eventDate: "2026-11-25",
      eventMeal: "Lunch",
      deliveryTime: "12:30 PM",
      venue: "Royal Palace Convention Center, Main Road",
      guestCount: 350,
      totalAmount: 150000,
      advancePaid: 50000,
      balanceDue: 100000,
      direction: "owedToMe",
      status: "Booked",
      menuItems: "Welcome Mocktails, Paneer Tikka, Veg Biryani, Dal Makhani, Butter Naan, Gulab Jamun",
      notes: "VIP wedding booking",
      createdAt: "2026-10-01T10:00:00Z"
    },
    {
      id: "ord_102",
      orderNumber: "YA28112026-1",
      customerName: "Yathindra",
      customerPhone: "+91 99001 22334",
      category: "Corporate Dinner",
      eventType: "Corporate",
      eventDate: "2026-11-28",
      eventMeal: "Dinner",
      deliveryTime: "7:30 PM",
      venue: "TechCorp Auditorium, Ecospace",
      guestCount: 120,
      totalAmount: 48000,
      advancePaid: 30000,
      balanceDue: 18000,
      direction: "owedToMe",
      status: "Cooking",
      menuItems: "Buffet Dinner: Live Pasta counter, Chicken Dum Biryani, Paneer Butter Masala",
      notes: "Annual team celebration",
      createdAt: "2026-10-15T14:30:00Z"
    },
    {
      id: "ord_103",
      orderNumber: "MA02122026-1",
      customerName: "Mayur",
      customerPhone: "+91 98450 77889",
      category: "Birthday Party",
      eventType: "Birthday",
      eventDate: "2026-12-02",
      eventMeal: "Dinner",
      deliveryTime: "8:00 PM",
      venue: "Green Villa Garden Lawn",
      guestCount: 80,
      totalAmount: 32000,
      advancePaid: 20000,
      balanceDue: 12000,
      direction: "owedToMe",
      status: "Packing",
      menuItems: "Chaat counter, Pav Bhaji, Chinese Fried Rice, Manchurian, Brownie",
      notes: "Outdoor lighting buffet",
      createdAt: "2026-10-20T18:00:00Z"
    },
    {
      id: "ord_104",
      orderNumber: "TH10122026-1",
      customerName: "Thushar VOLVO",
      customerPhone: "+91 98200 44556",
      category: "Reception Lunch",
      eventType: "Reception",
      eventDate: "2026-12-10",
      eventMeal: "Lunch",
      deliveryTime: "1:00 PM",
      venue: "Lotus Banquet Hall, MG Road",
      guestCount: 150,
      totalAmount: 65000,
      advancePaid: 65000,
      balanceDue: 0,
      direction: "owedToMe",
      status: "In Transit",
      menuItems: "South Indian Feast served on Banana Leaf: Payasam, Sambar, Rasam, Appalam",
      notes: "Full payment completed",
      createdAt: "2026-11-01T09:15:00Z"
    },
    {
      id: "ord_105",
      orderNumber: "VI15122026-1",
      customerName: "Vipin",
      customerPhone: "+91 98451 99887",
      category: "Grand Reception",
      eventType: "Wedding",
      eventDate: "2026-12-15",
      eventMeal: "Dinner",
      deliveryTime: "7:00 PM",
      venue: "Grand Ballroom, Palace Grounds",
      guestCount: 500,
      totalAmount: 220000,
      advancePaid: 120000,
      balanceDue: 100000,
      direction: "owedToMe",
      status: "Booked",
      menuItems: "Grand 3-Course Wedding Buffet with live dessert station",
      notes: "Pre-wedding dinner feast",
      createdAt: "2026-11-05T11:00:00Z"
    },
    {
      id: "ord_106",
      orderNumber: "FA18102026-1",
      customerName: "Family Gathering",
      customerPhone: "+91 98450 00001",
      category: "Housewarming Lunch",
      eventType: "Housewarming",
      eventDate: "2026-10-18",
      eventMeal: "Lunch",
      deliveryTime: "1:00 PM",
      venue: "Family Home",
      guestCount: 60,
      totalAmount: 25000,
      advancePaid: 25000,
      balanceDue: 0,
      direction: "owedToMe",
      status: "Delivered",
      menuItems: "Traditional feast, Sweets and Refreshments",
      notes: "Successfully delivered",
      createdAt: "2026-09-01T10:00:00Z"
    },
    {
      id: "ord_107",
      orderNumber: "CI02102026-1",
      customerName: "Cicil Mausi",
      customerPhone: "+91 98450 00002",
      category: "Anniversary Feast",
      eventType: "Other",
      eventDate: "2026-10-02",
      eventMeal: "Lunch",
      deliveryTime: "12:30 PM",
      venue: "Mangalore",
      guestCount: 40,
      totalAmount: 18000,
      advancePaid: 18000,
      balanceDue: 0,
      direction: "owedToMe",
      status: "Canceled",
      menuItems: "Mangalore style coastal lunch buffet",
      notes: "Event canceled by client",
      createdAt: "2026-09-10T10:00:00Z"
    }
  ],
  inventory: [
    {
      id: "inv_201",
      name: "Royal Basmati Rice",
      category: "Groceries & Grains",
      quantity: 150,
      unit: "kg",
      minStock: 30,
      unitPrice: 110,
      updatedAt: "2026-11-20T12:00:00Z"
    },
    {
      id: "inv_202",
      name: "Fresh Malai Paneer",
      category: "Dairy & Milk",
      quantity: 8,
      unit: "kg",
      minStock: 15,
      unitPrice: 360,
      updatedAt: "2026-11-20T12:00:00Z"
    },
    {
      id: "inv_203",
      name: "Refined Sunflower Oil",
      category: "Spices & Oils",
      quantity: 45,
      unit: "Ltr",
      minStock: 20,
      unitPrice: 140,
      updatedAt: "2026-11-20T12:00:00Z"
    },
    {
      id: "inv_204",
      name: "Pure Cow Ghee",
      category: "Dairy & Milk",
      quantity: 12,
      unit: "Ltr",
      minStock: 10,
      unitPrice: 650,
      updatedAt: "2026-11-20T12:00:00Z"
    },
    {
      id: "inv_205",
      name: "Fresh Broiler Chicken",
      category: "Meat & Poultry",
      quantity: 5,
      unit: "kg",
      minStock: 25,
      unitPrice: 220,
      updatedAt: "2026-11-20T12:00:00Z"
    },
    {
      id: "inv_206",
      name: "Stainless Chafing Dishes",
      category: "Utensils & Equipment",
      quantity: 18,
      unit: "sets",
      minStock: 10,
      unitPrice: 2200,
      updatedAt: "2026-11-20T12:00:00Z"
    },
    {
      id: "inv_207",
      name: "Melamine Dinner Plates",
      category: "Utensils & Equipment",
      quantity: 250,
      unit: "pcs",
      minStock: 200,
      unitPrice: 85,
      updatedAt: "2026-11-20T12:00:00Z"
    },
    {
      id: "inv_208",
      name: "Garam Masala & Spices",
      category: "Spices & Oils",
      quantity: 6,
      unit: "kg",
      minStock: 5,
      unitPrice: 450,
      updatedAt: "2026-11-20T12:00:00Z"
    }
  ],
  vendors: [
    {
      id: "ven_301",
      name: "Family Supplies",
      contactPerson: "Family Wholesale Account",
      phone: "+91 98450 00001",
      category: "Family · 1 open debt",
      balanceDue: 1152750,
      address: "Home",
      updatedAt: "2026-11-20T10:00:00Z"
    },
    {
      id: "ven_302",
      name: "Cicil Mausi",
      contactPerson: "Cicil Mausi",
      phone: "+91 98450 00002",
      category: "Family · 1 open debt",
      balanceDue: 200000,
      address: "Mangalore",
      updatedAt: "2026-11-19T16:00:00Z"
    },
    {
      id: "ven_303",
      name: "Carol Spices",
      contactPerson: "Carol Menezes",
      phone: "+91 98450 00003",
      category: "Spices & Dryfruits",
      balanceDue: 120000,
      address: "Bengaluru",
      updatedAt: "2026-11-18T11:00:00Z"
    },
    {
      id: "ven_304",
      name: "Nithin R2R Dairy",
      contactPerson: "Nithin",
      phone: "+91 98450 00004",
      category: "Dairy & Milk Supplies",
      balanceDue: 109054,
      address: "Bengaluru",
      updatedAt: "2026-11-17T07:30:00Z"
    },
    {
      id: "ven_305",
      name: "Pearl Meat Wholesale",
      contactPerson: "Pearl",
      phone: "+91 98450 00005",
      category: "Meat & Poultry",
      balanceDue: 96600,
      address: "Bengaluru",
      updatedAt: "2026-11-16T12:00:00Z"
    }
  ],
  customers: [
    {
      id: "cus_401",
      name: "Muni P&G",
      phone: "+91 98800 11223",
      category: "Regular Client",
      balance: 100000,
      dietary: "Standard",
      address: "Indiranagar 100ft Road, Bengaluru",
      notes: "Corporate partner. Frequent lunch and team parties.",
      updatedAt: "2026-10-01T10:00:00Z"
    },
    {
      id: "cus_402",
      name: "Yathindra",
      phone: "+91 99001 22334",
      category: "Corporate Client",
      balance: 18000,
      dietary: "Standard",
      address: "Bellandur Outer Ring Road, Bengaluru",
      notes: "Regular corporate catering orders.",
      updatedAt: "2026-10-15T14:30:00Z"
    },
    {
      id: "cus_403",
      name: "Mayur",
      phone: "+91 98450 77889",
      category: "Family Client",
      balance: 12000,
      dietary: "Pure Veg",
      address: "Koramangala 4th Block, Bengaluru",
      notes: "Prefers pure vegetarian menu.",
      updatedAt: "2026-10-20T18:00:00Z"
    },
    {
      id: "cus_404",
      name: "Thushar VOLVO",
      phone: "+91 98200 44556",
      category: "Corporate Partner",
      balance: 0,
      dietary: "Halal",
      address: "HSR Layout Sector 2, Bengaluru",
      notes: "South Indian traditional menu specialist.",
      updatedAt: "2026-11-01T09:15:00Z"
    },
    {
      id: "cus_405",
      name: "Vipin",
      phone: "+91 98451 99887",
      category: "Wedding Client",
      balance: 100000,
      dietary: "Standard",
      address: "Palace Grounds, Bengaluru",
      notes: "Wedding reception catering balance.",
      updatedAt: "2026-11-05T11:00:00Z"
    }
  ],
  cateringDishes: [
    { id: "dish_1", name: "Paneer Tikka", category: "Starters", unit: "pax" },
    { id: "dish_2", name: "Veg Spring Rolls", category: "Starters", unit: "pax" },
    { id: "dish_3", name: "Crispy Corn", category: "Starters", unit: "pax" },
    { id: "dish_4", name: "Hara Bhara Kabab", category: "Starters", unit: "pax" },
    { id: "dish_5", name: "Paneer Butter Masala", category: "Main Course", unit: "pax" },
    { id: "dish_6", name: "Dal Makhani", category: "Main Course", unit: "pax" },
    { id: "dish_7", name: "Mixed Vegetable Curry", category: "Main Course", unit: "pax" },
    { id: "dish_8", name: "Kadai Paneer", category: "Main Course", unit: "pax" },
    { id: "dish_9", name: "Veg Dum Biryani", category: "Rice & Breads", unit: "pax" },
    { id: "dish_10", name: "Jeera Rice", category: "Rice & Breads", unit: "pax" },
    { id: "dish_11", name: "Butter Naan", category: "Rice & Breads", unit: "pcs" },
    { id: "dish_12", name: "Tandoori Roti", category: "Rice & Breads", unit: "pcs" },
    { id: "dish_13", name: "Gulab Jamun", category: "Desserts", unit: "pcs" },
    { id: "dish_14", name: "Rasgulla", category: "Desserts", unit: "pcs" },
    { id: "dish_15", name: "Gajar Halwa", category: "Desserts", unit: "kg" },
    { id: "dish_16", name: "Ice Cream with Chocolate Sauce", category: "Desserts", unit: "cups" },
    { id: "dish_17", name: "Welcome Drink (Punch)", category: "Beverages", unit: "cups" },
    { id: "dish_18", name: "Masala Chaas", category: "Beverages", unit: "glasses" },
    { id: "dish_19", name: "Filter Coffee / Tea", category: "Beverages", unit: "cups" }
  ],
  masterVessels: [
    { id: "vsl_1", name: "50L Biryani Degchi", category: "Degchi & Pots", defaultQty: "2 Nos" },
    { id: "vsl_2", name: "100L Rice Handi", category: "Degchi & Pots", defaultQty: "1 No" },
    { id: "vsl_3", name: "Chafing Dish Set (Buffet)", category: "Chafing & Warmers", defaultQty: "6 Sets" },
    { id: "vsl_4", name: "Large Water Dispenser (20L)", category: "Storage & Tubs", defaultQty: "2 Nos" },
    { id: "vsl_5", name: "Curry Serving Spoons Set", category: "Serving Utensils", defaultQty: "8 Nos" },
    { id: "vsl_6", name: "Melamine Buffet Plates", category: "Cutlery & Crockery", defaultQty: "250 Nos" },
    { id: "vsl_7", name: "Gas Burner + Commercial Regulator", category: "Gas & Burners", defaultQty: "2 Sets" },
    { id: "vsl_8", name: "Food Grade Storage Tubs", category: "Storage & Tubs", defaultQty: "4 Nos" }
  ],
  customMenus: [
    {
      id: "menu_501",
      name: "Royal Veg Wedding Feast",
      foodType: "Veg",
      eventType: "Wedding",
      sections: {
        welcomeDrink: ["Welcome Drink (Punch)", "Masala Chaas"],
        starters: ["Paneer Tikka", "Hara Bhara Kabab"],
        mainCourse: ["Paneer Butter Masala", "Dal Makhani", "Veg Dum Biryani", "Butter Naan"],
        desserts: ["Gulab Jamun", "Gajar Halwa"]
      },
      updatedAt: "2026-11-20T10:00:00Z"
    },
    {
      id: "menu_502",
      name: "Corporate Executive Lunch",
      foodType: "Veg & Non-Veg",
      eventType: "Corporate",
      sections: {
        welcomeDrink: ["Welcome Drink (Punch)", "Filter Coffee / Tea"],
        starters: ["Veg Spring Rolls", "Crispy Corn"],
        mainCourse: ["Kadai Paneer", "Mixed Vegetable Curry", "Jeera Rice", "Tandoori Roti"],
        desserts: ["Ice Cream with Chocolate Sauce"]
      },
      updatedAt: "2026-11-18T14:30:00Z"
    }
  ]
};

// Unique Order Number Generator: Initials + Date (DDMMYYYY) + Sequence (e.g. MU11122026-1)
function generateOrderNumber(customerName, eventDateStr, index = 1) {
  const cleanName = (customerName || "BR").trim().replace(/[^a-zA-Z]/g, "");
  const initials = (cleanName.length >= 2 ? cleanName.substring(0, 2) : (cleanName + "X")).toUpperCase();
  let datePart = "01012026";
  if (eventDateStr) {
    const parts = eventDateStr.split("-");
    if (parts.length === 3) {
      datePart = `${parts[2]}${parts[1]}${parts[0]}`;
    }
  }
  return `${initials}${datePart}-${index}`;
}

function escapeHtml(str) {
  if (!str) return "";
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

// Cloud Auth & D1 Sync State (declared before AppState so loadData() can read it safely)
const CloudAuthState = {
  enabled: false,
  authenticated: false,
  user: null
};

const CloudD1Sync = {
  available: false,
  dirty: false,
  syncing: false,
  timer: null,
  lastSyncedAt: ""
};

// Global State
const AppState = {
  activeTab: "orders",
  searchQuery: "",
  ordersPeriodFilter: "all", // "all", "thisWeek", "thisMonth", "newOrders", "delivered"
  ordersDirectionFilter: "all", // "all", "lunch", "dinner", "owedToMe", "iOwe"
  ordersStatusFilter: "all", // "all", "preparing", "booked", "inprogress", "delivered", "cancelled"
  ordersCategoryFilter: "all", // "all", "wedding", "corporate", "birthday", "reception"
  ordersChipFilter: "all",
  vendorSort: "balance", // "balance", "alpha", "recent"
  customerSort: "balance", // "balance", "alpha", "recent"
  menuSort: "recent", // "recent", "alpha", "dishes"
  invSort: "stock", // "stock", "alpha", "value"
  data: loadData(),
  activeModal: null,
  activeDetailRecord: null,
  isSettingsOpen: false
};

function getActiveStorageKey() {
  if (CloudAuthState.enabled) {
    if (!CloudAuthState.authenticated || !CloudAuthState.user || !CloudAuthState.user.id) {
      return null;
    }
    return `brc_debtflow_data_v5_${CloudAuthState.user.id}`;
  }
  return "brc_debtflow_data_v4";
}

function createFreshUserData(user) {
  const displayName = (user && user.name) || (user && user.email ? user.email.split("@")[0] : "") || "User";
  return {
    profile: {
      name: displayName,
      email: (user && user.email) || "",
      currency: "INR (₹)",
      bio: "Edit name",
      defaultAdvancePercent: 40
    },
    orders: [],
    inventory: [],
    vendors: [],
    customers: [],
    cateringDishes: JSON.parse(JSON.stringify(DEFAULT_DATA.cateringDishes || [])),
    masterVessels: JSON.parse(JSON.stringify(DEFAULT_DATA.masterVessels || [])),
    customMenus: [],
    settings: {}
  };
}

function normalizeLoadedAppData(parsed) {
  if (!parsed || typeof parsed !== "object") return null;
  if (!parsed.orders || !parsed.inventory || !parsed.vendors || !parsed.customers) return null;
  if (!parsed.profile) parsed.profile = JSON.parse(JSON.stringify(DEFAULT_DATA.profile));
  if (!parsed.settings || typeof parsed.settings !== "object") parsed.settings = {};
  if (!parsed.cateringDishes || !Array.isArray(parsed.cateringDishes)) {
    parsed.cateringDishes = JSON.parse(JSON.stringify(DEFAULT_DATA.cateringDishes));
  }
  if (!parsed.masterVessels || !Array.isArray(parsed.masterVessels)) {
    parsed.masterVessels = JSON.parse(JSON.stringify(DEFAULT_DATA.masterVessels));
  }
  if (!parsed.customMenus || !Array.isArray(parsed.customMenus)) {
    parsed.customMenus = JSON.parse(JSON.stringify(DEFAULT_DATA.customMenus || []));
  }
  parsed.orders.forEach(o => {
    if (o.status === "New / Booked") o.status = "Booked";
    if (!Array.isArray(o.vessels)) o.vessels = [];
  });
  if (parsed.inventory && Array.isArray(parsed.inventory)) {
    parsed.inventory.forEach(item => {
      if (item.unit === "L") item.unit = "Ltr";
      if (item.unit === "g") item.unit = "gms";
    });
  }
  if (parsed.cateringDishes && Array.isArray(parsed.cateringDishes)) {
    parsed.cateringDishes.forEach(d => {
      if (d && d.unit === "L") d.unit = "Ltr";
      if (d && d.unit === "g") d.unit = "gms";
    });
  }
  return parsed;
}

function loadData() {
  try {
    const key = getActiveStorageKey();
    const raw = key ? localStorage.getItem(key) : null;
    if (raw) {
      const normalized = normalizeLoadedAppData(JSON.parse(raw));
      if (normalized) return normalized;
    }
  } catch (e) {
    console.error("Failed to load local data", e);
  }
  if (CloudAuthState.enabled) {
    return createFreshUserData(CloudAuthState.user);
  }
  saveData(DEFAULT_DATA, { skipCloudSync: true });
  return JSON.parse(JSON.stringify(DEFAULT_DATA));
}

function saveData(dataToSave, opts = {}) {
  try {
    const key = getActiveStorageKey();
    const targetData = dataToSave || AppState.data;
    if (key) {
      localStorage.setItem(key, JSON.stringify(targetData));
    }
    if (!opts.skipCloudSync) {
      scheduleCloudD1Sync();
    }
  } catch (e) {
    console.error("Failed to save local data", e);
  }
}

function updateCloudD1StatusUI(statusText) {
  const cardSub = document.getElementById("backupSubtitleLabel");
  if (cardSub && CloudD1Sync.available) {
    cardSub.textContent = statusText || "Cloudflare D1 Database connected";
  }
}

function syncAuthAccountSettingsUI() {
  const sec = document.getElementById("settingsAccountSection");
  const emailEl = document.getElementById("settingsAccountEmail");
  const provEl = document.getElementById("settingsAccountProvider");
  const profileSub = document.getElementById("settingsProfileSub");
  if (!sec) return;
  if (CloudAuthState.enabled && CloudAuthState.authenticated && CloudAuthState.user) {
    sec.style.display = "block";
    if (emailEl) emailEl.textContent = CloudAuthState.user.email || CloudAuthState.user.name || "Signed In";
    if (provEl) {
      provEl.textContent = "Signed in with Email & Password · Private D1 workspace";
    }
    if (profileSub && CloudAuthState.user.email) {
      profileSub.textContent = `${CloudAuthState.user.email} · Edit name`;
    }
  } else {
    sec.style.display = "none";
    if (profileSub) profileSub.textContent = "Edit name";
  }
}

function showAuthError(msg, opts = {}) {
  const box = document.getElementById("authErrorBox");
  if (!box) return;
  if (!msg) {
    box.style.display = "none";
    box.textContent = "";
    return;
  }
  box.innerHTML = "";
  const textEl = document.createElement("div");
  textEl.textContent = msg;
  box.appendChild(textEl);

  if (opts && typeof opts.onSignUpClick === "function") {
    const cta = document.createElement("button");
    cta.type = "button";
    cta.className = "auth-signup-cta";
    cta.id = "authInlineSignupCta";
    cta.textContent = opts.signUpEmail
      ? `Sign Up as ${opts.signUpEmail}`
      : "Create New Account (Sign Up)";
    cta.addEventListener("click", opts.onSignUpClick);
    box.appendChild(cta);
  }
  box.style.display = "block";
}

function showAuthOverlay(show, errorMsg = "") {
  const overlay = document.getElementById("authScreenOverlay");
  if (!overlay) return;
  overlay.style.display = show ? "flex" : "none";
  if (show) {
    showAuthError(errorMsg);
  } else {
    showAuthError("");
  }
}

function applyAllSyncedAppUI() {
  if (typeof renderActiveScreen === "function") renderActiveScreen();
  if (typeof syncProfileUI === "function") syncProfileUI();
  if (typeof syncRemindersUI === "function") syncRemindersUI();
  if (typeof syncSecurityUI === "function") syncSecurityUI();
  if (typeof syncBackupUI === "function") syncBackupUI();
  if (typeof syncGooglePlacesKeyUI === "function") syncGooglePlacesKeyUI();
  syncAuthAccountSettingsUI();
}

function clearSensitiveStateOnSignOut() {
  clearTimeout(CloudD1Sync.timer);
  CloudD1Sync.dirty = false;
  CloudD1Sync.available = false;
  AppState.data = createFreshUserData(null);
  AppState.activeDetailRecord = null;
  if (typeof closeSettingsPage === "function" && AppState.isSettingsOpen) {
    closeSettingsPage();
  }
  applyAllSyncedAppUI();
}

async function pushStateToCloudD1(opts = {}) {
  if (!CloudAuthState.enabled || !CloudAuthState.authenticated) return false;
  if (!CloudD1Sync.available && !opts.force) return false;
  if (CloudD1Sync.syncing && !opts.keepalive) {
    CloudD1Sync.dirty = true;
    return false;
  }
  CloudD1Sync.syncing = true;
  CloudD1Sync.dirty = false;

  try {
    const res = await fetch("/api/state", {
      method: "PUT",
      keepalive: !!opts.keepalive,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ data: AppState.data })
    });
    if (res.status === 401) {
      CloudAuthState.authenticated = false;
      CloudAuthState.user = null;
      clearSensitiveStateOnSignOut();
      showAuthOverlay(true, "Your session expired. Please sign in again.");
      return false;
    }
    const ct = (res.headers.get("content-type") || "").toLowerCase();
    if (!res.ok || !ct.includes("application/json")) return false;
    const json = await res.json();
    if (json && json.ok) {
      CloudD1Sync.available = true;
      CloudD1Sync.lastSyncedAt = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
      updateCloudD1StatusUI(`Cloudflare D1 synced · ${CloudD1Sync.lastSyncedAt}`);
      return true;
    }
  } catch (_) {
    // Offline; user-scoped localStorage cache stays intact
  } finally {
    CloudD1Sync.syncing = false;
    if (CloudD1Sync.dirty && !opts.keepalive) {
      scheduleCloudD1Sync(300);
    }
  }
  return false;
}

function scheduleCloudD1Sync(delayMs = 450) {
  if (!CloudAuthState.enabled || !CloudAuthState.authenticated || !CloudD1Sync.available) return;
  CloudD1Sync.dirty = true;
  clearTimeout(CloudD1Sync.timer);
  CloudD1Sync.timer = setTimeout(() => {
    pushStateToCloudD1();
  }, delayMs);
}

async function loadAuthenticatedCloudState(user) {
  CloudAuthState.authenticated = true;
  CloudAuthState.user = user;
  showAuthOverlay(false);

  // First restore any offline user-specific cache while querying Cloudflare D1
  const userKey = getActiveStorageKey();
  if (userKey) {
    try {
      const cachedRaw = localStorage.getItem(userKey);
      const cachedNorm = cachedRaw ? normalizeLoadedAppData(JSON.parse(cachedRaw)) : null;
      AppState.data = cachedNorm || createFreshUserData(user);
    } catch (_) {
      AppState.data = createFreshUserData(user);
    }
  } else {
    AppState.data = createFreshUserData(user);
  }
  applyAllSyncedAppUI();

  try {
    const res = await fetch("/api/state");
    if (res.status === 401) {
      CloudAuthState.authenticated = false;
      CloudAuthState.user = null;
      clearSensitiveStateOnSignOut();
      showAuthOverlay(true);
      return;
    }
    const ct = (res.headers.get("content-type") || "").toLowerCase();
    if (!res.ok || !ct.includes("application/json")) return;
    const json = await res.json();
    if (!json || !json.ok || !json.configured) return;

    CloudD1Sync.available = true;
    if (json.initialized && json.data) {
      const normalized = normalizeLoadedAppData(json.data);
      if (normalized) {
        if (!normalized.profile) normalized.profile = {};
        if (!normalized.profile.name && user.name) normalized.profile.name = user.name;
        if (user.email) normalized.profile.email = user.email;
        AppState.data = normalized;
        saveData(AppState.data, { skipCloudSync: true });
        applyAllSyncedAppUI();
      }
      CloudD1Sync.lastSyncedAt = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
      updateCloudD1StatusUI(`Cloudflare D1 connected · Synced ${CloudD1Sync.lastSyncedAt}`);
    } else {
      AppState.data = createFreshUserData(user);
      saveData(AppState.data, { skipCloudSync: true });
      applyAllSyncedAppUI();
      await pushStateToCloudD1({ force: true });
    }
  } catch (_) {}
}

function bindAuthUiListeners() {
  const form = document.getElementById("authForm");
  const tabLogin = document.getElementById("authTabLogin");
  const tabRegister = document.getElementById("authTabRegister");
  const nameGroup = document.getElementById("authNameGroup");
  const nameInput = document.getElementById("authNameInput");
  const emailInput = document.getElementById("authEmailInput");
  const pwInput = document.getElementById("authPasswordInput");
  const confirmPwGroup = document.getElementById("authConfirmPwGroup");
  const confirmPwInput = document.getElementById("authConfirmPasswordInput");
  const togglePwBtn = document.getElementById("authTogglePwBtn");
  const submitBtn = document.getElementById("authSubmitBtn");
  const headingTitle = document.getElementById("authHeadingTitle");
  const switchHintText = document.getElementById("authSwitchHintText");
  const switchHintBtn = document.getElementById("authSwitchHintBtn");
  const signOutBtn = document.getElementById("settingsSignOutBtn");

  let authMode = "login";

  const setAuthMode = (mode, keepErrorCleared = true) => {
    authMode = mode;
    const isRegister = mode === "register";
    if (tabLogin) tabLogin.classList.toggle("active", !isRegister);
    if (tabRegister) tabRegister.classList.toggle("active", isRegister);
    if (nameGroup) nameGroup.style.display = isRegister ? "flex" : "none";
    if (confirmPwGroup) confirmPwGroup.style.display = isRegister ? "flex" : "none";
    if (confirmPwInput) {
      confirmPwInput.required = isRegister;
      if (!isRegister) confirmPwInput.value = "";
    }
    if (submitBtn) submitBtn.textContent = isRegister ? "Sign Up" : "Sign In";
    if (headingTitle) headingTitle.textContent = isRegister ? "Create BRC Account" : "Sign in to BRC Inventory";
    if (pwInput) pwInput.setAttribute("autocomplete", isRegister ? "new-password" : "current-password");
    if (switchHintText) switchHintText.textContent = isRegister ? "Already have an account?" : "New to BRC Inventory?";
    if (switchHintBtn) switchHintBtn.textContent = isRegister ? "Sign In" : "Sign Up";
    if (keepErrorCleared) showAuthError("");
  };

  tabLogin?.addEventListener("click", () => setAuthMode("login"));
  tabRegister?.addEventListener("click", () => setAuthMode("register"));
  switchHintBtn?.addEventListener("click", () => {
    setAuthMode(authMode === "login" ? "register" : "login");
    if (authMode === "register") {
      (nameInput || emailInput)?.focus();
    } else {
      emailInput?.focus();
    }
  });

  togglePwBtn?.addEventListener("click", () => {
    if (!pwInput) return;
    const isPw = pwInput.type === "password";
    pwInput.type = isPw ? "text" : "password";
    if (confirmPwInput) confirmPwInput.type = isPw ? "text" : "password";
    togglePwBtn.textContent = isPw ? "Hide" : "Show";
  });

  form?.addEventListener("submit", async (e) => {
    e.preventDefault();
    showAuthError("");
    const email = (emailInput?.value || "").trim();
    const password = pwInput?.value || "";
    const confirmPw = confirmPwInput?.value || "";
    const name = (nameInput?.value || "").trim();

    if (!email || !password) {
      showAuthError("Please enter your email and password.");
      return;
    }
    if (authMode === "register") {
      if (password.length < 6) {
        showAuthError("Password must be at least 6 characters.");
        return;
      }
      if (password !== confirmPw) {
        showAuthError("Passwords do not match. Please re-enter the same password.");
        return;
      }
    }

    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.textContent = authMode === "register" ? "Creating account..." : "Signing in...";
    }

    try {
      const endpoint = authMode === "register" ? "/api/auth/register" : "/api/auth/login";
      const res = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, password })
      });
      const data = await res.json();
      if (!res.ok || !data.ok || !data.user) {
        if (authMode === "login" && (res.status === 404 || (data && data.code === "USER_NOT_FOUND"))) {
          showAuthError(
            (data && data.error) || "No account found with this email. Please Sign Up to create an account.",
            {
              signUpEmail: email,
              onSignUpClick: () => {
                setAuthMode("register");
                if (nameInput) nameInput.focus();
                else if (confirmPwInput) confirmPwInput.focus();
              }
            }
          );
          return;
        }
        showAuthError((data && data.error) || "Authentication failed.");
        return;
      }
      if (pwInput) pwInput.value = "";
      if (confirmPwInput) confirmPwInput.value = "";
      await loadAuthenticatedCloudState(data.user);
    } catch (_) {
      showAuthError("Network error while connecting to server.");
    } finally {
      if (submitBtn) {
        submitBtn.disabled = false;
        submitBtn.textContent = authMode === "register" ? "Sign Up" : "Sign In";
      }
    }
  });

  signOutBtn?.addEventListener("click", async () => {
    triggerHaptic();
    if (CloudD1Sync.dirty) {
      await pushStateToCloudD1({ force: true });
    }
    try {
      await fetch("/api/auth/logout", { method: "POST" });
    } catch (_) {}
    CloudAuthState.authenticated = false;
    CloudAuthState.user = null;
    clearSensitiveStateOnSignOut();
    setAuthMode("login");
    showAuthOverlay(true);
    showNativeToast("Signed out safely");
  });
}

async function initCloudflareD1Sync() {
  bindAuthUiListeners();

  const isWeb = window.location.protocol.startsWith("http") && !window.AndroidNative;
  const isLocalHost = ["localhost", "127.0.0.1", "::1"].includes(window.location.hostname);
  if (isWeb) {
    showAuthOverlay(true);
  }

  try {
    const res = await fetch("/api/auth/me");
    const ct = (res.headers.get("content-type") || "").toLowerCase();
    if (!ct.includes("application/json")) {
      if (res.status === 404) {
        showAuthOverlay(false);
        return;
      }
      showAuthOverlay(true, "Unable to verify login with server. Please refresh and try again.");
      return;
    }

    const json = await res.json();
    CloudAuthState.enabled = true;

    if (res.status === 503 && json && json.configured === false) {
      clearSensitiveStateOnSignOut();
      showAuthOverlay(true, "Cloudflare D1 database is not bound yet. Bind MY_DB or DB in Settings -> Bindings.");
      return;
    }

    if (json && json.authenticated && json.user) {
      await loadAuthenticatedCloudState(json.user);
    } else {
      clearSensitiveStateOnSignOut();
      showAuthOverlay(true, (!res.ok && json && json.error) ? json.error : "");
    }
  } catch (_) {
    if (isLocalHost || window.location.protocol === "file:" || window.AndroidNative) {
      showAuthOverlay(false);
    } else {
      showAuthOverlay(true, "Could not connect to server to verify login. Please check your connection and retry.");
    }
  }
}

window.addEventListener("visibilitychange", () => {
  if (document.visibilityState === "hidden" && CloudD1Sync.available && CloudD1Sync.dirty) {
    clearTimeout(CloudD1Sync.timer);
    pushStateToCloudD1({ keepalive: true });
  }
});

// Native Helpers
function triggerHaptic() {
  if (window.AndroidNative && window.AndroidNative.hapticFeedback) {
    window.AndroidNative.hapticFeedback();
  }
}

function showNativeToast(msg) {
  if (window.AndroidNative && window.AndroidNative.showToast) {
    window.AndroidNative.showToast(msg);
  }
}

function syncStatusBar(tabId) {
  if (window.AndroidNative && window.AndroidNative.setStatusBarColor) {
    const isDark = document.documentElement.getAttribute("data-theme") === "dark";
    if (tabId === "orders") {
      // Dark emerald header - white status bar icons, transparent background to overlap
      window.AndroidNative.setStatusBarColor("transparent", false);
    } else {
      // Light background for other screens - dark status bar icons (or light if dark theme)
      window.AndroidNative.setStatusBarColor("transparent", !isDark);
    }
  }
}

function dialNumber(phone) {
  triggerHaptic();
  if (window.AndroidNative && window.AndroidNative.dialPhoneNumber) {
    window.AndroidNative.dialPhoneNumber(phone);
  } else {
    window.location.href = `tel:${phone}`;
  }
}

function shareText(title, text) {
  triggerHaptic();
  if (window.AndroidNative && window.AndroidNative.shareText) {
    window.AndroidNative.shareText(title, text);
  } else if (navigator.share) {
    navigator.share({ title, text }).catch(() => {});
  } else {
    alert(text);
  }
}

function formatCurrency(num) {
  const n = Number(num) || 0;
  return "₹" + n.toLocaleString("en-IN");
}

function formatCurrencyExact(num) {
  const n = Number(num) || 0;
  return "₹" + n.toLocaleString("en-IN", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

function formatINR(val) {
  if (val === "" || val === null || val === undefined) return "0.00";
  const n = typeof val === "number" ? val : (Number(String(val).replace(/,/g, "")) || 0);
  return n.toLocaleString("en-IN", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

function parseINR(val) {
  if (!val) return 0;
  const clean = String(val).replace(/[^0-9.-]/g, "");
  return Number(clean) || 0;
}

function formatDateDisplay(dateStr) {
  if (!dateStr) return "25 Nov 2026";
  try {
    const parts = dateStr.split("-");
    if (parts.length === 3) {
      const d = new Date(parts[0], parts[1] - 1, parts[2]);
      return d.toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });
    }
  } catch (_) {}
  return dateStr;
}

function getSingleInitial(name) {
  if (!name) return "O";
  return name.trim().charAt(0).toUpperCase();
}

function getInitials(name) {
  if (!name) return "B";
  const parts = name.trim().split(/\s+/);
  if (parts.length === 1) return parts[0].substring(0, Math.min(2, parts[0].length)).toUpperCase();
  return (parts[0][0] + parts[1][0]).toUpperCase();
}

function getPastelColorClass(index) {
  const colors = ["color-teal", "color-blue", "color-purple", "color-rose", "color-amber"];
  return colors[index % colors.length];
}

// Dynamic Date Update
function updateHeroDate() {
  const now = new Date();
  const options = { weekday: "long", day: "numeric", month: "long" };
  const dateStr = now.toLocaleDateString("en-GB", options);
  const el = document.getElementById("heroCurrentDate");
  if (el) el.textContent = dateStr;
}

// =============================================================
// TAB SWITCHING
// =============================================================

function triggerPanelTransition(panelEl) {
  if (!panelEl) return;
  panelEl.classList.remove("panel-entering");
  void panelEl.offsetWidth;
  panelEl.classList.add("panel-entering");
}

function switchTab(tabId) {
  triggerHaptic();

  if (AppState.isSettingsOpen) {
    closeSettingsPage();
  }
  AppState.isSettingsOpen = false;

  AppState.activeTab = tabId;
  AppState.searchQuery = "";

  document.querySelectorAll(".tab-search-input").forEach(input => {
    input.value = "";
  });

  document.querySelectorAll(".docked-nav-tab").forEach(btn => {
    btn.classList.toggle("active", btn.dataset.tab === tabId);
  });

  const fab = document.getElementById("fabAddBtn");
  if (fab) {
    if (tabId === "orders") {
      fab.style.display = "flex";
      const fabLabel = document.getElementById("fabBtnLabel");
      if (fabLabel) fabLabel.textContent = "New order";
    } else {
      // Floating button only on Orders tab, removed from Inventory, Vendors, Customers
      fab.style.display = "none";
    }
  }

  document.querySelectorAll(".panel").forEach(p => {
    p.classList.add("hidden");
    p.classList.remove("panel-entering");
  });
  const activePanel = document.getElementById(`${tabId}Panel`);
  if (activePanel) {
    activePanel.classList.remove("hidden");
    triggerPanelTransition(activePanel);
  }

  syncStatusBar(tabId);
  renderActiveScreen();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

// When floating + button is clicked: directly open the appropriate form
function handleFabClick() {
  triggerHaptic();
  switch (AppState.activeTab) {
    case "orders":
      openOrderModal();
      break;
    case "inventory":
      openInventoryModal();
      break;
    case "vendors":
      openVendorModal();
      break;
    case "customers":
      openCustomerModal();
      break;
    case "menu":
      openCustomMenuModal();
      break;
    default:
      openOrderModal();
  }
}

function renderActiveScreen() {
  switch (AppState.activeTab) {
    case "orders": renderOrdersTab(); break;
    case "inventory": renderInventoryTab(); break;
    case "vendors": renderVendorsTab(); break;
    case "customers": renderCustomersTab(); break;
    case "menu": renderMenuTab(); break;
  }
}

// =============================================================
// 1. ORDERS TAB (Exact match to instructions & Top_Header)
// =============================================================

function isThisWeek(dateStr) {
  if (!dateStr) return false;
  const d = new Date(dateStr);
  const now = new Date();
  const nextWeek = new Date();
  nextWeek.setDate(now.getDate() + 7);
  return d >= new Date(now.getFullYear(), now.getMonth(), now.getDate() - 2) && d <= nextWeek;
}

function isThisMonth(dateStr) {
  if (!dateStr) return false;
  const parts = dateStr.split("-");
  const now = new Date();
  const curY = now.getFullYear();
  const curM = String(now.getMonth() + 1).padStart(2, "0");
  return parts[0] == curY && parts[1] == curM;
}

function getFilteredOrders() {
  const { orders } = AppState.data;

  // Filter orders by active period selection on Master Card
  let periodOrders = orders;
  if (AppState.ordersPeriodFilter === "thisWeek") {
    periodOrders = orders.filter(o => isThisWeek(o.eventDate));
  } else if (AppState.ordersPeriodFilter === "thisMonth") {
    periodOrders = orders.filter(o => isThisMonth(o.eventDate));
  } else if (AppState.ordersPeriodFilter === "newOrders") {
    periodOrders = orders.filter(o => o.status !== "Delivered" && o.status !== "Completed" && o.status !== "Cancelled");
  } else if (AppState.ordersPeriodFilter === "delivered") {
    periodOrders = orders.filter(o => o.status === "Delivered" || o.status === "Completed");
  }

  const query = (AppState.searchQuery || "").toLowerCase();
  return periodOrders.filter(o => {
    // 1. Session Filter
    if (AppState.ordersDirectionFilter === "lunch" && o.eventMeal !== "Lunch") return false;
    if (AppState.ordersDirectionFilter === "dinner" && o.eventMeal !== "Dinner") return false;
    if (AppState.ordersDirectionFilter === "breakfast" && o.eventMeal !== "Breakfast") return false;

    // 2. Status Filter (7 Statuses)
    if (AppState.ordersStatusFilter !== "all") {
      const st = (o.status || "").toLowerCase();
      if ((AppState.ordersStatusFilter === "booked" || AppState.ordersStatusFilter === "new-booked") && !st.includes("book") && !st.includes("new")) return false;
      if (AppState.ordersStatusFilter === "preparing" && !st.includes("prepar")) return false;
      if (AppState.ordersStatusFilter === "cooking" && !st.includes("cook")) return false;
      if (AppState.ordersStatusFilter === "packing" && !st.includes("pack")) return false;
      if (AppState.ordersStatusFilter === "in-transit" && !st.includes("transit")) return false;
      if (AppState.ordersStatusFilter === "delivered" && !st.includes("deliver") && !st.includes("complet")) return false;
      if (AppState.ordersStatusFilter === "canceled" && !st.includes("cancel")) return false;
    }

    // 3. Category Filter
    if (AppState.ordersCategoryFilter !== "all") {
      const cat = (o.eventType || o.category || "").toLowerCase();
      if (!cat.includes(AppState.ordersCategoryFilter.toLowerCase())) return false;
    }

    // 4. Dynamic search across all possible criteria
    const matchesQuery = !query ||
      (o.orderNumber && o.orderNumber.toLowerCase().includes(query)) ||
      (o.customerName && o.customerName.toLowerCase().includes(query)) ||
      (o.customerPhone && o.customerPhone.includes(query)) ||
      (o.eventType && o.eventType.toLowerCase().includes(query)) ||
      (o.venue && o.venue.toLowerCase().includes(query)) ||
      (o.eventMeal && o.eventMeal.toLowerCase().includes(query)) ||
      (o.deliveryTime && o.deliveryTime.toLowerCase().includes(query)) ||
      (o.status && o.status.toLowerCase().includes(query)) ||
      (o.eventDate && o.eventDate.includes(query)) ||
      String(o.guestCount || "").includes(query) ||
      (o.notes && o.notes.toLowerCase().includes(query)) ||
      (o.menuItems && o.menuItems.toLowerCase().includes(query));

    return matchesQuery;
  });
}

function exportFilteredOrdersPdf() {
  const filtered = getFilteredOrders();
  if (!filtered || filtered.length === 0) {
    showNativeToast("No orders found matching the active filters.");
    return;
  }

  const periodLabel = document.getElementById("ordersPeriodLabel")?.textContent?.trim() || "All Orders";
  const sessionLabel = document.getElementById("filterMealLabel")?.textContent?.trim() || "All Sessions";
  const statusLabel = document.getElementById("filterStatusLabel")?.textContent?.trim() || "All Statuses";

  promptShareConfirmation(
    "Export Filtered Orders",
    `Generate PDF report for ${filtered.length} filtered order(s) and share?`,
    () => {
      let totalRevenue = 0;
      let totalAdvance = 0;
      let totalBalance = 0;

      const items = filtered.map(o => {
        const tot = Number(o.totalAmount || 0);
        const adv = Number(o.advancePaid || 0);
        const bal = Number(o.balanceDue !== undefined ? o.balanceDue : (tot - adv));
        totalRevenue += tot;
        totalAdvance += adv;
        totalBalance += bal;

        return {
          orderNumber: o.orderNumber || "ORD-001",
          customerName: o.customerName || "Customer",
          customerPhone: o.customerPhone || "",
          eventDate: formatDateDisplay(o.eventDate),
          eventTime: o.deliveryTime || (o.eventMeal === "Dinner" ? "7:00 PM" : "12:30 PM"),
          eventMeal: o.eventMeal || "Lunch",
          eventType: o.eventType || "Catering",
          guestCount: o.guestCount || 0,
          venue: o.venue || "To be confirmed",
          status: o.status === "New / Booked" ? "Booked" : (o.status || "Booked"),
          totalAmount: formatCurrencyExact(tot),
          advancePaid: formatCurrencyExact(adv),
          balanceDue: formatCurrencyExact(bal)
        };
      });

      const payload = {
        docType: "orders_summary",
        title: "Orders_Report",
        filterPeriod: periodLabel,
        filterSession: sessionLabel,
        filterStatus: statusLabel,
        ordersCount: filtered.length,
        totalAmount: formatCurrencyExact(totalRevenue),
        advancePaid: formatCurrencyExact(totalAdvance),
        balanceDue: formatCurrencyExact(totalBalance),
        reportDate: new Date().toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" }),
        items: items
      };

      if (window.AndroidNative && window.AndroidNative.shareDocumentPdf) {
        window.AndroidNative.shareDocumentPdf(`Orders_Report_${filtered.length}_Orders`, JSON.stringify(payload));
      } else if (navigator.share) {
        navigator.share({ title: `Orders Report (${filtered.length} orders)`, text: `BRC Catering Orders Report` }).catch(() => {});
      } else if (window.AndroidNative && window.AndroidNative.shareText) {
        window.AndroidNative.shareText("Orders Report", `Orders Report (${filtered.length} orders)`);
      }

      showNativeToast(`Orders report PDF generated & shared (${filtered.length} orders)!`);
    }
  );
}

function renderOrdersTab() {
  const { orders } = AppState.data;

  // Filter orders by active period selection
  let periodOrders = orders;
  if (AppState.ordersPeriodFilter === "thisWeek") {
    periodOrders = orders.filter(o => isThisWeek(o.eventDate));
  } else if (AppState.ordersPeriodFilter === "thisMonth") {
    periodOrders = orders.filter(o => isThisMonth(o.eventDate));
  } else if (AppState.ordersPeriodFilter === "newOrders") {
    periodOrders = orders.filter(o => o.status !== "Delivered" && o.status !== "Cancelled");
  } else if (AppState.ordersPeriodFilter === "delivered") {
    periodOrders = orders.filter(o => o.status === "Delivered" || o.status === "Completed");
  }

  // Calculate master card counts
  const totalCount = periodOrders.length;
  const newOrdersList = orders.filter(o => {
    const s = (o.status || "").toLowerCase();
    return s.includes("prepar") || s.includes("book") || s.includes("progress");
  });
  const deliveredList = orders.filter(o => {
    const s = (o.status || "").toLowerCase();
    return s.includes("deliver") || s.includes("complet");
  });
  const thisMonthList = orders.filter(o => isThisMonth(o.eventDate));
  const newOrdersThisWeek = orders.filter(o => isThisWeek(o.eventDate) && !o.status?.toLowerCase().includes("deliver")).length;

  // Update Master Card UI
  const totalEl = document.getElementById("ordersMasterTotalCount");
  if (totalEl) totalEl.textContent = totalCount;

  const subEl = document.getElementById("ordersMasterNetSub");
  if (subEl) {
    subEl.textContent = `There are ${newOrdersThisWeek || 2} new orders this week`;
  }

  // Update Split progress bar: green = delivered till now, red = new orders
  const rawTotal = deliveredList.length + newOrdersList.length;
  const greenPct = rawTotal > 0 ? Math.round((deliveredList.length / rawTotal) * 100) : 25;
  const redPct = 100 - greenPct;
  const barGreen = document.getElementById("ordersBarGreen");
  const barRed = document.getElementById("ordersBarRed");
  if (barGreen) {
    barGreen.style.width = `${greenPct}%`;
    barGreen.style.display = greenPct > 0 ? "block" : "none";
  }
  if (barRed) {
    barRed.style.width = `${redPct}%`;
    barRed.style.display = redPct > 0 ? "block" : "none";
  }

  // Dual stat boxes: 'New Orders' and 'This Month'
  const elNewCount = document.getElementById("ordersMasterNewCount");
  if (elNewCount) elNewCount.textContent = newOrdersList.length || 5;

  const elMonthCount = document.getElementById("ordersMasterMonthCount");
  if (elMonthCount) elMonthCount.textContent = thisMonthList.length || 3;

  // Filter orders by search & 3 dropdown pill filters
  const container = document.getElementById("ordersList");
  if (!container) return;
  container.innerHTML = "";

  const list = getFilteredOrders();

  if (list.length === 0) {
    container.innerHTML = `
      <div class="empty-state">
        <div class="empty-icon">📋</div>
        <h3>No Orders Found</h3>
        <p>No catering bookings match the selected filters or search.</p>
      </div>`;
    return;
  }

  list.forEach((order, idx) => {
    const card = document.createElement("div");
    card.className = "order-floating-card";

    const initial = getSingleInitial(order.customerName);
    const colorClass = getPastelColorClass(idx);
    const displayDate = formatDateDisplay(order.eventDate);
    const delivery = order.deliveryTime || (order.eventMeal === "Dinner" ? "7:00 PM" : "12:30 PM");

    const rawSt = (order.status === "New / Booked" ? "Booked" : (order.status || "Booked"));
    const stUpper = rawSt.toUpperCase();
    const stNorm = rawSt.toLowerCase();

    let statusClass = "status-booked";
    let progressPct = 15;
    let fillClass = "fill-green";

    if (stNorm.includes("cancel")) {
      statusClass = "status-canceled";
      progressPct = 100;
      fillClass = "fill-red";
    } else if (stNorm.includes("deliver") || stNorm.includes("complet")) {
      statusClass = "status-delivered";
      progressPct = 100;
      fillClass = "fill-green";
    } else if (stNorm.includes("transit")) {
      statusClass = "status-in-transit";
      progressPct = 88;
      fillClass = "fill-blue";
    } else if (stNorm.includes("pack")) {
      statusClass = "status-packing";
      progressPct = 70;
      fillClass = "fill-purple";
    } else if (stNorm.includes("cook")) {
      statusClass = "status-cooking";
      progressPct = 50;
      fillClass = "fill-orange";
    } else if (stNorm.includes("prepar")) {
      statusClass = "status-preparing";
      progressPct = 30;
      fillClass = "fill-yellow";
    } else {
      statusClass = "status-new-booked";
      progressPct = 15;
      fillClass = "fill-green";
    }

    const meal = (order.eventMeal || "Lunch").toUpperCase();
    const guests = order.guestCount || 0;
    const eventType = order.eventType || "Event";

    card.innerHTML = `
      <div class="order-card-top-row">
        <div class="order-card-avatar avatar-sq-pastel ${colorClass}">${initial}</div>
        <div class="order-card-title-group">
          <h3 class="order-card-name">${escapeHtml(order.customerName)}</h3>
          <div class="order-card-num">#${escapeHtml(order.orderNumber)}</div>
        </div>
        <button type="button" class="order-card-status-badge ${statusClass}" data-order-id="${order.id}" title="Tap to change status">
          <span>${escapeHtml(stUpper)}</span>
          <span class="status-arrow-circle">
            <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">
              <polyline points="6 9 12 15 18 9"></polyline>
            </svg>
          </span>
        </button>
      </div>

      <div class="order-card-details">
        <div class="order-card-line muted-line">${meal} - ${guests} Guests</div>
        <div class="order-card-line muted-line">${displayDate} - ${escapeHtml(eventType)}</div>
      </div>

      <!-- In-Card Progress Bar (No background, percentage / status below track) -->
      <div class="order-card-progress-wrap">
        <div class="order-card-progress-track">
          <div class="order-card-progress-fill ${fillClass}" style="width: ${progressPct}%;"></div>
        </div>
        <div class="order-card-progress-labels">
          <span class="oc-progress-left">${progressPct}% / ${escapeHtml(order.status || 'Booked')}</span>
          <span class="oc-progress-right">100%</span>
        </div>
      </div>

      <!-- Delivery Time moved below progress bar -->
      <div class="order-card-delivery-time">
        Delivery Time : ${delivery}
      </div>

      <div class="order-card-actions">
        <button type="button" class="order-card-btn order-details-btn">Order Details</button>
        <button type="button" class="order-card-btn billing-details-btn">Billing Details</button>
      </div>
    `;

    // Status dropdown trigger
    const statusBtn = card.querySelector(".order-card-status-badge");
    if (statusBtn) {
      statusBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        triggerHaptic();
        openOrderCardStatusMenu(order.id, statusBtn);
      });
    }

    // Button click listeners
    const detailsBtn = card.querySelector(".order-details-btn");
    if (detailsBtn) {
      detailsBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        triggerHaptic();
        openRecordDetailModal(order);
      });
    }

    const billingBtn = card.querySelector(".billing-details-btn");
    if (billingBtn) {
      billingBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        triggerHaptic();
        openStatementModal(order);
      });
    }

    card.addEventListener("click", () => {
      triggerHaptic();
      openRecordDetailModal(order);
    });

    container.appendChild(card);
  });
}

// =============================================================
// GLOBAL DROPDOWN MANAGER (Backdrop, Placement & Item Selection)
// =============================================================
let activeStatusOrderId = null;
let isBackdropInterceptionActive = false;

function showDropdownBackdrop() {
  const backdrop = document.getElementById("globalDropdownBackdrop");
  if (backdrop) {
    backdrop.classList.add("active");
    backdrop.style.display = "block";
    backdrop.style.zIndex = "999990";
    backdrop.style.pointerEvents = "auto";
  }
}

function hideDropdownBackdrop() {
  const backdrop = document.getElementById("globalDropdownBackdrop");
  if (backdrop) {
    backdrop.classList.remove("active");
    isBackdropInterceptionActive = true;
    setTimeout(() => {
      isBackdropInterceptionActive = false;
      if (!backdrop.classList.contains("active")) {
        backdrop.style.display = "none";
      }
    }, 220);
  }
}

function closeAllFilterMenus() {
  document.querySelectorAll(".filter-select-menu").forEach(m => {
    m.style.display = "none";
  });
  hideDropdownBackdrop();
  activeStatusOrderId = null;
}

function openAddMenuItemsModal() {
  if (typeof window.openAddMenuItemsModalInternal === "function") {
    return window.openAddMenuItemsModalInternal();
  }
}

window.openAddMenuItemsModal = openAddMenuItemsModal;
window.closeAllFilterMenus = closeAllFilterMenus;
window.showDropdownBackdrop = showDropdownBackdrop;
window.hideDropdownBackdrop = hideDropdownBackdrop;

function openDropdownMenu(btn, menu, customWidth) {
  if (!btn || !menu) return;
  const isShowing = menu.style.display === "block";
  closeAllFilterMenus();
  if (isShowing) return;

  showDropdownBackdrop();
  menu.style.display = "block";
  menu.style.position = "fixed";
  menu.style.zIndex = "1000000";

  const rect = btn.getBoundingClientRect();
  const targetWidth = customWidth || 220;
  const menuWidth = Math.min(targetWidth, window.innerWidth - 24);
  menu.style.width = `${menuWidth}px`;

  const menuHeight = menu.offsetHeight || 220;

  let top = rect.bottom + 6;
  if (top + menuHeight > window.innerHeight - 16) {
    top = Math.max(16, rect.top - menuHeight - 6);
  }

  let left = rect.left;
  if (left + menuWidth > window.innerWidth - 12) {
    left = Math.max(12, window.innerWidth - menuWidth - 12);
  }
  if (left < 12) left = 12;

  menu.style.top = `${top}px`;
  menu.style.left = `${left}px`;
  menu.style.right = "auto";
}

window.openDropdownMenu = openDropdownMenu;

function attachDropdownItem(item, onSelect) {
  let touchStartX = 0;
  let touchStartY = 0;
  let touchMoved = false;
  let touchHandled = false;

  item.addEventListener("touchstart", (e) => {
    touchMoved = false;
    if (e.touches && e.touches[0]) {
      touchStartX = e.touches[0].clientX;
      touchStartY = e.touches[0].clientY;
    }
  }, { passive: true });

  item.addEventListener("touchmove", (e) => {
    if (e.touches && e.touches[0]) {
      const dx = Math.abs(e.touches[0].clientX - touchStartX);
      const dy = Math.abs(e.touches[0].clientY - touchStartY);
      if (dx > 8 || dy > 8) {
        touchMoved = true;
      }
    }
  }, { passive: true });

  item.addEventListener("touchend", (e) => {
    if (touchMoved) return; // User was scrolling, do not trigger item select
    e.stopPropagation();
    if (e.cancelable) e.preventDefault();
    if (touchHandled) return;
    touchHandled = true;
    setTimeout(() => { touchHandled = false; }, 320);
    triggerHaptic();
    onSelect();
  });

  item.addEventListener("click", (e) => {
    e.stopPropagation();
    if (touchMoved) {
      touchMoved = false;
      return;
    }
    if (touchHandled) return;
    touchHandled = true;
    setTimeout(() => { touchHandled = false; }, 320);
    triggerHaptic();
    onSelect();
  });
}

window.attachDropdownItem = attachDropdownItem;

function openOrderCardStatusMenu(orderId, anchorBtn) {
  const menu = document.getElementById("orderCardStatusMenu");
  if (!menu || !anchorBtn) return;
  closeAllFilterMenus();
  showDropdownBackdrop();

  activeStatusOrderId = orderId;
  const order = AppState.data.orders.find(o => o.id === orderId);
  const currentStatus = order ? (order.status || "Booked") : "Booked";

  menu.querySelectorAll(".filter-menu-item, .os-menu-item").forEach(item => {
    const itemStatus = item.dataset.status || item.textContent.trim();
    item.classList.toggle("active", itemStatus.toLowerCase() === currentStatus.toLowerCase());
  });

  const rect = anchorBtn.getBoundingClientRect();
  const menuWidth = 175;
  let top = rect.bottom + 6;
  let left = rect.left;
  if (rect.right > window.innerWidth / 2) {
    left = rect.right - menuWidth;
  }
  if (left < 10) left = 10;
  if (left + menuWidth > window.innerWidth - 10) {
    left = window.innerWidth - menuWidth - 10;
  }
  if (top + 300 > window.innerHeight) {
    top = Math.max(10, rect.top - 300);
  }
  menu.style.position = "fixed";
  menu.style.zIndex = "1000000";
  menu.style.top = `${top}px`;
  menu.style.left = `${left}px`;
  menu.style.display = "block";
}

window.openOrderCardStatusMenu = openOrderCardStatusMenu;

function initOrderCardStatusDropdown() {
  const menu = document.getElementById("orderCardStatusMenu");
  if (!menu) return;

  menu.querySelectorAll(".filter-menu-item, .os-menu-item").forEach(item => {
    attachDropdownItem(item, () => {
      const newStatus = item.dataset.status || item.textContent.trim();
      if (activeStatusOrderId) {
        const order = AppState.data.orders.find(o => o.id === activeStatusOrderId);
        if (order) {
          order.status = newStatus;
          logOrderAction(order, "Status Updated", `Status changed to ${newStatus}`);
          saveData();
          renderOrdersTab();
          if (AppState.activeDetailRecord && AppState.activeDetailRecord.id === order.id) {
            AppState.activeDetailRecord.status = newStatus;
            const rdhStatusText = document.getElementById("rdhStatusPillText");
            if (rdhStatusText) {
              rdhStatusText.textContent = newStatus.toUpperCase();
            }
          }
          showNativeToast(`Status updated to ${newStatus}`);
        }
      }
      closeAllFilterMenus();
    });
  });
}

function selectPeriodFilter(period, label) {
  triggerHaptic();
  AppState.ordersPeriodFilter = period;

  const periodBtn = document.getElementById("ordersPeriodFilterBtn");
  const labelEl = document.getElementById("ordersPeriodLabel");
  if (labelEl) labelEl.textContent = period === "all" ? "All Orders" : label;
  periodBtn?.classList.toggle("active", period !== "all");

  document.querySelectorAll("#ordersPeriodMenu .filter-menu-item").forEach(btn => {
    btn.classList.toggle("active", btn.dataset.period === period);
  });

  renderOrdersTab();
  showNativeToast(`Filtered by ${label}`);
}

// =============================================================
// 2. INVENTORY TAB
// =============================================================

function renderInventoryTab() {
  const { inventory } = AppState.data;

  const lowAlerts = inventory.filter(i => Number(i.quantity) <= Number(i.minStock)).length;
  const totalVal = inventory.reduce((sum, i) => sum + ((Number(i.quantity) || 0) * (Number(i.unitPrice) || 0)), 0);

  const subCount = document.getElementById("inventorySubCount");
  if (subCount) subCount.textContent = `${inventory.length} items · ${lowAlerts} low in stock`;

  const elVal = document.getElementById("inventoryMasterVal");
  if (elVal) elVal.textContent = formatCurrency(totalVal);
  const elCount = document.getElementById("inventoryMasterCount");
  if (elCount) elCount.textContent = `${inventory.length}`;
  const elAlerts = document.getElementById("inventoryMasterAlerts");
  if (elAlerts) elAlerts.textContent = `${lowAlerts}`;

  const container = document.getElementById("inventoryList");
  if (!container) return;
  container.innerHTML = "";

  const query = AppState.searchQuery.toLowerCase();
  let list = inventory.filter(item => {
    return !query ||
      item.name.toLowerCase().includes(query) ||
      item.category.toLowerCase().includes(query);
  });

  if (AppState.invSort === "stock") {
    list.sort((a, b) => (Number(a.quantity) - Number(a.minStock)) - (Number(b.quantity) - Number(b.minStock)));
  } else if (AppState.invSort === "alpha") {
    list.sort((a, b) => a.name.localeCompare(b.name));
  } else if (AppState.invSort === "value") {
    list.sort((a, b) => (Number(b.quantity) * Number(b.unitPrice)) - (Number(a.quantity) * Number(a.unitPrice)));
  }

  if (list.length === 0) {
    container.innerHTML = `
      <div class="empty-state">
        <div class="empty-icon">🍚</div>
        <h3>No Inventory Items</h3>
        <p>Tap '+' to register stock.</p>
      </div>`;
    return;
  }

  list.forEach((item, idx) => {
    const row = document.createElement("div");
    row.className = "grouped-row-item";

    const isLow = Number(item.quantity) <= Number(item.minStock);
    const initial = getSingleInitial(item.name);
    const colorClass = getPastelColorClass(idx);
    row.onclick = () => openEntityViewModal("inventory", item.id, colorClass);

    row.innerHTML = `
      <div class="row-left">
        <div class="avatar-sq-pastel ${colorClass}">${initial}</div>
        <div class="row-info">
          <strong class="row-title">${item.name}</strong>
          <span class="row-sub">${item.category} · ${formatCurrency(item.unitPrice)}/${item.unit}</span>
        </div>
      </div>
      <div class="row-right">
        <strong class="row-amount ${isLow ? "negative" : "positive"}">${item.quantity} ${item.unit}</strong>
        <span class="row-status-badge ${isLow ? "red" : "green"}">${isLow ? "Low Stock" : "In Stock"}</span>
      </div>
    `;
    container.appendChild(row);
  });
}

// =============================================================
// 3. VENDORS TAB (Matches Image 5: Contacts style - NO Master Card)
// =============================================================

function renderVendorsTab() {
  const { vendors } = AppState.data;

  const openBalances = vendors.filter(v => Number(v.balanceDue) > 0).length;
  const subCount = document.getElementById("vendorsSubCount");
  if (subCount) {
    subCount.textContent = `${vendors.length} people · ${openBalances} with open balances`;
  }

  const container = document.getElementById("vendorsList");
  if (!container) return;
  container.innerHTML = "";

  const query = AppState.searchQuery.toLowerCase();
  let list = vendors.filter(v => {
    return !query ||
      v.name.toLowerCase().includes(query) ||
      (v.contactPerson && v.contactPerson.toLowerCase().includes(query)) ||
      v.phone.includes(query) ||
      (v.category && v.category.toLowerCase().includes(query));
  });

  if (AppState.vendorSort === "balance") {
    list.sort((a, b) => Number(b.balanceDue || 0) - Number(a.balanceDue || 0));
  } else if (AppState.vendorSort === "alpha") {
    list.sort((a, b) => a.name.localeCompare(b.name));
  } else if (AppState.vendorSort === "recent") {
    list.sort((a, b) => new Date(b.updatedAt || 0) - new Date(a.updatedAt || 0));
  }

  if (list.length === 0) {
    container.innerHTML = `
      <div class="empty-state">
        <div class="empty-icon">👥</div>
        <h3>No Vendors Found</h3>
        <p>Tap '+' on top right to add a supplier.</p>
      </div>`;
    return;
  }

  list.forEach((vendor, idx) => {
    const row = document.createElement("div");
    row.className = "grouped-row-item";

    const initial = getSingleInitial(vendor.name);
    const colorClass = getPastelColorClass(idx);
    const hasDue = Number(vendor.balanceDue) > 0;
    row.onclick = () => openEntityViewModal("vendor", vendor.id, colorClass);

    row.innerHTML = `
      <div class="row-left">
        <div class="avatar-sq-pastel ${colorClass}">${initial}</div>
        <div class="row-info">
          <strong class="row-title">${escapeHtml(vendor.name)}</strong>
          <span class="row-sub">${escapeHtml(vendor.category || "Supplier")} · 1 open debt</span>
        </div>
      </div>
      <div class="vendor-row-right">
        <div class="vendor-row-amount-col">
          <strong class="row-amount ${hasDue ? "negative" : ""}">${hasDue ? "-" + formatCurrency(vendor.balanceDue) : "₹0"}</strong>
          <span class="row-status-text">${hasDue ? "you owe" : "cleared"}</span>
        </div>
        <button type="button" class="vendor-row-share-btn" title="Filter &amp; Share Payment History PDF" aria-label="Share payment history PDF for ${escapeHtml(vendor.name)}">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round">
            <path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8"/>
            <polyline points="16 6 12 2 8 6"/>
            <line x1="12" y1="2" x2="12" y2="15"/>
          </svg>
        </button>
      </div>
    `;
    const shareRowBtn = row.querySelector(".vendor-row-share-btn");
    if (shareRowBtn) {
      shareRowBtn.onclick = (e) => {
        e.stopPropagation();
        triggerHaptic();
        openVendorSharePdfModal(vendor.id);
      };
    }
    container.appendChild(row);
  });
}

// =============================================================
// 4. CUSTOMERS TAB (Matches Image 5: Contacts style - NO Master Card)
// =============================================================

function renderCustomersTab() {
  const { customers } = AppState.data;

  const openBalances = customers.filter(c => Number(c.balance || c.totalSpent || 0) > 0).length;
  const subCount = document.getElementById("customersSubCount");
  if (subCount) {
    subCount.textContent = `${customers.length} people · ${openBalances} with open balances`;
  }

  const container = document.getElementById("customersList");
  if (!container) return;
  container.innerHTML = "";

  const query = AppState.searchQuery.toLowerCase();
  let list = customers.filter(c => {
    return !query ||
      c.name.toLowerCase().includes(query) ||
      c.phone.includes(query) ||
      (c.address && c.address.toLowerCase().includes(query));
  });

  if (AppState.customerSort === "balance") {
    list.sort((a, b) => Number(b.balance || 0) - Number(a.balance || 0));
  } else if (AppState.customerSort === "alpha") {
    list.sort((a, b) => a.name.localeCompare(b.name));
  } else if (AppState.customerSort === "recent") {
    list.sort((a, b) => new Date(b.updatedAt || 0) - new Date(a.updatedAt || 0));
  }

  if (list.length === 0) {
    container.innerHTML = `
      <div class="empty-state">
        <div class="empty-icon">👥</div>
        <h3>No Customers Found</h3>
        <p>Tap '+' on top right to register a client.</p>
      </div>`;
    return;
  }

  list.forEach((customer, idx) => {
    const row = document.createElement("div");
    row.className = "grouped-row-item";

    const initial = getSingleInitial(customer.name);
    const colorClass = getPastelColorClass(idx);
    const bal = Number(customer.balance) || 0;
    row.onclick = () => openEntityViewModal("customer", customer.id, colorClass);

    row.innerHTML = `
      <div class="row-left">
        <div class="avatar-sq-pastel ${colorClass}">${initial}</div>
        <div class="row-info">
          <strong class="row-title">${customer.name}</strong>
          <span class="row-sub">${customer.category || "Client · 1 open debt"}</span>
        </div>
      </div>
      <div class="row-right">
        <strong class="row-amount ${bal > 0 ? "positive" : ""}">${bal > 0 ? "↙ +" + formatCurrency(bal) : "₹0"}</strong>
        <span class="row-status-text">${bal > 0 ? "owes you" : "cleared"}</span>
      </div>
    `;
    container.appendChild(row);
  });
}

// =============================================================
// 5. MENU TAB & CUSTOM MENU BUILDER (Matches Customers Tab)
// =============================================================

const CUSTOM_MENU_SECTIONS = [
  { key: "welcomeDrink", title: "Welcome Drink", primaryCategory: "Welcome Drink", categories: ["Welcome Drink", "Beverages"] },
  { key: "starters", title: "Starters", primaryCategory: "Starters", categories: ["Starters"] },
  { key: "mainCourse", title: "Main Course", primaryCategory: "Main Course", categories: ["Main Course", "Rice & Breads"] },
  { key: "desserts", title: "Desserts", primaryCategory: "Desserts", categories: ["Desserts", "Deserts"] }
];

let customMenuDraftSections = {
  welcomeDrink: [],
  starters: [],
  mainCourse: [],
  desserts: []
};
let customMenuOpenSearch = {};
let customMenuSectionQuery = {};

function getCateringDishes() {
  if (!AppState.data.cateringDishes || !Array.isArray(AppState.data.cateringDishes)) {
    AppState.data.cateringDishes = JSON.parse(JSON.stringify(DEFAULT_DATA.cateringDishes || []));
    saveData();
  }
  return AppState.data.cateringDishes;
}

function getCustomMenusList() {
  if (!Array.isArray(AppState.data.customMenus)) {
    AppState.data.customMenus = [];
  }
  return AppState.data.customMenus;
}

function countMenuDishes(menu) {
  const sections = menu?.sections || {};
  return CUSTOM_MENU_SECTIONS.reduce((sum, sec) => {
    const arr = Array.isArray(sections[sec.key]) ? sections[sec.key] : [];
    return sum + arr.length;
  }, 0);
}

function getSectionDishesFromSettings(sectionKey) {
  const dishes = getCateringDishes();
  const secMeta = CUSTOM_MENU_SECTIONS.find(s => s.key === sectionKey);
  if (!secMeta) return [];

  return dishes.filter(d => {
    const cat = String(d.category || "").trim().toLowerCase();
    return secMeta.categories.some(c => c.toLowerCase() === cat);
  });
}

function renderMenuTab() {
  const menus = getCustomMenusList();
  const vegCount = menus.filter(m => m.foodType === "Veg").length;
  const subCount = document.getElementById("menuSubCount");
  if (subCount) {
    subCount.textContent = `${menus.length} custom ${menus.length === 1 ? "menu" : "menus"} · ${vegCount} Pure Veg`;
  }

  const container = document.getElementById("menusList");
  if (!container) return;
  container.innerHTML = "";

  const query = (AppState.searchQuery || "").toLowerCase();
  let list = menus.filter(m => {
    if (!query) return true;
    const allDishesText = CUSTOM_MENU_SECTIONS
      .flatMap(sec => (m.sections && Array.isArray(m.sections[sec.key]) ? m.sections[sec.key] : []))
      .join(" ")
      .toLowerCase();
    return (
      (m.name && m.name.toLowerCase().includes(query)) ||
      (m.foodType && m.foodType.toLowerCase().includes(query)) ||
      (m.eventType && m.eventType.toLowerCase().includes(query)) ||
      allDishesText.includes(query)
    );
  });

  if (AppState.menuSort === "alpha") {
    list.sort((a, b) => (a.name || "").localeCompare(b.name || ""));
  } else if (AppState.menuSort === "dishes") {
    list.sort((a, b) => countMenuDishes(b) - countMenuDishes(a));
  } else {
    list.sort((a, b) => new Date(b.updatedAt || 0) - new Date(a.updatedAt || 0));
  }

  if (list.length === 0) {
    container.innerHTML = `
      <div class="empty-state">
        <div class="empty-icon">📋</div>
        <h3>No Custom Menus Found</h3>
        <p>Tap '+' on top right to create a custom menu.</p>
      </div>`;
    return;
  }

  list.forEach((menu, idx) => {
    const row = document.createElement("div");
    row.className = "grouped-row-item";
    row.onclick = () => openCustomMenuViewModal(menu.id);

    const initial = getSingleInitial(menu.name || "M");
    const colorClass = getPastelColorClass(idx);
    const totalDishes = countMenuDishes(menu);
    const activeSections = CUSTOM_MENU_SECTIONS.filter(
      sec => Array.isArray(menu.sections?.[sec.key]) && menu.sections[sec.key].length > 0
    ).length;

    row.innerHTML = `
      <div class="row-left">
        <div class="avatar-sq-pastel ${colorClass}">${escapeHtml(initial)}</div>
        <div class="row-info">
          <strong class="row-title">${escapeHtml(menu.name)}</strong>
          <span class="row-sub">${escapeHtml(menu.foodType || "Veg")} · ${escapeHtml(menu.eventType || "Event")}</span>
        </div>
      </div>
      <div class="row-right">
        <strong class="row-amount positive">${totalDishes} ${totalDishes === 1 ? "dish" : "dishes"}</strong>
        <span class="row-status-text">${activeSections} of 4 sections</span>
      </div>
    `;
    container.appendChild(row);
  });
}

function setCustomMenuFoodType(foodType) {
  const val = foodType || "Veg";
  const hiddenInput = document.getElementById("customMenuFoodType");
  if (hiddenInput) hiddenInput.value = val;
  document.querySelectorAll("#customMenuFoodTypeGroup .food-type-seg-btn").forEach(btn => {
    btn.classList.toggle("active", btn.dataset.food === val);
  });
}

let activeCustomMenuDropdownSec = null;

function renderCategoryDropdownItems() {
  const listEl = document.getElementById("customMenuCategoryItemsList");
  const searchInput = document.getElementById("customMenuCategorySearchInput");
  if (!listEl || !activeCustomMenuDropdownSec) return;

  const sec = activeCustomMenuDropdownSec;
  const query = (searchInput?.value || "").trim();
  const qLower = query.toLowerCase();
  const selectedArr = Array.isArray(customMenuDraftSections[sec.key]) ? customMenuDraftSections[sec.key] : [];
  const settingsDishes = getSectionDishesFromSettings(sec.key).filter(d => {
    return !qLower || String(d.name || "").toLowerCase().includes(qLower);
  });

  listEl.innerHTML = "";

  if (settingsDishes.length === 0 && !query) {
    listEl.innerHTML = `<div style="padding:12px 10px; font-size:12.5px; color:var(--muted); text-align:center;">No dishes in Settings → ${escapeHtml(sec.title)} yet. Type above to add one.</div>`;
  }

  settingsDishes.forEach(dish => {
    const isSelected = selectedArr.includes(dish.name);
    const row = document.createElement("div");
    row.className = `filter-menu-item cms-dropdown-item ${isSelected ? "active" : ""}`;
    row.innerHTML = `
      <div class="cms-dd-item-left">
        <span class="cms-dd-item-name">${escapeHtml(dish.name)}</span>
        <span class="cms-dd-item-meta">${escapeHtml(dish.category || sec.primaryCategory)} · ${escapeHtml(dish.unit || "pax")}</span>
      </div>
      <span class="cms-dd-item-status">${isSelected ? "✓ Added" : "+ Add"}</span>
    `;
    attachDropdownItem(row, () => {
      const cur = customMenuDraftSections[sec.key] || [];
      if (cur.includes(dish.name)) {
        customMenuDraftSections[sec.key] = cur.filter(n => n !== dish.name);
      } else {
        customMenuDraftSections[sec.key] = [...cur, dish.name];
      }
      renderCategoryDropdownItems();
      renderCustomMenuSections();
    });
    listEl.appendChild(row);
  });

  if (query) {
    const exactExists = getSectionDishesFromSettings(sec.key).some(
      d => String(d.name || "").trim().toLowerCase() === qLower
    );
    if (!exactExists) {
      const addNewRow = document.createElement("div");
      addNewRow.className = "filter-menu-item cms-dropdown-item cms-dd-add-new";
      addNewRow.innerHTML = `
        <div class="cms-dd-item-left">
          <span class="cms-dd-item-name">+ Add "${escapeHtml(query)}"</span>
          <span class="cms-dd-item-meta">Save to Settings (${escapeHtml(sec.primaryCategory)}) &amp; Menu</span>
        </div>
      `;
      attachDropdownItem(addNewRow, () => {
        const catalog = getCateringDishes();
        catalog.push({
          id: "dish_" + Date.now(),
          name: query,
          category: sec.primaryCategory,
          unit: "pax"
        });
        saveData();
        if (typeof renderMasterDishesList === "function") renderMasterDishesList();
        const cur = customMenuDraftSections[sec.key] || [];
        if (!cur.includes(query)) {
          customMenuDraftSections[sec.key] = [...cur, query];
        }
        if (searchInput) searchInput.value = "";
        renderCategoryDropdownItems();
        renderCustomMenuSections();
        showNativeToast(`Added "${query}" to ${sec.title}`);
      });
      listEl.appendChild(addNewRow);
    }
  }
}

function openCategoryDishesDropdown(sec, anchorBtn) {
  const menu = document.getElementById("customMenuCategoryPickerMenu");
  const searchInput = document.getElementById("customMenuCategorySearchInput");
  if (!menu || !anchorBtn || !sec) return;

  const isAlreadyOpenForSame =
    menu.style.display === "block" &&
    activeCustomMenuDropdownSec &&
    activeCustomMenuDropdownSec.key === sec.key;

  if (isAlreadyOpenForSame) {
    closeAllFilterMenus();
    activeCustomMenuDropdownSec = null;
    return;
  }

  activeCustomMenuDropdownSec = sec;
  if (searchInput) {
    searchInput.value = "";
    searchInput.placeholder = `Search ${sec.title} dishes...`;
  }
  renderCategoryDropdownItems();
  openDropdownMenu(anchorBtn, menu, 270);

  // Align dropdown right edge to + button when space permits
  const rect = anchorBtn.getBoundingClientRect();
  const menuW = menu.offsetWidth || 270;
  let alignedLeft = rect.right - menuW;
  if (alignedLeft < 12) alignedLeft = 12;
  menu.style.left = `${alignedLeft}px`;

  if (searchInput) {
    setTimeout(() => searchInput.focus(), 40);
  }
}

function renderCustomMenuSections() {
  const container = document.getElementById("customMenuSectionsContainer");
  if (!container) return;

  container.innerHTML = "";

  CUSTOM_MENU_SECTIONS.forEach(sec => {
    const selectedArr = Array.isArray(customMenuDraftSections[sec.key]) ? customMenuDraftSections[sec.key] : [];

    const card = document.createElement("div");
    card.className = "custom-menu-section-card";
    card.innerHTML = `
      <div class="cms-card-head">
        <strong>${escapeHtml(sec.title)}</strong>
        <div class="cms-head-right">
          <span class="cms-count-badge">${selectedArr.length} added</span>
          <button type="button" class="cms-add-btn" title="Select ${escapeHtml(sec.title)} items from Settings Catering Dishes" aria-label="Select ${escapeHtml(sec.title)} items">+</button>
        </div>
      </div>
      <div class="cms-dishes-wrap"></div>
    `;

    const addBtn = card.querySelector(".cms-add-btn");
    addBtn?.addEventListener("click", (e) => {
      e.stopPropagation();
      triggerHaptic();
      openCategoryDishesDropdown(sec, addBtn);
    });

    const wrap = card.querySelector(".cms-dishes-wrap");
    if (wrap) {
      populateSectionDishChips(wrap, sec, selectedArr.map(name => ({ name })));
    }

    container.appendChild(card);
  });
}

function populateSectionDishChips(wrap, sec, dishesToShow) {
  wrap.innerHTML = "";

  if (!dishesToShow || dishesToShow.length === 0) {
    wrap.innerHTML = `<p class="cms-empty-note">No dishes added yet. Tap + to add from Settings Dishes.</p>`;
    return;
  }

  dishesToShow.forEach(dish => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "cm-dish-chip selected";
    btn.title = `Remove ${dish.name}`;
    btn.innerHTML = `<span class="cm-dish-check">✓</span><span>${escapeHtml(dish.name)}</span><span class="cm-dish-remove" aria-hidden="true">✕</span>`;
    btn.addEventListener("click", () => {
      triggerHaptic();
      const current = customMenuDraftSections[sec.key] || [];
      customMenuDraftSections[sec.key] = current.filter(name => name !== dish.name);
      renderCustomMenuSections();
      if (activeCustomMenuDropdownSec && activeCustomMenuDropdownSec.key === sec.key) {
        renderCategoryDropdownItems();
      }
    });
    wrap.appendChild(btn);
  });
}

function shareCustomMenuPdf(menuObj) {
  const menu = menuObj || {
    name: (document.getElementById("customMenuName")?.value || "").trim() || "Custom Catering Menu",
    foodType: document.getElementById("customMenuFoodType")?.value || "Veg",
    eventType: document.getElementById("customMenuEventType")?.value || "Wedding",
    sections: {
      welcomeDrink: [...(customMenuDraftSections.welcomeDrink || [])],
      starters: [...(customMenuDraftSections.starters || [])],
      mainCourse: [...(customMenuDraftSections.mainCourse || [])],
      desserts: [...(customMenuDraftSections.desserts || [])]
    }
  };

  const totalDishes = countMenuDishes(menu);
  if (totalDishes === 0) {
    showNativeToast("Select at least one dish to generate & share PDF.");
    return;
  }

  promptShareConfirmation(
    "Share Menu PDF",
    `Generate BRC Catering Menu PDF for "${menu.name}" (${totalDishes} dishes) and share?`,
    () => {
      const payload = {
        docType: "custom_menu",
        title: menu.name,
        menuName: menu.name,
        foodType: menu.foodType || "Veg",
        eventType: menu.eventType || "Wedding",
        totalDishes,
        sections: CUSTOM_MENU_SECTIONS.map(sec => ({
          title: sec.title,
          dishes: Array.isArray(menu.sections?.[sec.key]) ? menu.sections[sec.key] : []
        }))
      };

      const safeFile = String(menu.name || "Custom_Menu").replace(/[^a-zA-Z0-9_-]/g, "_") || "Custom_Menu";
      if (window.AndroidNative && window.AndroidNative.shareDocumentPdf) {
        window.AndroidNative.shareDocumentPdf(`Menu_${safeFile}`, JSON.stringify(payload));
      } else {
        shareText(menu.name, `${menu.name} (${menu.foodType} · ${menu.eventType}) - ${totalDishes} dishes`);
      }
      showNativeToast(`Menu PDF generated & shared (${totalDishes} dishes)!`);
    }
  );
}

function openCustomMenuViewModal(menuId) {
  triggerHaptic();
  const menu = getCustomMenusList().find(m => String(m.id) === String(menuId));
  if (!menu) return;

  const totalDishes = countMenuDishes(menu);
  const foodType = menu.foodType || "Veg";

  const navTitle = document.getElementById("cmvNavTitle");
  if (navTitle) navTitle.textContent = menu.name || "Custom Menu";
  const navSub = document.getElementById("cmvNavSubtitle");
  if (navSub) navSub.textContent = `${foodType} · ${menu.eventType || "Event"}`;

  const docTitle = document.getElementById("cmvMenuTitle");
  if (docTitle) docTitle.textContent = menu.name || "Custom Menu";
  const docMeta = document.getElementById("cmvMenuMeta");
  if (docMeta) docMeta.textContent = `${menu.eventType || "Event"} · ${totalDishes} ${totalDishes === 1 ? "Dish" : "Dishes"} Selected`;

  const badgeEl = document.getElementById("cmvFoodBadge");
  if (badgeEl) {
    const ftLower = foodType.toLowerCase();
    badgeEl.className = "cmv-food-badge " + (ftLower.includes("&") ? "mixed" : ftLower.includes("non") ? "nonveg" : "veg");
    badgeEl.textContent = foodType.toUpperCase();
  }

  const totalEl = document.getElementById("cmvTotalDishesCount");
  if (totalEl) totalEl.textContent = String(totalDishes);

  const tbody = document.getElementById("cmvTableBody");
  if (tbody) {
    let rowsHtml = "";
    let serial = 1;
    CUSTOM_MENU_SECTIONS.forEach(sec => {
      const items = Array.isArray(menu.sections?.[sec.key]) ? menu.sections[sec.key] : [];
      if (items.length === 0) return;
      rowsHtml += `
        <tr style="background:var(--surface2);">
          <td colspan="3" style="padding:8px 6px; font-size:11.5px; font-weight:800; text-transform:uppercase; letter-spacing:0.5px; color:var(--primary-dark);">${escapeHtml(sec.title)} (${items.length})</td>
        </tr>
      `;
      items.forEach(dishName => {
        rowsHtml += `
          <tr style="border-bottom:1px solid var(--line);">
            <td style="padding:10px 6px; color:var(--muted); font-size:12px; font-weight:600;">${serial++}</td>
            <td style="padding:10px 6px; font-weight:700; color:var(--text);">${escapeHtml(dishName)}</td>
            <td style="padding:10px 6px; text-align:right; color:var(--muted); font-size:12px;">${escapeHtml(sec.title)}</td>
          </tr>
        `;
      });
    });

    if (!rowsHtml) {
      rowsHtml = `
        <tr>
          <td colspan="3" style="padding:18px 6px; text-align:center; color:var(--muted); font-size:13px;">No dishes selected yet. Tap Edit to add dishes.</td>
        </tr>
      `;
    }
    tbody.innerHTML = rowsHtml;
  }

  const cancelBtn = document.getElementById("cmvCancelBtn");
  if (cancelBtn) {
    cancelBtn.onclick = () => closeModal("customMenuViewModal");
  }

  const editBtn = document.getElementById("cmvEditBtn");
  if (editBtn) {
    editBtn.onclick = () => {
      closeModal("customMenuViewModal");
      openCustomMenuModal(menu.id);
    };
  }

  const deleteBtn = document.getElementById("cmvDeleteBtn");
  if (deleteBtn) {
    deleteBtn.onclick = () => {
      triggerHaptic();
      openConfirmDeleteModal({
        title: "Delete Menu?",
        message: `Are you sure you want to delete "${menu.name}"? This cannot be undone.`,
        confirmLabel: "Delete",
        onConfirm: () => {
          AppState.data.customMenus = getCustomMenusList().filter(m => String(m.id) !== String(menu.id));
          saveData();
          closeModal("customMenuViewModal");
          renderMenuTab();
          window.updateGlobalScrollHint?.();
          showNativeToast(`Deleted menu "${menu.name}"`);
        }
      });
    };
  }

  const shareBtn = document.getElementById("cmvShareBtn");
  if (shareBtn) {
    shareBtn.onclick = () => {
      triggerHaptic();
      shareCustomMenuPdf(menu);
    };
  }

  openModal("customMenuViewModal");
}
window.openCustomMenuViewModal = openCustomMenuViewModal;

function openCustomMenuModal(menuId = null) {
  document.getElementById("customMenuForm")?.reset();
  const titleEl = document.getElementById("customMenuModalTitle");
  customMenuOpenSearch = {};
  customMenuSectionQuery = {};

  if (menuId) {
    const menu = getCustomMenusList().find(m => String(m.id) === String(menuId));
    if (!menu) return;
    if (titleEl) titleEl.textContent = "Edit Custom Menu";
    document.getElementById("customMenuId").value = menu.id;
    document.getElementById("customMenuName").value = menu.name || "";
    setCustomDropdown("customMenuEventType", menu.eventType || "Wedding");
    setCustomMenuFoodType(menu.foodType || "Veg");
    customMenuDraftSections = {
      welcomeDrink: [...(menu.sections?.welcomeDrink || [])],
      starters: [...(menu.sections?.starters || [])],
      mainCourse: [...(menu.sections?.mainCourse || [])],
      desserts: [...(menu.sections?.desserts || [])]
    };
    configureModalDeleteButton("deleteCustomMenuBtn", {
      listKey: "customMenus",
      id: menu.id,
      modalId: "customMenuModal",
      confirmTitle: "Delete Menu?",
      confirmMessage: `Are you sure you want to delete "${menu.name}"? This cannot be undone.`,
      toastText: `Deleted menu "${menu.name}"`
    });
  } else {
    configureModalDeleteButton("deleteCustomMenuBtn", null);
    if (titleEl) titleEl.textContent = "Create Custom Menu";
    document.getElementById("customMenuId").value = "";
    setCustomDropdown("customMenuEventType", "Wedding");
    setCustomMenuFoodType("Veg");
    customMenuDraftSections = {
      welcomeDrink: [],
      starters: [],
      mainCourse: [],
      desserts: []
    };
  }

  renderCustomMenuSections();
  openModal("customMenuModal");
}
window.openCustomMenuModal = openCustomMenuModal;

// =============================================================
// RECORD DETAILS MODAL & IN-PLACE TABS
// =============================================================

function logOrderAction(order, title, description) {
  if (!order) return;
  if (!Array.isArray(order.history)) {
    order.history = [];
  }
  const now = new Date();
  const timeStr = now.toLocaleDateString('en-GB', { day: 'numeric', month: 'short' }) + ', ' +
                  now.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit', hour12: true });
  order.history.unshift({
    id: `act_${Date.now()}_${Math.random().toString(36).substr(2, 4)}`,
    title: title,
    description: description,
    time: timeStr,
    timestamp: now.toISOString()
  });
}
window.logOrderAction = logOrderAction;

function getOrderVessels(order) {
  if (!order.vessels || !Array.isArray(order.vessels)) {
    order.vessels = [];
  }
  return order.vessels;
}

function openRecordDetailModal(record) {
  triggerHaptic();
  record.status = (record.status === "New / Booked" ? "Booked" : (record.status || "Booked"));
  AppState.activeDetailRecord = record;

  const initial = getSingleInitial(record.customerName);
  const balance = Number(record.balanceDue || 0);
  const total = Number(record.totalAmount || 0);
  const advance = Number(record.advancePaid || 0);

  const avatarEl = document.getElementById("rdhAvatar");
  if (avatarEl) avatarEl.textContent = initial;

  const nameEl = document.getElementById("rdhName");
  if (nameEl) nameEl.textContent = record.customerName;

  const catEl = document.getElementById("rdhCategory");
  if (catEl) {
    catEl.textContent = `${record.eventType || "Wedding"} Catering (#${record.orderNumber || "TH20012026-1"})`;
  }

  const pillText = document.getElementById("rdhStatusPillText");
  if (pillText) {
    pillText.textContent = record.status.toUpperCase();
  }

  const amountEl = document.getElementById("rdhAmount");
  if (amountEl) {
    amountEl.textContent = formatCurrencyExact(balance > 0 ? balance : total);
  }

  const subInfoEl = document.getElementById("rdhSubInfo");
  if (subInfoEl) {
    subInfoEl.textContent = `Total Bill: ${formatCurrencyExact(total)} · Advance Paid: ${formatCurrencyExact(advance)}`;
  }

  // Info Card Rows
  const dateVal = document.getElementById("odiDateVal");
  if (dateVal) dateVal.textContent = formatDateDisplay(record.eventDate);

  const sessionVal = document.getElementById("odiSessionVal");
  if (sessionVal) {
    sessionVal.textContent = `${record.eventMeal || "Lunch"} (${record.deliveryTime || "12:30 PM"})`;
  }

  const guestsVal = document.getElementById("odiGuestsVal");
  if (guestsVal) guestsVal.textContent = `${record.guestCount || 0} Pax`;

  const venueVal = document.getElementById("odiVenueVal");
  if (venueVal) venueVal.textContent = record.venue || "To be confirmed";

  const phoneVal = document.getElementById("odiPhoneVal");
  if (phoneVal) phoneVal.textContent = record.customerPhone || "Not specified";

  const notesVal = document.getElementById("odiNotesVal");
  if (notesVal) notesVal.textContent = record.notes || "No special notes added";

  // Reset tab to overview (all 4 tabs start white / unselected)
  setDetailActiveTab("overview");

  openModal("recordDetailsModal");
}

function setDetailActiveTab(tabName) {
  const currentTab = AppState.detailActiveTab;
  const newTab = (currentTab === tabName && tabName !== "overview") ? "overview" : tabName;
  AppState.detailActiveTab = newTab;

  const tabs = [
    { name: "work-order", btn: document.getElementById("qacWorkOrder"), view: document.getElementById("rdTabWorkOrder") },
    { name: "setups", btn: document.getElementById("qacSetups"), view: document.getElementById("rdTabSetups") },
    { name: "transport", btn: document.getElementById("qacTransport"), view: document.getElementById("rdTabTransport") },
    { name: "billing", btn: document.getElementById("qacBilling"), view: document.getElementById("rdTabBilling") }
  ];

  tabs.forEach(t => {
    if (t.btn) {
      if (t.name === newTab) {
        t.btn.classList.add("active");
      } else {
        t.btn.classList.remove("active");
      }
    }
    if (t.view) {
      t.view.style.display = t.name === newTab ? "block" : "none";
    }
  });

  const overviewView = document.getElementById("rdTabOverview");
  if (overviewView) {
    overviewView.style.display = newTab === "overview" ? "block" : "none";
  }

  const secBtn = document.getElementById("rdBottomSecondaryBtn");
  const priBtn = document.getElementById("rdBottomPrimaryBtn");
  const order = AppState.activeDetailRecord;

  if (newTab === "work-order") {
    renderDetailWorkOrderView(order);
    if (secBtn) {
      secBtn.textContent = "+ Add More Items";
      secBtn.onclick = () => {
        triggerHaptic();
        openAddMenuItemsModal();
      };
    }
    if (priBtn) {
      priBtn.innerHTML = `
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" style="margin-right:6px;">
          <path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8"/>
          <polyline points="16 6 12 2 8 6"/>
          <line x1="12" y1="2" x2="12" y2="15"/>
        </svg>
        <span>Share</span>
      `;
      priBtn.onclick = () => {
        triggerHaptic();
        shareWorkOrder(order);
      };
    }
  } else if (newTab === "setups") {
    renderDetailSetupsView(order);
    if (secBtn) {
      secBtn.textContent = "Done";
      secBtn.onclick = () => {
        triggerHaptic();
        showNativeToast("Setups & equipment verified!");
        setDetailActiveTab("overview");
      };
    }
    if (priBtn) {
      priBtn.textContent = "Share List";
      priBtn.onclick = () => {
        triggerHaptic();
        shareVesselsList(order);
      };
    }
  } else if (newTab === "transport") {
    renderDetailTransportView(order);
    if (secBtn) {
      secBtn.textContent = "Save Details";
      secBtn.onclick = () => {
        triggerHaptic();
        saveDetailTransportView(order);
      };
    }
    if (priBtn) {
      priBtn.textContent = "Book Transport";
      priBtn.onclick = () => {
        triggerHaptic();
        const dropLoc = document.getElementById("tpDropLocation")?.value.trim() || order.venue || "";
        if (order) {
          logOrderAction(order, "Logistics Booked", `Opened transport chooser for venue: ${dropLoc || "Banquet Hall"}`);
          saveData();
        }
        if (window.AndroidNative && window.AndroidNative.openTransportChooser) {
          window.AndroidNative.openTransportChooser(dropLoc);
        } else {
          openModal("transportAppsModal");
        }
      };
    }
  } else if (newTab === "billing") {
    renderDetailBillingView(order);
    if (secBtn) {
      secBtn.textContent = "+ Add Payment";
      secBtn.onclick = () => {
        triggerHaptic();
        handleAddOrderPayment(order);
      };
    }
    if (priBtn) {
      priBtn.textContent = "Share Invoice";
      priBtn.onclick = () => {
        triggerHaptic();
        shareInvoice(order);
      };
    }
  } else {
    // Overview
    if (secBtn) {
      secBtn.textContent = "+ Add Items";
      secBtn.onclick = () => {
        triggerHaptic();
        openAddMenuItemsModal();
      };
    }
    if (priBtn) {
      priBtn.innerHTML = `
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" style="margin-right:6px;">
          <path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8"/>
          <polyline points="16 6 12 2 8 6"/>
          <line x1="12" y1="2" x2="12" y2="15"/>
        </svg>
        <span>Share</span>
      `;
      priBtn.onclick = () => {
        triggerHaptic();
        shareWorkOrder(order);
      };
    }
  }
}

function renderDetailWorkOrderView(order) {
  const container = document.getElementById("rdWorkOrderContent");
  if (!container || !order) return;

  // Filter ONLY dishes; strictly exclude Kitchen Raw Materials
  let items = (order.items || []).filter(i => {
    const cat = (i.category || "").toLowerCase();
    const type = (i.type || "").toLowerCase();
    return type !== "raw" && !cat.includes("raw material") && cat !== "kitchen raw materials";
  });

  if (items.length === 0) {
    items = [
      { name: "Crispy Corn", quantity: "120 pax", category: "Starters", type: "dish", prepared: false },
      { name: "Dal Makhani", quantity: "250 pax", category: "Main Course", type: "dish", prepared: false },
      { name: "Mixed Vegetable Curry", quantity: "250 pax", category: "Main Course", type: "dish", prepared: false }
    ];
    order.items = items;
  }

  const grouped = {};
  items.forEach((item, idx) => {
    const cat = item.category || "Main Course";
    if (!grouped[cat]) grouped[cat] = [];
    grouped[cat].push({ ...item, originalIndex: idx });
  });

  let html = `
    <div style="background:var(--surface); border:1px solid var(--line); border-radius:8px; padding:18px;">
      <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:14px; padding-bottom:10px; border-bottom:1px solid var(--line);">
        <div>
          <h3 style="font-size:16px; font-weight:800; margin:0 0 2px;">Catering Work Order</h3>
          <p style="font-size:12px; color:var(--muted); margin:0;">${escapeHtml(order.customerName)} · ${escapeHtml(order.eventMeal || "Lunch")} (${order.guestCount || 0} Pax)</p>
        </div>
        <span style="font-size:12px; font-weight:700; color:#10b981; background:rgba(16,185,129,0.1); padding:4px 10px; border-radius:6px;">
          ${items.length} Items
        </span>
      </div>
  `;

  Object.keys(grouped).forEach(cat => {
    html += `
      <div style="margin-bottom:16px;">
        <div style="font-size:12px; font-weight:800; color:var(--primary); text-transform:uppercase; letter-spacing:0.5px; margin-bottom:8px;">
          ${escapeHtml(cat)}
        </div>
        <div style="display:flex; flex-direction:column; gap:8px;">
    `;
    grouped[cat].forEach(item => {
      const isPrepared = !!item.prepared;
      html += `
        <div style="display:flex; align-items:center; justify-content:space-between; padding:10px 14px; background:var(--surface2); border:1px solid var(--line); border-radius:8px; cursor:pointer;" onclick="toggleItemPrepared(${item.originalIndex})">
          <div style="display:flex; align-items:center; gap:12px;">
            <button type="button" class="vessel-round-checkbox ${isPrepared ? 'checked' : ''}">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round">
                <polyline points="20 6 9 17 4 12"></polyline>
              </svg>
            </button>
            <div style="font-size:14px; font-weight:700; ${isPrepared ? 'text-decoration:line-through; color:var(--muted);' : 'color:var(--text);'}">
              ${escapeHtml(item.name)}
            </div>
          </div>
          <span style="font-size:12.5px; font-weight:700; color:var(--muted); background:var(--surface); padding:4px 10px; border-radius:8px; border:1px solid var(--line);">
            ${escapeHtml(item.quantity || "1")}
          </span>
        </div>
      `;
    });
    html += `</div></div>`;
  });

  html += `</div>`;
  container.innerHTML = html;
}

window.toggleItemPrepared = function(index) {
  triggerHaptic();
  const order = AppState.activeDetailRecord;
  if (order && order.items && order.items[index]) {
    order.items[index].prepared = !order.items[index].prepared;
    logOrderAction(order, "Dish Status Updated", `${order.items[index].name} marked ${order.items[index].prepared ? 'prepared' : 'pending'}`);
    saveData();
    renderDetailWorkOrderView(order);
  }
};

let selectedVesselItem = null;

function renderVesselSelectDropdown() {
  const menu = document.getElementById("newVesselSelectMenu");
  const label = document.getElementById("newVesselSelectLabel");
  if (!menu) return;

  const masterList = (AppState.data && AppState.data.masterVessels && AppState.data.masterVessels.length > 0)
    ? AppState.data.masterVessels
    : [
        { name: "50L Biryani Degchi", category: "Degchi & Pots" },
        { name: "30L Curry Degchi", category: "Degchi & Pots" },
        { name: "Roll-top Chafing Dishes", category: "Chafing & Warmers" },
        { name: "Stainless Steel Serving Spoons", category: "Serving Utensils" },
        { name: "Water Jugs & Dispensers", category: "Serving Utensils" },
        { name: "Commercial Gas Bhatti & Burner", category: "Gas & Burners" }
      ];

  menu.innerHTML = "";
  masterList.forEach(item => {
    const itemEl = document.createElement("div");
    itemEl.className = "filter-menu-item";
    itemEl.textContent = `${item.name} (${item.category || 'Equipment'})`;
    attachDropdownItem(itemEl, () => {
      selectedVesselItem = item;
      if (label) {
        label.textContent = item.name;
        label.style.color = "var(--text)";
      }
      closeAllFilterMenus();
    });
    menu.appendChild(itemEl);
  });
}

function renderDetailSetupsView(order) {
  const container = document.getElementById("orderVesselsList");
  if (!container || !order) return;

  // Reset dropdown selection state on view render
  selectedVesselItem = null;
  const label = document.getElementById("newVesselSelectLabel");
  if (label) {
    label.textContent = "Select Equipment...";
    label.style.color = "var(--muted)";
  }
  const qtyInput = document.getElementById("newVesselQtyInput");
  if (qtyInput) qtyInput.value = "";

  const vessels = getOrderVessels(order);
  const progressBadge = document.getElementById("vesselsProgressBadge");
  if (progressBadge) {
    progressBadge.textContent = `${vessels.length} Items`;
  }

  renderVesselSelectDropdown();

  container.innerHTML = "";
  if (vessels.length === 0) {
    container.innerHTML = `
      <div style="text-align:center; padding:32px 16px; background:var(--surface2); border:1px dashed var(--line-strong); border-radius:8px;">
        <span style="font-size:32px; display:block; margin-bottom:8px;">📦</span>
        <strong style="font-size:14px; color:var(--text); display:block;">No equipment added yet</strong>
        <p style="font-size:12px; color:var(--muted); margin:4px 0 0;">Select equipment from the dropdown above and tap + Add</p>
      </div>
    `;
    return;
  }

  vessels.forEach((vsl, idx) => {
    const card = document.createElement("div");
    card.className = `vessel-row-card ${vsl.packed ? 'packed' : ''}`;
    card.innerHTML = `
      <div class="vessel-row-info">
        <span class="vessel-row-name">${escapeHtml(vsl.name)}</span>
        <span class="vessel-row-meta">${escapeHtml(vsl.category || "Equipment")} · Qty: ${escapeHtml(vsl.quantity || "1 No")}</span>
      </div>
      <button type="button" class="vessel-round-checkbox ${vsl.packed ? 'checked' : ''}" data-index="${idx}" title="${vsl.packed ? 'Mark Pending' : 'Mark Packed'}">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round">
          <polyline points="20 6 9 17 4 12"></polyline>
        </svg>
      </button>
    `;
    const checkBtn = card.querySelector(".vessel-round-checkbox");
    checkBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      triggerHaptic();
      vsl.packed = !vsl.packed;
      logOrderAction(order, "Equipment Checklist", `${vsl.name} marked ${vsl.packed ? 'Packed' : 'Pending'}`);
      saveData();
      renderDetailSetupsView(order);
    });
    container.appendChild(card);
  });
}

function initVesselsEventListeners() {
  const newVesselBtn = document.getElementById("newVesselSelectBtn");
  newVesselBtn?.addEventListener("click", (e) => {
    e.stopPropagation();
    triggerHaptic();
    const menu = document.getElementById("newVesselSelectMenu");
    if (!menu) return;
    renderVesselSelectDropdown();
    openDropdownMenu(newVesselBtn, menu, newVesselBtn.offsetWidth);
  });

  document.getElementById("addVesselToOrderBtn")?.addEventListener("click", () => {
    triggerHaptic();
    const order = AppState.activeDetailRecord;
    if (!order) return;

    if (!selectedVesselItem) {
      showNativeToast("Please select equipment from the dropdown");
      return;
    }

    const qtyInput = document.getElementById("newVesselQtyInput");
    const num = (qtyInput && qtyInput.value.trim()) ? qtyInput.value.trim() : "1";
    const qty = `${num} No`;
    const name = selectedVesselItem.name;
    const category = selectedVesselItem.category || "Equipment";

    const vessels = getOrderVessels(order);
    vessels.push({
      id: `vsl_${Date.now()}`,
      name: name,
      category: category,
      quantity: qty,
      packed: false
    });

    logOrderAction(order, "Equipment Added", `Added ${name} (${qty}) to checklist`);
    saveData();

    // Reset dropdown selection
    selectedVesselItem = null;
    const label = document.getElementById("newVesselSelectLabel");
    if (label) {
      label.textContent = "Select Equipment...";
      label.style.color = "var(--muted)";
    }
    if (qtyInput) qtyInput.value = "";

    showNativeToast(`Added ${name} (${qty}) to order!`);
    renderDetailSetupsView(order);
  });
}

function renderDetailTransportView(order) {
  if (!order) return;
  const tp = order.transport || {};
  const vNo = document.getElementById("tpVehicleNo");
  const vType = document.getElementById("tpVehicleType");
  const dPhone = document.getElementById("tpDriverPhone");
  const dLoc = document.getElementById("tpDropLocation");
  const dTime = document.getElementById("tpDispatchTime");

  if (vNo) vNo.value = tp.vehicleNo || "";
  if (vType) vType.value = tp.vehicleType || "";
  if (dPhone) dPhone.value = tp.driverPhone || "";
  if (dLoc) dLoc.value = tp.dropLocation || order.venue || "";
  if (dTime) dTime.value = tp.dispatchTime || order.deliveryTime || "";

  document.getElementById("tpCallDriverBtn")?.addEventListener("click", () => {
    triggerHaptic();
    const phone = dPhone ? dPhone.value.trim() : "";
    if (phone) {
      if (window.AndroidNative && window.AndroidNative.dialPhoneNumber) {
        window.AndroidNative.dialPhoneNumber(phone);
      } else {
        window.open(`tel:${phone.replace(/\s+/g, '')}`);
      }
    } else {
      showNativeToast("Please enter driver contact number");
    }
  });
}

function saveDetailTransportView(order) {
  if (!order) return;
  const vNo = document.getElementById("tpVehicleNo")?.value.trim() || "";
  const vType = document.getElementById("tpVehicleType")?.value.trim() || "";
  const dPhone = document.getElementById("tpDriverPhone")?.value.trim() || "";
  const dLoc = document.getElementById("tpDropLocation")?.value.trim() || "";
  const dTime = document.getElementById("tpDispatchTime")?.value.trim() || "";

  order.transport = {
    vehicleNo: vNo,
    vehicleType: vType,
    driverPhone: dPhone,
    dropLocation: dLoc,
    dispatchTime: dTime
  };
  logOrderAction(order, "Transport Details Saved", `Vehicle: ${vNo || "N/A"}, Driver: ${dPhone || "N/A"}`);
  saveData();
  showNativeToast("Transport details saved successfully!");
}

function renderDetailBillingView(order) {
  const container = document.getElementById("rdBillingContent");
  if (!container || !order) return;

  const total = Number(order.totalAmount || 0);
  const advance = Number(order.advancePaid || 0);
  const balance = Number(order.balanceDue !== undefined ? order.balanceDue : (total - advance));

  // Get items (dishes) for the table
  let items = (order.items || []).filter(i => {
    const cat = (i.category || "").toLowerCase();
    const type = (i.type || "").toLowerCase();
    return type !== "raw" && !cat.includes("raw material");
  });
  if (items.length === 0) {
    items = [
      { name: "Crispy Corn", quantity: "120 pax", category: "Starters" },
      { name: "Dal Makhani", quantity: "250 pax", category: "Main Course" },
      { name: "Mixed Vegetable Curry", quantity: "250 pax", category: "Main Course" }
    ];
  }

  let rowsHtml = "";
  items.forEach((item, idx) => {
    rowsHtml += `
      <tr style="border-bottom:1px solid var(--line);">
        <td style="padding:10px 6px; color:var(--muted); font-size:12px; font-weight:600;">${idx + 1}</td>
        <td style="padding:10px 6px; font-weight:700; color:var(--text);">${escapeHtml(item.name)}</td>
        <td style="padding:10px 6px; color:var(--muted); font-size:12px;">${escapeHtml(item.category || "Dish")}</td>
        <td style="padding:10px 6px; text-align:right; font-weight:700; color:var(--text); white-space:nowrap;">${escapeHtml(item.quantity || "1")}</td>
      </tr>
    `;
  });

  container.innerHTML = `
    <div class="paper-statement-card" style="box-shadow:0 8px 30px rgba(0,0,0,0.06); border:1px solid var(--line); border-radius:8px; padding:22px; background:var(--surface);">
      <div style="margin-bottom:16px;">
        <div style="display:flex; align-items:center; justify-content:space-between; margin-bottom:8px; gap:12px;">
          <h2 class="psc-title" style="font-size:22px; font-weight:800; margin:0; color:var(--text); white-space:nowrap;">Invoice</h2>
          <img src="brc_logo.svg" alt="BRC Logo" style="height:24px; width:auto; max-width:145px; object-fit:contain; display:block;">
        </div>
        <p class="psc-sub" style="font-size:13.5px; font-weight:700; color:var(--text); margin:0 0 4px;">Invoice for ${escapeHtml(order.customerName)}</p>
        <p style="font-size:12px; color:var(--muted); margin:0 0 4px; font-weight:500;">
          ${formatDateDisplay(order.eventDate)} · ${escapeHtml(order.deliveryTime || order.eventMeal || "12:30 PM")} · ${escapeHtml(order.eventType || "Catering")} · ${order.guestCount || 0} Pax
        </p>
        <div style="color:#10b981; font-weight:800; font-size:18px; margin-top:6px;">
          #${escapeHtml(order.orderNumber || "ORD-001")}
        </div>
      </div>

      <div class="psc-transactions-section" style="margin-top:16px;">
        <table class="psc-table" style="width:100%; border-collapse:collapse; font-size:13px;">
          <thead>
            <tr style="color:var(--muted); font-size:11.5px; border-bottom:1px solid var(--line-strong); text-align:left; text-transform:uppercase; letter-spacing:0.5px;">
              <th style="padding:8px 6px; width:28px;">#</th>
              <th style="padding:8px 6px;">Item Details</th>
              <th style="padding:8px 6px;">Type</th>
              <th style="padding:8px 6px; text-align:right;">Qty</th>
            </tr>
          </thead>
          <tbody>
            ${rowsHtml}
          </tbody>
        </table>
      </div>

      <div style="margin-top:20px; padding-top:14px; border-top:2px solid var(--line-strong); display:flex; flex-direction:column; gap:8px;">
        <div style="display:flex; justify-content:space-between; align-items:center;">
          <strong style="font-size:15px; color:var(--text);">Total Invoice Amount</strong>
          <strong style="font-size:18px; font-weight:800; color:var(--text);">${formatCurrencyExact(total)}</strong>
        </div>
        <div style="display:flex; justify-content:space-between; align-items:center;">
          <span style="font-size:13.5px; color:var(--muted); font-weight:600;">Advance Paid</span>
          <span style="font-size:15px; font-weight:700; color:#10b981;">${formatCurrencyExact(advance)}</span>
        </div>
        <div style="display:flex; justify-content:space-between; align-items:center;">
          <span style="font-size:13.5px; color:var(--muted); font-weight:600;">Outstanding</span>
          <span style="font-size:15px; font-weight:700; color:${balance > 0 ? '#ef4444' : 'var(--text)'};">${formatCurrencyExact(balance)}</span>
        </div>
      </div>

      <div style="font-size:11px; color:var(--muted); margin-top:16px; padding-top:10px; border-top:1px dashed var(--line); display:flex; justify-content:space-between;">
        <span>Generated by BRC Inventory</span>
        <span>Page 1 of 1</span>
      </div>
    </div>
  `;
}

function handleAddOrderPayment(order) {
  if (!order) return;
  const currentAdv = Number(order.advancePaid || 0);
  const total = Number(order.totalAmount || 0);
  const balance = Number(order.balanceDue !== undefined ? order.balanceDue : (total - currentAdv));

  const subEl = document.getElementById("addPaymentSub");
  const balEl = document.getElementById("addPaymentBalance");
  const input = document.getElementById("addPaymentAmountInput");

  if (subEl) subEl.textContent = `${order.customerName} · Order #${order.orderNumber || ""}`;
  if (balEl) balEl.textContent = formatCurrencyExact(balance);
  if (input) {
    input.value = "";
    input.placeholder = "0.00";
  }

  // Presets
  const p5k = document.getElementById("payPreset5k");
  const p10k = document.getElementById("payPreset10k");
  const pFull = document.getElementById("payPresetFull");

  if (p5k) p5k.onclick = () => { triggerHaptic(); if (input) input.value = 5000; };
  if (p10k) p10k.onclick = () => { triggerHaptic(); if (input) input.value = 10000; };
  if (pFull) pFull.onclick = () => { triggerHaptic(); if (input) input.value = Math.max(0, balance); };

  const saveBtn = document.getElementById("savePaymentBtn");
  if (saveBtn) {
    saveBtn.onclick = () => {
      triggerHaptic();
      const val = parseFloat(input ? input.value : 0);
      if (isNaN(val) || val <= 0) {
        showNativeToast("Please enter a valid numeric payment amount");
        return;
      }
      order.advancePaid = currentAdv + val;
      order.balanceDue = Math.max(0, total - order.advancePaid);
      if (order.balanceDue === 0 && order.status !== "Delivered") {
        order.status = "Delivered";
      }
      logOrderAction(order, "Payment Received", `Received ${formatCurrency(val)} (Remaining balance: ${formatCurrency(order.balanceDue)})`);
      saveData();
      closeModal("addPaymentModal");
      renderOrdersTab();
      openRecordDetailModal(order);
      setDetailActiveTab("billing");
      showNativeToast(`Recorded payment of ${formatCurrency(val)}!`);
    };
  }

  openModal("addPaymentModal");
}

let pendingShareAction = null;

function promptShareConfirmation(title, description, onConfirm) {
  triggerHaptic();
  pendingShareAction = onConfirm;
  const titleEl = document.getElementById("shareConfirmTitle");
  const descEl = document.getElementById("shareConfirmDesc");
  if (titleEl) titleEl.textContent = title;
  if (descEl) descEl.textContent = description;
  openModal("shareConfirmModal");
}

function initShareConfirmModal() {
  document.getElementById("shareConfirmCancelBtn")?.addEventListener("click", () => {
    triggerHaptic();
    closeModal("shareConfirmModal");
    pendingShareAction = null;
  });

  document.getElementById("shareConfirmOkBtn")?.addEventListener("click", () => {
    triggerHaptic();
    closeModal("shareConfirmModal");
    if (typeof pendingShareAction === "function") {
      pendingShareAction();
      pendingShareAction = null;
    }
  });
}

function initModalBackdropDismiss() {
  const popupModalIds = [
    "addPaymentModal",
    "shareConfirmModal",
    "deleteOrderConfirmModal",
    "transportAppsModal",
    "vendorSharePdfModal",
    "orderHistoryModal",
    "manageDishesModal",
    "manageVesselsModal",
    "venueMapModal",
    "calendarDateTimePickerModal",
    "quickAddDialog"
  ];

  popupModalIds.forEach(id => {
    const modal = document.getElementById(id);
    if (!modal) return;

    const handleDismiss = (e) => {
      // If user tapped directly on the modal backdrop container (outside inner card)
      if (e.target === modal) {
        e.preventDefault();
        e.stopPropagation();
        e.stopImmediatePropagation();
        isBackdropInterceptionActive = true;
        setTimeout(() => { isBackdropInterceptionActive = false; }, 220);
        triggerHaptic();
        closeModal(id);
      }
    };

    ['pointerdown', 'touchstart', 'touchend', 'click'].forEach(evt => {
      modal.addEventListener(evt, handleDismiss, { passive: false });
    });

    // Prevent touches inside the popup card from bubbling to the backdrop
    const card = modal.firstElementChild;
    if (card) {
      ['pointerdown', 'touchstart', 'click'].forEach(evt => {
        card.addEventListener(evt, (e) => {
          e.stopPropagation();
        });
      });
    }
  });

  const modalBackdrop = document.getElementById("modalBackdrop");
  if (modalBackdrop) {
    const handleBackdrop = (e) => {
      e.preventDefault();
      e.stopPropagation();
      e.stopImmediatePropagation();
      isBackdropInterceptionActive = true;
      setTimeout(() => { isBackdropInterceptionActive = false; }, 220);
      triggerHaptic();
      closeAllModals();
    };
    ['pointerdown', 'touchstart', 'touchend', 'click'].forEach(evt => {
      modalBackdrop.addEventListener(evt, handleBackdrop, { passive: false });
    });
  }
}

function shareWorkOrder(order) {
  if (!order) return;
  promptShareConfirmation(
    "Share Work Order",
    `Generate Work Order PDF for ${order.customerName} (#${order.orderNumber}) and share?`,
    () => {
      const items = (order.items || []).filter(i => {
        const cat = (i.category || "").toLowerCase();
        const type = (i.type || "").toLowerCase();
        return type !== "raw" && !cat.includes("raw material") && cat !== "kitchen raw materials";
      });

      const payload = {
        docType: "work_order",
        title: `Work Order #${order.orderNumber}`,
        orderNumber: order.orderNumber || "ORD-001",
        customerName: order.customerName || "Customer",
        customerPhone: order.customerPhone || "",
        eventDate: formatDateDisplay(order.eventDate),
        eventTime: order.deliveryTime || order.eventMeal || "12:30 PM",
        eventMeal: order.eventMeal || "Lunch",
        eventType: order.eventType || "Catering",
        guestCount: order.guestCount || 0,
        venue: order.venue || "To be confirmed",
        items: items.map(i => ({
          name: i.name,
          category: i.category || "Main Course",
          quantity: i.quantity || "1",
          prepared: !!i.prepared
        }))
      };

      if (window.AndroidNative && window.AndroidNative.shareDocumentPdf) {
        window.AndroidNative.shareDocumentPdf(`Work_Order_${order.orderNumber}`, JSON.stringify(payload));
      } else if (navigator.share) {
        navigator.share({ title: `Work Order #${order.orderNumber}`, text: `Work Order #${order.orderNumber} for ${order.customerName}` }).catch(() => {});
      } else if (window.AndroidNative && window.AndroidNative.shareText) {
        window.AndroidNative.shareText(`Work Order #${order.orderNumber}`, `Work Order #${order.orderNumber} for ${order.customerName}`);
      }

      logOrderAction(order, "Work Order Shared", `Shared Work Order PDF with team (${items.length} dishes)`);
      saveData();
      showNativeToast("Work Order PDF generated & shared!");
    }
  );
}

function shareVesselsList(order) {
  if (!order) return;
  const vessels = getOrderVessels(order);
  promptShareConfirmation(
    "Share Vessels List",
    `Generate Catering Equipment & Vessels Checklist PDF for Order #${order.orderNumber} and share?`,
    () => {
      const packedCount = vessels.filter(v => v.packed).length;
      const payload = {
        docType: "vessels",
        title: `Equipment Checklist #${order.orderNumber}`,
        orderNumber: order.orderNumber || "ORD-001",
        customerName: order.customerName || "Customer",
        customerPhone: order.customerPhone || "",
        eventDate: formatDateDisplay(order.eventDate),
        eventTime: order.deliveryTime || order.eventMeal || "12:30 PM",
        eventMeal: order.eventMeal || "Lunch",
        eventType: order.eventType || "Catering",
        guestCount: order.guestCount || 0,
        venue: order.venue || "Banquet Hall",
        items: vessels.map(v => ({
          name: v.name,
          category: v.category || "Equipment",
          quantity: v.quantity || "1 No",
          packed: !!v.packed
        }))
      };

      if (window.AndroidNative && window.AndroidNative.shareDocumentPdf) {
        window.AndroidNative.shareDocumentPdf(`Vessels_List_${order.orderNumber}`, JSON.stringify(payload));
      } else if (navigator.share) {
        navigator.share({ title: `Vessels Checklist #${order.orderNumber}`, text: `Vessels Checklist #${order.orderNumber}` }).catch(() => {});
      } else if (window.AndroidNative && window.AndroidNative.shareText) {
        window.AndroidNative.shareText(`Vessels Checklist #${order.orderNumber}`, `Vessels Checklist #${order.orderNumber}`);
      }

      logOrderAction(order, "Vessels List Shared", `Shared equipment checklist PDF (${vessels.length} items)`);
      saveData();
      showNativeToast("Vessels checklist PDF generated & shared!");
    }
  );
}

function shareInvoice(order) {
  if (!order) return;
  promptShareConfirmation(
    "Share Invoice",
    `Generate BRC Invoice PDF for ${order.customerName} (#${order.orderNumber}) and share?`,
    () => {
      const total = Number(order.totalAmount || 0);
      const advance = Number(order.advancePaid || 0);
      const balance = Number(order.balanceDue !== undefined ? order.balanceDue : (total - advance));
      const items = (order.items || []).filter(i => {
        const cat = (i.category || "").toLowerCase();
        const type = (i.type || "").toLowerCase();
        return type !== "raw" && !cat.includes("raw material") && cat !== "kitchen raw materials";
      });

      const payload = {
        docType: "invoice",
        title: `Invoice #${order.orderNumber}`,
        orderNumber: order.orderNumber || "ORD-001",
        customerName: order.customerName || "Customer",
        customerPhone: order.customerPhone || "",
        eventDate: formatDateDisplay(order.eventDate),
        eventTime: order.deliveryTime || order.eventMeal || "12:30 PM",
        eventMeal: order.eventMeal || "Lunch",
        eventType: order.eventType || "Catering",
        guestCount: order.guestCount || 0,
        venue: order.venue || "To be confirmed",
        totalAmount: formatCurrencyExact(total),
        advancePaid: formatCurrencyExact(advance),
        balanceDue: formatCurrencyExact(balance),
        items: items.map(i => ({
          name: i.name,
          category: i.category || "Dish",
          quantity: i.quantity || "1"
        }))
      };

      if (window.AndroidNative && window.AndroidNative.shareDocumentPdf) {
        window.AndroidNative.shareDocumentPdf(`Invoice_${order.orderNumber}`, JSON.stringify(payload));
      } else if (navigator.share) {
        navigator.share({ title: `Invoice #${order.orderNumber}`, text: `Invoice #${order.orderNumber} for ${order.customerName}` }).catch(() => {});
      } else if (window.AndroidNative && window.AndroidNative.shareText) {
        window.AndroidNative.shareText(`Invoice #${order.orderNumber}`, `Invoice #${order.orderNumber} for ${order.customerName}`);
      }

      logOrderAction(order, "Invoice Shared", `Shared BRC Invoice PDF for ${formatCurrency(total)}`);
      saveData();
      showNativeToast("Invoice PDF generated & shared!");
    }
  );
}

let selectedOrderDetailAction = "details";

function openOrderDetailOptionsMenu(anchorBtn) {
  const menu = document.getElementById("orderDetailOptionsMenu");
  if (!menu || !anchorBtn) return;
  closeAllFilterMenus();
  showDropdownBackdrop();

  // Make Details Default selected, but when other items are selected, that item is selected and Details is not
  menu.querySelectorAll(".od-menu-item").forEach(m => {
    m.classList.toggle("active", m.dataset.action === selectedOrderDetailAction);
  });

  const rect = anchorBtn.getBoundingClientRect();
  const top = rect.bottom + 6;

  menu.style.position = "fixed";
  menu.style.zIndex = "1000000";
  menu.style.top = `${top}px`;
  menu.style.right = "14px";
  menu.style.left = "auto";
  menu.style.display = "block";
}

window.openOrderDetailOptionsMenu = openOrderDetailOptionsMenu;

function initOrderDetailOptionsMenu() {
  const btn = document.getElementById("rdhMoreOptionsBtn");
  const menu = document.getElementById("orderDetailOptionsMenu");
  if (!btn || !menu) return;

  btn.addEventListener("click", (e) => {
    e.stopPropagation();
    triggerHaptic();
    openOrderDetailOptionsMenu(btn);
  });

  menu.querySelectorAll(".od-menu-item").forEach(item => {
    attachDropdownItem(item, () => {
      const action = item.dataset.action;
      selectedOrderDetailAction = action;

      menu.querySelectorAll(".od-menu-item").forEach(m => m.classList.remove("active"));
      item.classList.add("active");

      closeAllFilterMenus();

      const order = AppState.activeDetailRecord;
      if (!order) return;

      if (action === "details") {
        setDetailActiveTab("overview");
      } else if (action === "edit") {
        AppState.editReturnToDetailOrder = order;
        closeModal("recordDetailsModal");
        openOrderModal(order.id);
      } else if (action === "history") {
        openOrderHistoryModal(order);
      } else if (action === "delete") {
        openDeleteOrderModal(order);
      }
    });
  });
}

function openOrderHistoryModal(order) {
  if (!order) return;
  document.getElementById("orderHistoryTitle").textContent = `History · #${order.orderNumber || ""}`;
  document.getElementById("orderHistorySubtitle").textContent = `Activity timeline for ${order.customerName}`;

  const container = document.getElementById("orderHistoryTimelineList");
  if (!container) return;

  const total = Number(order.totalAmount || 0);
  const advance = Number(order.advancePaid || 0);

  if (!Array.isArray(order.history) || order.history.length === 0) {
    order.history = [
      {
        id: "act_init_status",
        title: `Status: ${order.status || 'Booked'}`,
        description: "Order progress tracked through catering lifecycle.",
        time: "Current",
        timestamp: new Date().toISOString()
      },
      {
        id: "act_init_event",
        title: "Event Scheduled",
        description: `${order.eventType || "Event"} at ${order.venue || "Venue"} (${order.guestCount || 0} Guests, Serving: ${order.deliveryTime || "12:30 PM"}).`,
        time: formatDateDisplay(order.eventDate),
        timestamp: new Date().toISOString()
      },
      {
        id: "act_init_pay",
        title: "Payment Summary",
        description: `Advance received: ${formatCurrency(advance)} · Total Bill: ${formatCurrency(total)} · Balance Due: ${formatCurrency(order.balanceDue || 0)}.`,
        time: formatDateDisplay(order.eventDate),
        timestamp: new Date().toISOString()
      },
      {
        id: "act_init_created",
        title: "Order Booked",
        description: `Order #${order.orderNumber || "ORD-1"} booked in system.`,
        time: formatDateDisplay(order.eventDate),
        timestamp: order.createdAt || new Date().toISOString()
      }
    ];
    saveData();
  }

  let html = "";
  order.history.forEach(item => {
    html += `
      <div class="timeline-item">
        <span class="timeline-time">${escapeHtml(item.time || formatDateDisplay(item.timestamp))}</span>
        <span class="timeline-title">${escapeHtml(item.title)}</span>
        <span class="timeline-desc">${escapeHtml(item.description)}</span>
      </div>
    `;
  });
  container.innerHTML = html;
  openModal("orderHistoryModal");
}

function openConfirmDeleteModal({ title = "Delete Item?", message = "Are you sure you want to delete this item? This cannot be undone.", confirmLabel = "Delete", onConfirm }) {
  const titleEl = document.getElementById("deleteConfirmTitle");
  if (titleEl) titleEl.textContent = title;
  const msg = document.getElementById("deleteOrderConfirmMsg");
  if (msg) msg.textContent = message;
  const confirmBtn = document.getElementById("confirmDeleteOrderBtn");
  if (confirmBtn) {
    confirmBtn.textContent = confirmLabel;
    confirmBtn.onclick = () => {
      triggerHaptic();
      closeModal("deleteOrderConfirmModal");
      if (typeof onConfirm === "function") onConfirm();
    };
  }
  openModal("deleteOrderConfirmModal");
}

function openDeleteOrderModal(order) {
  if (!order) return;
  openConfirmDeleteModal({
    title: "Delete Order?",
    message: `Are you sure you want to delete order #${order.orderNumber} for "${order.customerName}"? This cannot be undone.`,
    confirmLabel: "Delete Order",
    onConfirm: () => {
      AppState.data.orders = AppState.data.orders.filter(o => o.id !== order.id);
      saveData();
      closeModal("recordDetailsModal");
      renderOrdersTab();
      showNativeToast(`Order #${order.orderNumber} deleted successfully`);
    }
  });
}

function initTransportAppsModal() {
  document.getElementById("appPorterBtn")?.addEventListener("click", () => {
    triggerHaptic();
    closeModal("transportAppsModal");
    if (AppState.activeDetailRecord) {
      logOrderAction(AppState.activeDetailRecord, "Logistics Booked", "Opened Porter Mini-Truck for logistics dispatch");
      saveData();
    }
    if (window.AndroidNative && window.AndroidNative.openTransportApp) {
      window.AndroidNative.openTransportApp("porter");
    } else {
      window.open("https://www.porter.in", "_blank");
    }
  });

  document.getElementById("appUberBtn")?.addEventListener("click", () => {
    triggerHaptic();
    closeModal("transportAppsModal");
    if (AppState.activeDetailRecord) {
      logOrderAction(AppState.activeDetailRecord, "Logistics Booked", "Opened Uber Freight / Parcel for dispatch");
      saveData();
    }
    if (window.AndroidNative && window.AndroidNative.openTransportApp) {
      window.AndroidNative.openTransportApp("uber");
    } else {
      window.open("https://m.uber.com", "_blank");
    }
  });

  document.getElementById("appMapsBtn")?.addEventListener("click", () => {
    triggerHaptic();
    closeModal("transportAppsModal");
    const loc = document.getElementById("tpDropLocation")?.value.trim() || AppState.activeDetailRecord?.venue || "";
    if (AppState.activeDetailRecord) {
      logOrderAction(AppState.activeDetailRecord, "Venue Route Opened", `Google Maps opened for venue: ${loc || "Banquet Hall"}`);
      saveData();
    }
    if (window.AndroidNative && window.AndroidNative.openTransportApp) {
      window.AndroidNative.openTransportApp("maps");
    } else if (loc) {
      window.open(`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(loc)}`, "_blank");
    } else {
      window.open("https://maps.google.com", "_blank");
    }
  });

  document.getElementById("appCallDriverBtn")?.addEventListener("click", () => {
    triggerHaptic();
    closeModal("transportAppsModal");
    const phone = document.getElementById("tpDriverPhone")?.value.trim() || "";
    if (phone) {
      if (AppState.activeDetailRecord) {
        logOrderAction(AppState.activeDetailRecord, "Driver Called", `Called logistics driver: ${phone}`);
        saveData();
      }
      if (window.AndroidNative && window.AndroidNative.dialPhoneNumber) {
        window.AndroidNative.dialPhoneNumber(phone);
      } else {
        window.open(`tel:${phone.replace(/\s+/g, '')}`);
      }
    } else {
      showNativeToast("Please enter driver contact number first");
    }
  });
}

function openManageVesselsModal() {
  triggerHaptic();
  setCustomDropdown("newMasterVesselCat", "Degchi & Pots");
  renderMasterVesselsList();
  openModal("manageVesselsModal");
}

function renderMasterVesselsList() {
  const container = document.getElementById("masterVesselsList");
  if (!container) return;
  if (!AppState.data.masterVessels) {
    AppState.data.masterVessels = JSON.parse(JSON.stringify(DEFAULT_DATA.masterVessels || []));
  }
  const list = AppState.data.masterVessels;

  const countSub = document.getElementById("prefVesselsCountSub");
  if (countSub) {
    countSub.textContent = `${list.length} equipment items configured`;
  }
  const countText = document.getElementById("masterVesselsCountText");
  if (countText) {
    countText.textContent = `${list.length} equipment items configured`;
  }

  container.innerHTML = "";
  list.forEach((vsl, idx) => {
    const card = document.createElement("div");
    card.style.cssText = "display:flex; justify-content:space-between; align-items:center; padding:12px 14px; background:var(--surface); border:1px solid var(--line); border-radius:8px;";
    card.innerHTML = `
      <div>
        <strong style="display:block; font-size:13.5px; color:var(--text);">${escapeHtml(vsl.name)}</strong>
        <span style="font-size:12px; color:var(--muted);">${escapeHtml(vsl.category || "Equipment")}</span>
      </div>
      <button type="button" class="del-master-vessel-btn wo-circle-x-btn" title="Delete">✕</button>
    `;
    card.querySelector("button").addEventListener("click", (e) => {
      e.stopPropagation();
      triggerHaptic();
      list.splice(idx, 1);
      saveData();
      renderMasterVesselsList();
    });
    container.appendChild(card);
  });
}

function initManageVesselsModal() {
  document.getElementById("prefManageVessels")?.addEventListener("click", () => {
    openManageVesselsModal();
  });

  document.getElementById("saveMasterVesselBtn")?.addEventListener("click", () => {
    triggerHaptic();
    const nameInput = document.getElementById("newMasterVesselName");
    const catInput = document.getElementById("newMasterVesselCat");

    const name = nameInput ? nameInput.value.trim() : "";
    const cat = catInput ? catInput.value : "Degchi & Pots";

    if (!name) {
      showNativeToast("Please enter equipment / vessel name");
      return;
    }

    if (!AppState.data.masterVessels) AppState.data.masterVessels = [];
    AppState.data.masterVessels.push({
      id: `vsl_m_${Date.now()}`,
      name: name,
      category: cat,
      defaultQty: "1 No"
    });
    saveData();

    nameInput.value = "";
    showNativeToast(`Added ${name} to master vessels`);
    renderMasterVesselsList();
  });
}

function handleAddDetailNote() {
  const input = document.getElementById("rdhNoteInput");
  const note = input ? input.value.trim() : "";
  if (!note) return;

  triggerHaptic();
  if (AppState.activeDetailRecord) {
    logOrderAction(AppState.activeDetailRecord, "Note added", note);
    saveData();
  }
  showNativeToast("Note added to record!");
  input.value = "";

  const histList = document.getElementById("rdhHistoryList");
  const item = document.createElement("div");
  item.className = "dhs-item-card";
  item.style.marginTop = "8px";
  item.innerHTML = `
    <div class="dhs-item-left">
      <span class="dhs-item-icon">📝</span>
      <div>
        <strong>Note added</strong>
        <small>Just now · ${note}</small>
      </div>
    </div>
  `;
  histList.prepend(item);
  const countEl = document.getElementById("rdhHistoryCount");
  if (countEl) countEl.textContent = "2 entries";
}

// =============================================================
// STATEMENT / PDF MODAL (Matches Image 1)
// =============================================================

function openStatementModal(record) {
  triggerHaptic();
  const r = record || AppState.activeDetailRecord || AppState.data.orders[0];
  if (!r) return;
  const name = r.customerName || "Customer";
  const total = Number(r.totalAmount || 0);
  const advance = Number(r.advancePaid || 0);
  const balance = Number(r.balanceDue !== undefined ? r.balanceDue : (total - advance));

  const navTitle = document.getElementById("stNavTitle");
  if (navTitle) navTitle.textContent = `Invoice · ${name}`;
  const navSub = document.getElementById("stNavSubtitle");
  if (navSub) navSub.textContent = `Tax Invoice · #${r.orderNumber || "ORD-001"}`;

  const docSub = document.getElementById("stDocumentSub");
  if (docSub) docSub.textContent = `Invoice for ${name}`;

  const prep = document.getElementById("stPreparedBy");
  if (prep) {
    prep.textContent = `${formatDateDisplay(r.eventDate)} · ${r.deliveryTime || r.eventMeal || "12:30 PM"} · ${r.eventType || "Catering"} · ${r.guestCount || 0} Pax`;
  }

  const badge = document.getElementById("stOrderNumberBadge");
  if (badge) badge.textContent = `#${r.orderNumber || "ORD-001"}`;

  const totEl = document.getElementById("stTotalAmount");
  if (totEl) totEl.textContent = formatCurrencyExact(total);
  const advEl = document.getElementById("stAdvancePaid");
  if (advEl) advEl.textContent = formatCurrencyExact(advance);
  const balEl = document.getElementById("stFooterOutstanding");
  if (balEl) {
    balEl.textContent = formatCurrencyExact(balance);
    balEl.style.color = balance > 0 ? "#ef4444" : "var(--text)";
  }

  // Dishes/items table
  let items = (r.items || []).filter(i => {
    const cat = (i.category || "").toLowerCase();
    const type = (i.type || "").toLowerCase();
    return type !== "raw" && !cat.includes("raw material");
  });
  if (items.length === 0) {
    items = [
      { name: "Crispy Corn", quantity: "120 pax", category: "Starters" },
      { name: "Dal Makhani", quantity: "250 pax", category: "Main Course" },
      { name: "Mixed Vegetable Curry", quantity: "250 pax", category: "Main Course" }
    ];
  }

  const tbody = document.getElementById("stTableBody");
  if (tbody) {
    let rowsHtml = "";
    items.forEach((item, idx) => {
      rowsHtml += `
        <tr style="border-bottom:1px solid var(--line);">
          <td style="padding:10px 6px; color:var(--muted); font-size:12px; font-weight:600;">${idx + 1}</td>
          <td style="padding:10px 6px; font-weight:700; color:var(--text);">${escapeHtml(item.name)}</td>
          <td style="padding:10px 6px; color:var(--muted); font-size:12px;">${escapeHtml(item.category || "Dish")}</td>
          <td style="padding:10px 6px; text-align:right; font-weight:700; color:var(--text); white-space:nowrap;">${escapeHtml(item.quantity || "1")}</td>
        </tr>
      `;
    });
    tbody.innerHTML = rowsHtml;
  }

  // Buttons in statementModal
  const addPayBtn = document.getElementById("stAddPaymentBtn");
  if (addPayBtn) {
    addPayBtn.onclick = () => {
      triggerHaptic();
      handleAddOrderPayment(r);
    };
  }
  const shareBtn = document.getElementById("stShareInvoiceBtn");
  if (shareBtn) {
    shareBtn.onclick = () => {
      triggerHaptic();
      shareInvoice(r);
    };
  }

  openModal("statementModal");
}

// =============================================================
// SETTINGS PAGE (Matches Image 4)
// =============================================================

// =============================================================
// SETTINGS, PROFILE, SECURITY, REMINDERS & BACKUP
// =============================================================

function syncProfileUI() {
  const name = AppState.data.profile?.name || "Gladson Menezes";
  const initial = name.trim().charAt(0).toUpperCase() || "G";
  const firstName = name.trim().split(" ")[0] || "Gladson";

  const pName = document.getElementById("settingsProfileName");
  if (pName) pName.textContent = name;
  const pAvatar = document.getElementById("settingsAvatarCircle");
  if (pAvatar) pAvatar.textContent = initial;
  const heroGreeting = document.getElementById("heroGreetingName");
  if (heroGreeting) heroGreeting.textContent = `Hi, ${firstName}`;
  const heroAvatar = document.getElementById("heroAvatarLetter");
  if (heroAvatar) heroAvatar.textContent = initial;
}

function syncSecurityUI() {
  AppState.data.settings = AppState.data.settings || {};
  const sec = AppState.data.settings.security = AppState.data.settings.security || { enabled: false, pin: "", bioEnabled: false };
  const pToggle = document.getElementById("passcodeToggle");
  if (pToggle) pToggle.checked = !!sec.enabled;
  const bToggle = document.getElementById("bioToggle");
  if (bToggle) bToggle.checked = !!sec.bioEnabled;
}

function formatReminderTimingValue(days) {
  if (days === 0) return "On event day";
  if (days === 1) return "1 Day Before";
  if (days === 2) return "2 Days Before";
  if (days === 3) return "3 Days Before";
  if (days === 7) return "1 Week Before";
  return `${days} Days Before`;
}

function syncRemindersUI() {
  AppState.data.settings = AppState.data.settings || {};
  const rem = AppState.data.settings.reminders = AppState.data.settings.reminders || {
    order: true,
    stock: true,
    overdue: true,
    orderDays: 1,
    orderTime: "09:00 AM",
    stockDays: 0,
    stockTime: "10:00 AM",
    overdueDays: 1,
    overdueTime: "09:00 AM"
  };

  const oToggle = document.getElementById("remindOrderToggle");
  if (oToggle) oToggle.checked = rem.order !== false;
  const sToggle = document.getElementById("remindStockToggle");
  if (sToggle) sToggle.checked = rem.stock !== false;
  const ovToggle = document.getElementById("remindOverdueToggle");
  if (ovToggle) ovToggle.checked = rem.overdue !== false;

  const oDaysBadge = document.getElementById("orderTimingValBadge");
  if (oDaysBadge) oDaysBadge.textContent = formatReminderTimingValue(rem.orderDays !== undefined ? rem.orderDays : 1);
  const oTimeBadge = document.getElementById("orderTimeValBadge");
  if (oTimeBadge) oTimeBadge.textContent = rem.orderTime || "09:00 AM";

  const sDaysBadge = document.getElementById("stockTimingValBadge");
  if (sDaysBadge) sDaysBadge.textContent = rem.stockDays === 0 ? "On Low Threshold" : formatReminderTimingValue(rem.stockDays);
  const sTimeBadge = document.getElementById("stockTimeValBadge");
  if (sTimeBadge) sTimeBadge.textContent = rem.stockTime || "10:00 AM";

  const ovDaysBadge = document.getElementById("overdueTimingValBadge");
  if (ovDaysBadge) ovDaysBadge.textContent = formatReminderTimingValue(rem.overdueDays !== undefined ? rem.overdueDays : 1);
  const ovTimeBadge = document.getElementById("overdueTimeValBadge");
  if (ovTimeBadge) ovTimeBadge.textContent = rem.overdueTime || "09:00 AM";

  const activeCount = [rem.order, rem.stock, rem.overdue].filter(x => x !== false).length;
  const valLabel = document.getElementById("notificationRemindersValLabel");
  if (valLabel) valLabel.textContent = `${activeCount} active ›`;

  if (window.AndroidNative && typeof window.AndroidNative.syncAndScheduleReminders === "function") {
    try {
      const remJson = JSON.stringify(rem);
      const ordersJson = JSON.stringify(AppState.data.orders || []);
      const invJson = JSON.stringify(AppState.data.inventory || []);
      window.AndroidNative.syncAndScheduleReminders(remJson, ordersJson, invJson);
    } catch (e) {
      console.warn("syncAndScheduleReminders error", e);
    }
  }
}

function syncBackupUI() {
  const lastTime = AppState.data.settings?.lastBackupTime || localStorage.getItem("brc_last_backup_time") || "Today, 08:54 AM";
  const sub = document.getElementById("lastBackupTimeText");
  if (sub) sub.textContent = `Last backup: ${lastTime}`;
  const cardSub = document.getElementById("backupSubtitleLabel");
  if (cardSub) cardSub.textContent = `Cloud storage & local JSON backup · ${lastTime}`;
}

function openSettingsPage() {
  triggerHaptic();
  AppState.isSettingsOpen = true;

  document.querySelectorAll(".panel").forEach(p => {
    p.classList.add("hidden");
    p.classList.remove("panel-entering");
  });
  const settingsPanel = document.getElementById("settingsPanel");
  if (settingsPanel) {
    settingsPanel.classList.remove("hidden");
    triggerPanelTransition(settingsPanel);
  }

  const bottomNav = document.getElementById("dockedBottomNav");
  if (bottomNav) bottomNav.style.display = "flex";
  document.querySelectorAll(".docked-nav-tab").forEach(btn => {
    btn.classList.toggle("active", btn.dataset.tab === "settings");
  });
  const fab = document.getElementById("fabAddBtn");
  if (fab) fab.style.display = "none";

  syncProfileUI();
  syncSecurityUI();
  syncRemindersUI();
  syncBackupUI();
  const dSub = document.getElementById("prefDishesCountSub");
  if (dSub) dSub.textContent = `${(AppState.data.cateringDishes || []).length} dishes configured`;
  const vSub = document.getElementById("prefVesselsCountSub");
  if (vSub) vSub.textContent = `${(AppState.data.masterVessels || []).length} equipment items configured`;

  if (window.AndroidNative && window.AndroidNative.setStatusBarColor) {
    const isDark = document.documentElement.getAttribute("data-theme") === "dark";
    window.AndroidNative.setStatusBarColor("transparent", !isDark);
  }

  window.scrollTo({ top: 0, behavior: "smooth" });
}

function closeSettingsPage() {
  triggerHaptic();
  AppState.isSettingsOpen = false;

  const settingsPanel = document.getElementById("settingsPanel");
  if (settingsPanel) {
    settingsPanel.classList.add("hidden");
    settingsPanel.classList.remove("panel-entering");
  }

  const activePanel = document.getElementById(`${AppState.activeTab}Panel`);
  if (activePanel) {
    activePanel.classList.remove("hidden");
    triggerPanelTransition(activePanel);
  }

  const bottomNav = document.getElementById("dockedBottomNav");
  if (bottomNav) bottomNav.style.display = "flex";
  document.querySelectorAll(".docked-nav-tab").forEach(btn => {
    btn.classList.toggle("active", btn.dataset.tab === AppState.activeTab);
  });
  const fab = document.getElementById("fabAddBtn");
  if (fab) fab.style.display = (AppState.activeTab === "orders") ? "flex" : "none";

  syncStatusBar(AppState.activeTab);
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function setAppearanceTheme(theme) {
  triggerHaptic();
  document.querySelectorAll(".appearance-seg-btn").forEach(btn => {
    btn.classList.toggle("active", btn.dataset.theme === theme);
  });

  if (theme === "system") {
    localStorage.removeItem("brc_app_theme");
    const isNight = window.AndroidNative && window.AndroidNative.isSystemNightMode ? window.AndroidNative.isSystemNightMode() : false;
    document.documentElement.setAttribute("data-theme", isNight ? "dark" : "light");
  } else {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("brc_app_theme", theme);
  }
  showNativeToast(`Theme set to ${theme}`);
}

function exportLedgerToCsv() {
  triggerHaptic();

  let csv = "";

  // 1. ORDERS TAB
  csv += "=== CATERING ORDERS ===\r\n";
  csv += "Order Number,Event Date,Meal Session,Customer Name,Phone,Event Type,Guests,Delivery Time,Venue,Total Bill (INR),Advance Paid (INR),Balance Due (INR),Status,Dishes,Notes\r\n";
  const orders = AppState.data.orders || [];
  if (orders.length > 0) {
    orders.forEach(o => {
      const num = String(o.orderNumber || "").replace(/"/g, '""');
      const date = String(o.eventDate || "").replace(/"/g, '""');
      const meal = String(o.eventMeal || "").replace(/"/g, '""');
      const name = String(o.customerName || "").replace(/"/g, '""');
      const phone = String(o.customerPhone || "").replace(/"/g, '""');
      const type = String(o.eventType || "").replace(/"/g, '""');
      const guests = o.guestCount || 0;
      const time = String(o.deliveryTime || "").replace(/"/g, '""');
      const venue = String(o.venue || "").replace(/"/g, '""');
      const total = o.totalAmount || 0;
      const adv = o.advancePaid || 0;
      const bal = o.balanceDue || 0;
      const status = String(o.status || "").replace(/"/g, '""');
      const dishes = String(o.menuItems || "").replace(/"/g, '""');
      const notes = String(o.notes || "").replace(/"/g, '""');
      csv += `"${num}","${date}","${meal}","${name}","${phone}","${type}",${guests},"${time}","${venue}",${total},${adv},${bal},"${status}","${dishes}","${notes}"\r\n`;
    });
  } else {
    csv += "No catering orders recorded.\r\n";
  }

  // 2. CATERING DISHES MASTER
  csv += "\r\n=== CATERING DISHES MASTER ===\r\n";
  csv += "Dish Name,Category,Quantity Type,Description,Servings\r\n";
  const dishes = AppState.data.cateringDishes || AppState.data.dishes || [];
  if (dishes.length > 0) {
    dishes.forEach(d => {
      const name = String(d.name || "").replace(/"/g, '""');
      const cat = String(d.category || "").replace(/"/g, '""');
      const unit = String(d.unit || d.qtyType || "pax").replace(/"/g, '""');
      const desc = String(d.desc || "").replace(/"/g, '""');
      const serv = d.servings || 1;
      csv += `"${name}","${cat}","${unit}","${desc}",${serv}\r\n`;
    });
  } else {
    csv += "No master dishes recorded.\r\n";
  }

  // 3. CATERING VESSELS & EQUIPMENT
  csv += "\r\n=== CATERING VESSELS & EQUIPMENT ===\r\n";
  csv += "Vessel Name,Type,Available Qty,Total Qty,Notes\r\n";
  const vessels = AppState.data.masterVessels || AppState.data.vessels || [];
  if (vessels.length > 0) {
    vessels.forEach(v => {
      const name = String(v.name || "").replace(/"/g, '""');
      const type = String(v.type || v.category || "").replace(/"/g, '""');
      const avail = v.available !== undefined ? v.available : (v.qty || 0);
      const total = v.total !== undefined ? v.total : (v.qty || 0);
      const notes = String(v.notes || "").replace(/"/g, '""');
      csv += `"${name}","${type}",${avail},${total},"${notes}"\r\n`;
    });
  } else {
    csv += "No catering vessels recorded.\r\n";
  }

  // 4. KITCHEN RAW MATERIALS & INVENTORY
  csv += "\r\n=== INVENTORY & KITCHEN RAW MATERIALS ===\r\n";
  csv += "Item Name,Category,Stock Qty,Unit,Threshold Alert\r\n";
  const inventory = AppState.data.inventory || [];
  if (inventory.length > 0) {
    inventory.forEach(i => {
      const name = String(i.name || "").replace(/"/g, '""');
      const cat = String(i.category || "").replace(/"/g, '""');
      const stock = i.quantity !== undefined ? i.quantity : (i.stock !== undefined ? i.stock : 0);
      const unit = String(i.unit || "kg").replace(/"/g, '""');
      const thresh = i.threshold !== undefined ? i.threshold : (i.minStock || 0);
      csv += `"${name}","${cat}",${stock},"${unit}",${thresh}\r\n`;
    });
  } else {
    csv += "No inventory items recorded.\r\n";
  }

  // 5. CUSTOMERS DIRECTORY
  csv += "\r\n=== CUSTOMERS DIRECTORY ===\r\n";
  csv += "Customer Name,Phone,Email,Address,Total Orders\r\n";
  const customers = AppState.data.customers || [];
  if (customers.length > 0) {
    customers.forEach(c => {
      const name = String(c.name || "").replace(/"/g, '""');
      const phone = String(c.phone || "").replace(/"/g, '""');
      const email = String(c.email || "").replace(/"/g, '""');
      const addr = String(c.address || "").replace(/"/g, '""');
      const ordCount = c.ordersCount !== undefined ? c.ordersCount : (AppState.data.orders || []).filter(o => (o.customerName || "").toLowerCase() === (c.name || "").toLowerCase()).length;
      csv += `"${name}","${phone}","${email}","${addr}",${ordCount}\r\n`;
    });
  } else {
    csv += "No customers recorded.\r\n";
  }

  // 6. VENDORS DIRECTORY
  csv += "\r\n=== VENDORS DIRECTORY ===\r\n";
  csv += "Vendor Name,Category,Phone,Contact Person,Notes\r\n";
  const vendors = AppState.data.vendors || [];
  if (vendors.length > 0) {
    vendors.forEach(v => {
      const name = String(v.name || "").replace(/"/g, '""');
      const cat = String(v.category || "").replace(/"/g, '""');
      const phone = String(v.phone || "").replace(/"/g, '""');
      const contact = String(v.contactPerson || "").replace(/"/g, '""');
      const notes = String(v.notes || "").replace(/"/g, '""');
      csv += `"${name}","${cat}","${phone}","${contact}","${notes}"\r\n`;
    });
  } else {
    csv += "No vendors recorded.\r\n";
  }

  try {
    const todayStr = new Date().toISOString().split("T")[0];
    const filename = `BRC-Inventory-Full-Ledger-${todayStr}.csv`;
    const base64Csv = btoa(unescape(encodeURIComponent(csv)));
    if (window.AndroidNative && typeof window.AndroidNative.saveCsvFile === "function") {
      window.AndroidNative.saveCsvFile(base64Csv, filename);
    } else {
      const dataUrl = `data:text/csv;base64,${base64Csv}`;
      const a = document.createElement("a");
      a.href = dataUrl;
      a.download = filename;
      a.click();
    }
    showSuccessModal("CSV Exported!", "Formatted Ledger CSV saved to Downloads folder.");
  } catch(e) {
    showNativeToast("Error exporting CSV: " + e.message);
  }
}

function loadDemoData() {
  triggerHaptic();
  AppState.data = JSON.parse(JSON.stringify(DEFAULT_DATA));
  saveData();
  renderActiveScreen();
  syncProfileUI();
  syncRemindersUI();
  syncSecurityUI();
  syncBackupUI();
  closeSettingsPage();
  showSuccessModal("Demo Data Loaded!", "Sample records populated successfully.");
}

function showSuccessModal(title = "Action Completed!", sub = "Your records have been updated successfully.") {
  const t = document.getElementById("successTitle");
  const s = document.getElementById("successSub");
  if (t) t.textContent = title;
  if (s) s.textContent = sub;
  openModal("successDialog");
  setTimeout(() => {
    closeModal("successDialog");
  }, 1800);
}
window.showSuccessModal = showSuccessModal;

// =============================================================
// PIN LOCK & BIOMETRIC AUTHENTICATION LOGIC (Exact FinInsights)
// =============================================================

let setupPinStep = 1;
let setupPinFirstPass = "";
let setupPinSecondPass = "";
let isEnablingBioViaPinSetup = false;
let enteredPin = "";

function updatePinDisplay() {
  const dots = document.querySelectorAll("#pinDisplayRow .pin-dot");
  dots.forEach((dot, idx) => {
    dot.classList.toggle("filled", idx < enteredPin.length);
  });
}

function updateSetupPinDisplay() {
  const curVal = setupPinStep === 1 ? setupPinFirstPass : setupPinSecondPass;
  const dots = document.querySelectorAll("#setupPinDisplayRow .pin-dot");
  dots.forEach((dot, idx) => {
    dot.classList.toggle("filled", idx < curVal.length);
  });
}

function resetSetupPinForm() {
  setupPinStep = 1;
  setupPinFirstPass = "";
  setupPinSecondPass = "";
  const subtitle = document.getElementById("setupPinSubTitle");
  if (subtitle) subtitle.textContent = "Enter 4-digit PIN for BRC Inventory";
  updateSetupPinDisplay();
}

function closePasscodeSetupDialog() {
  closeModal("passcodeSetupDialog");
  const sec = AppState.data.settings?.security || {};
  if (!sec.pin) {
    const pToggle = document.getElementById("passcodeToggle");
    if (pToggle) pToggle.checked = false;
    const bToggle = document.getElementById("bioToggle");
    if (bToggle) bToggle.checked = false;
  }
  isEnablingBioViaPinSetup = false;
  resetSetupPinForm();
}
window.closePasscodeSetupDialog = closePasscodeSetupDialog;

function verifyUnlockPin() {
  const sec = AppState.data.settings?.security || {};
  const expected = sec.pin || "1234";
  if (enteredPin === expected) {
    document.body.classList.remove("app-locked");
    const ls = document.getElementById("lockScreen");
    if (ls) ls.classList.add("hidden");
    enteredPin = "";
    updatePinDisplay();
    showNativeToast("App unlocked.");
  } else {
    showNativeToast("Incorrect PIN. Try again.");
    enteredPin = "";
    updatePinDisplay();
  }
}

function showLockScreenView(mode) {
  const ls = document.getElementById("lockScreen");
  const bioView = document.getElementById("lockBioView");
  const pinView = document.getElementById("lockPinView");
  const bioBtnOnPin = document.getElementById("unlockBioBtn");
  const sec = AppState.data.settings?.security || {};

  if (mode === "pin") {
    if (ls) {
      ls.classList.remove("bio-prompting");
      ls.classList.add("show-passcode-mode");
    }
    if (bioView) bioView.style.display = "none";
    if (pinView) pinView.style.display = "flex";
    if (bioBtnOnPin) bioBtnOnPin.style.display = sec.bioEnabled ? "block" : "none";
  } else {
    // Biometric mode: strictly hide passcode popup and keypad, hide card while native prompt is active
    if (ls) {
      ls.classList.add("bio-prompting");
      ls.classList.remove("show-passcode-mode");
    }
    if (pinView) pinView.style.display = "none";
    if (bioView) bioView.style.display = "flex";
  }
}
window.showPasscodeLoginView = function() {
  showLockScreenView("pin");
};

function unlockAppWithBiometrics() {
  document.body.classList.remove("app-locked");
  const ls = document.getElementById("lockScreen");
  if (ls) {
    ls.classList.add("hidden");
    ls.classList.remove("bio-prompting");
    ls.classList.remove("show-passcode-mode");
  }
  enteredPin = "";
  updatePinDisplay();
  showNativeToast("App unlocked via Biometrics.");
}
window.unlockAppWithBiometrics = unlockAppWithBiometrics;

function onBiometricFailed() {
  // Biometric cancelled or not recognized: remain on clean biometric view, never show passcode keypad
  const sec = AppState.data.settings?.security || {};
  if (!sec.bioEnabled) return;
  document.body.classList.add("app-locked");
  const ls = document.getElementById("lockScreen");
  if (ls) {
    ls.classList.remove("hidden");
    ls.classList.remove("bio-prompting");
    ls.classList.remove("show-passcode-mode");
  }
  const pinView = document.getElementById("lockPinView");
  const bioView = document.getElementById("lockBioView");
  if (pinView) pinView.style.display = "none";
  if (bioView) bioView.style.display = "flex";
}
window.onBiometricFailed = onBiometricFailed;

window.onBiometricFailedSoft = function() {
  showNativeToast("Fingerprint not recognized. Tap sensor to retry.");
};

function requestBiometricUnlock() {
  document.body.classList.add("app-locked");
  showLockScreenView("bio");
  if (window.AndroidNative && window.AndroidNative.isWebEnvironment) {
    const ls = document.getElementById("lockScreen");
    if (ls) ls.classList.remove("bio-prompting");
  } else if (window.AndroidNative && typeof window.AndroidNative.requestBiometricPrompt === "function") {
    window.AndroidNative.requestBiometricPrompt();
  }
}
window.requestBiometricUnlock = requestBiometricUnlock;

function checkAppLockOnStartup() {
  const sec = AppState.data.settings?.security || {};
  if (sec.enabled && sec.pin) {
    document.body.classList.add("app-locked");
    const ls = document.getElementById("lockScreen");
    if (ls) ls.classList.remove("hidden");
    if (sec.bioEnabled) {
      showLockScreenView("bio");
      requestBiometricUnlock();
    } else {
      showLockScreenView("pin");
    }
  } else {
    document.body.classList.remove("app-locked");
    const ls = document.getElementById("lockScreen");
    if (ls) ls.classList.add("hidden");
  }
}

// =============================================================
// BACKUP & RESTORE LOGIC (Exact FinInsights)
// =============================================================

function syncBackupUI() {
  const lastTime = AppState.data.settings?.lastBackupTime || localStorage.getItem("brc_last_backup_time") || "Today, 08:54 AM";
  const sub = document.getElementById("lastBackupTimeText");
  if (sub) sub.textContent = `Last backup: ${lastTime}`;
  const cardSub = document.getElementById("backupSubtitleLabel");
  if (cardSub) cardSub.textContent = `Cloud storage & local JSON backup · ${lastTime}`;

  const gdrive = AppState.data.settings?.gdriveAccount;
  const gdriveText = document.getElementById("gdriveStatusText");
  const gdriveBadge = document.getElementById("gdriveStatusBadge");
  const discWrap = document.getElementById("googleDisconnectWrap");
  if (gdrive) {
    if (gdriveText) gdriveText.textContent = `Connected: ${gdrive}`;
    if (gdriveBadge) {
      gdriveBadge.textContent = "✓";
      gdriveBadge.style.background = "rgba(16,185,129,0.14)";
      gdriveBadge.style.color = "#10b981";
    }
    if (discWrap) discWrap.style.display = "block";
  } else {
    if (gdriveText) gdriveText.textContent = "Auto-sync Ready · Tap to connect";
    if (gdriveBadge) {
      gdriveBadge.textContent = "+";
      gdriveBadge.style.background = "var(--surface2)";
      gdriveBadge.style.color = "var(--muted)";
    }
    if (discWrap) discWrap.style.display = "none";
  }
}

function handleBackupNow() {
  triggerHaptic();
  const title = document.getElementById("backupProgressTitle");
  const sub = document.getElementById("backupProgressSub");
  if (title) title.textContent = "Backing up Data...";
  if (sub) sub.textContent = "Safely saving records to Cloudflare D1 & local storage.";
  openModal("backupProgressModal");

  setTimeout(async () => {
    let formattedNow = new Date().toLocaleString([], { day: '2-digit', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' });
    let detailMsg = "Database records backed up successfully.";

    if (CloudD1Sync.available) {
      const synced = await pushStateToCloudD1({ force: true });
      if (synced) {
        detailMsg = "Synced all records to Cloudflare D1 Database & local storage.";
      }
    }

    if (window.AndroidNative && typeof window.AndroidNative.storeBackendBackup === "function") {
      try {
        const jsonStr = JSON.stringify(AppState.data, null, 2);
        const resRaw = window.AndroidNative.storeBackendBackup(jsonStr);
        const res = JSON.parse(resRaw);
        if (res.success) {
          if (res.formattedDate) formattedNow = res.formattedDate;
          detailMsg = `Backup saved in backend storage (${res.fileSize || "OK"}).`;
        }
      } catch (err) {
        console.warn("Backend backup error", err);
      }
    }

    AppState.data.settings = AppState.data.settings || {};
    AppState.data.settings.lastBackupTime = formattedNow;
    localStorage.setItem("brc_last_backup_time", formattedNow);
    saveData();
    syncBackupUI();
    closeModal("backupProgressModal");
    showSuccessModal("Backup Complete!", detailMsg);
  }, 900);
}

function handleLocalExportBackup() {
  triggerHaptic();
  try {
    const jsonStr = JSON.stringify(AppState.data, null, 2);
    const todayStr = new Date().toISOString().split("T")[0];
    const filename = `BRC-Inventory-Backup-${todayStr}.json`;

    if (window.AndroidNative && typeof window.AndroidNative.storeBackendBackup === "function") {
      try {
        window.AndroidNative.storeBackendBackup(jsonStr);
      } catch (err) {
        console.warn("storeBackendBackup on export error", err);
      }
    }

    if (window.AndroidNative && typeof window.AndroidNative.saveJsonBackup === "function") {
      const b64 = btoa(unescape(encodeURIComponent(jsonStr)));
      window.AndroidNative.saveJsonBackup(b64, filename);
    } else if (window.AndroidNative && typeof window.AndroidNative.saveCsvFile === "function") {
      const b64 = btoa(unescape(encodeURIComponent(jsonStr)));
      window.AndroidNative.saveCsvFile(b64, filename);
    } else {
      const blob = new Blob([jsonStr], { type: "application/json" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = filename;
      a.click();
      URL.revokeObjectURL(url);
    }
    closeModal("backupRestoreDialog");
    showSuccessModal("Backup Exported!", "JSON backup file saved to device.");
  } catch(e) {
    showNativeToast("Error exporting backup: " + e.message);
  }
}

function applyRestoredData(jsonStringOrObj) {
  try {
    const parsed = typeof jsonStringOrObj === "string" ? JSON.parse(jsonStringOrObj) : jsonStringOrObj;
    if (parsed && (Array.isArray(parsed.orders) || Array.isArray(parsed.dishes) || parsed.profile)) {
      AppState.data = parsed;
      saveData();
      renderActiveScreen();
      syncProfileUI();
      syncRemindersUI();
      syncSecurityUI();
      syncBackupUI();
      closeModal("backupRestoreDialog");
      showSuccessModal("Backup Restored!", "Your data has been restored successfully.");
    } else {
      showNativeToast("Invalid backup file format.");
    }
  } catch(err) {
    showNativeToast("Failed to parse backup JSON file: " + err.message);
  }
}
window.applyRestoredData = applyRestoredData;
window.onNativeBackupFileLoaded = function(jsonString) {
  applyRestoredData(jsonString);
};

function handleLocalImportBackup(e) {
  const file = e.target.files && e.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = function(ev) {
    applyRestoredData(ev.target.result);
  };
  reader.readAsText(file);
}

// =============================================================
// MODALS LOGIC (Scroll Locking & Native Hierarchy)
// =============================================================

let openModalsStack = [];

function openModal(modalId) {
  triggerHaptic();
  const modal = document.getElementById(modalId);
  const backdrop = document.getElementById("modalBackdrop");
  if (modal) {
    if (modal._closeTimer) {
      clearTimeout(modal._closeTimer);
      modal._closeTimer = null;
    }
    if (!openModalsStack.includes(modalId)) {
      openModalsStack.push(modalId);
    }
    modal.classList.remove("closing");
    modal.style.display = "flex";
    modal.classList.add("open");

    // Lock background screen from scrolling on user touch
    document.body.classList.add("has-open-dialog");
    document.documentElement.classList.add("has-open-dialog");

    if (backdrop) {
      if (backdrop._closeTimer) {
        clearTimeout(backdrop._closeTimer);
        backdrop._closeTimer = null;
      }
      backdrop.classList.remove("closing");
      backdrop.style.display = "block";
      const style = window.getComputedStyle(modal);
      const z = parseInt(style.zIndex, 10);
      if (!isNaN(z) && z > 10) {
        backdrop.style.zIndex = Math.max(9995, z - 1);
      } else {
        backdrop.style.zIndex = 9995;
      }
    }
    AppState.activeModal = modalId;
  }
}

function closeModal(modalId) {
  triggerHaptic();
  const modal = document.getElementById(modalId);
  if (modal) {
    if (modal._closeTimer) {
      clearTimeout(modal._closeTimer);
      modal._closeTimer = null;
    }
    const isVisible = modal.style.display !== "none" && (modal.classList.contains("open") || modal.style.display !== "");
    modal.classList.remove("open");
    if (isVisible) {
      modal.classList.add("closing");
      modal._closeTimer = setTimeout(() => {
        modal.classList.remove("closing");
        modal.style.display = "none";
        modal._closeTimer = null;
      }, 190);
    } else {
      modal.classList.remove("closing");
      modal.style.display = "none";
    }
  }
  openModalsStack = openModalsStack.filter(id => id !== modalId);
  const backdrop = document.getElementById("modalBackdrop");
  if (openModalsStack.length > 0) {
    const topModalId = openModalsStack[openModalsStack.length - 1];
    const topModal = document.getElementById(topModalId);
    if (topModal && backdrop) {
      const style = window.getComputedStyle(topModal);
      const z = parseInt(style.zIndex, 10);
      if (!isNaN(z) && z > 10) {
        backdrop.style.zIndex = Math.max(9995, z - 1);
      }
    }
    AppState.activeModal = topModalId;
  } else {
    if (backdrop) {
      if (backdrop._closeTimer) {
        clearTimeout(backdrop._closeTimer);
        backdrop._closeTimer = null;
      }
      backdrop.classList.add("closing");
      backdrop._closeTimer = setTimeout(() => {
        backdrop.classList.remove("closing");
        backdrop.style.display = "none";
        backdrop._closeTimer = null;
      }, 190);
    }
    document.body.classList.remove("has-open-dialog");
    document.documentElement.classList.remove("has-open-dialog");
    AppState.activeModal = null;
  }
}

function closeAllModals() {
  if (AppState.activeModal) {
    closeModal(AppState.activeModal);
  }
}

function handleOrderModalClose() {
  triggerHaptic();
  closeModal("orderModal");
  if (AppState.editReturnToDetailOrder) {
    const returnOrder = AppState.editReturnToDetailOrder;
    AppState.editReturnToDetailOrder = null;
    openRecordDetailModal(returnOrder);
  }
}

function handleEntityModalClose(modalId) {
  triggerHaptic();
  closeModal(modalId);
  if (AppState.editReturnEntityView) {
    const ret = AppState.editReturnEntityView;
    AppState.editReturnEntityView = null;
    openEntityViewModal(ret.type, ret.id, ret.colorClass);
  }
}

window.handleOrderModalClose = handleOrderModalClose;
window.handleEntityModalClose = handleEntityModalClose;
window.openModal = openModal;
window.closeModal = closeModal;
window.closeAllModals = closeAllModals;
window.switchTab = switchTab;
window.openInventoryModal = openInventoryModal;

// Android Hardware / Gesture Back Button
window.onAndroidBackPressed = function() {
  // 1. Any dropdown menu open or backdrop active
  const openMenus = Array.from(document.querySelectorAll(".filter-select-menu")).filter(m => m.style.display === "block");
  const globalDropBackdrop = document.getElementById("globalDropdownBackdrop");
  if (openMenus.length > 0 || (globalDropBackdrop && globalDropBackdrop.style.display === "block")) {
    closeAllFilterMenus();
    return true;
  }

  // 2. Sub-modals & dialogs
  const addPaymentModal = document.getElementById("addPaymentModal");
  if (addPaymentModal && (addPaymentModal.classList.contains("open") || (addPaymentModal.style.display !== "none" && addPaymentModal.style.display !== ""))) {
    closeModal("addPaymentModal");
    return true;
  }

  const shareConfirmModal = document.getElementById("shareConfirmModal");
  if (shareConfirmModal && (shareConfirmModal.classList.contains("open") || (shareConfirmModal.style.display !== "none" && shareConfirmModal.style.display !== ""))) {
    closeModal("shareConfirmModal");
    return true;
  }

  const deleteConfirm = document.getElementById("deleteOrderConfirmModal");
  if (deleteConfirm && deleteConfirm.style.display !== "none" && deleteConfirm.style.display !== "") {
    closeModal("deleteOrderConfirmModal");
    return true;
  }

  const vendorShareModal = document.getElementById("vendorSharePdfModal");
  if (vendorShareModal && vendorShareModal.style.display !== "none" && vendorShareModal.style.display !== "") {
    closeModal("vendorSharePdfModal");
    return true;
  }

  const transportApps = document.getElementById("transportAppsModal");
  if (transportApps && transportApps.style.display !== "none" && transportApps.style.display !== "") {
    closeModal("transportAppsModal");
    return true;
  }

  const orderHist = document.getElementById("orderHistoryModal");
  if (orderHist && (orderHist.classList.contains("open") || AppState.activeModal === "orderHistoryModal")) {
    closeModal("orderHistoryModal");
    return true;
  }

  const manageVessels = document.getElementById("manageVesselsModal");
  if (manageVessels && (manageVessels.classList.contains("open") || AppState.activeModal === "manageVesselsModal")) {
    closeModal("manageVesselsModal");
    return true;
  }

  const entityViewModal = document.getElementById("entityViewModal");
  if (entityViewModal && (entityViewModal.classList.contains("open") || AppState.activeModal === "entityViewModal")) {
    closeModal("entityViewModal");
    return true;
  }

  for (const emId of ["inventoryModal", "vendorModal", "customerModal"]) {
    const em = document.getElementById(emId);
    if (em && (em.classList.contains("open") || AppState.activeModal === emId)) {
      handleEntityModalClose(emId);
      return true;
    }
  }

  const manageDishes = document.getElementById("manageDishesModal");
  if (manageDishes && (manageDishes.classList.contains("open") || AppState.activeModal === "manageDishesModal")) {
    closeModal("manageDishesModal");
    return true;
  }

  const customMenuViewModal = document.getElementById("customMenuViewModal");
  if (customMenuViewModal && (customMenuViewModal.classList.contains("open") || AppState.activeModal === "customMenuViewModal")) {
    closeModal("customMenuViewModal");
    return true;
  }

  const customMenuModal = document.getElementById("customMenuModal");
  if (customMenuModal && (customMenuModal.classList.contains("open") || AppState.activeModal === "customMenuModal")) {
    closeModal("customMenuModal");
    return true;
  }

  // 3. Map Picker modal open
  const mapModal = document.getElementById("venueMapModal");
  if (mapModal && (mapModal.classList.contains("open") || mapModal.style.display === "block" || AppState.activeModal === "venueMapModal")) {
    closeModal("venueMapModal");
    return true;
  }

  // 4. Calendar & Time Picker modal open
  const calModal = document.getElementById("calendarDateTimePickerModal") || document.getElementById("calendarModal");
  if (calModal && (calModal.classList.contains("open") || AppState.activeModal === "calendarDateTimePickerModal" || AppState.activeModal === "calendarModal")) {
    closeModal(calModal.id);
    return true;
  }

  // 5. View Menu (Step 3: Work Order sheet) open -> Go back to Step 2 (Raw materials)
  const viewMenuModal = document.getElementById("viewMenuModal");
  if (viewMenuModal && (viewMenuModal.classList.contains("open") || AppState.activeModal === "viewMenuModal")) {
    closeModal("viewMenuModal");
    openModal("menuItemsModal");
    if (typeof setWizardStep === "function") setWizardStep(2);
    return true;
  }

  // 6. Menu Items Wizard modal open
  const menuItemsModal = document.getElementById("menuItemsModal");
  if (menuItemsModal && (menuItemsModal.classList.contains("open") || AppState.activeModal === "menuItemsModal")) {
    if (typeof currentWizardStep !== "undefined" && currentWizardStep === 2) {
      if (typeof setWizardStep === "function") setWizardStep(1);
      return true;
    } else {
      closeModal("menuItemsModal");
      return true;
    }
  }

  // 7. Record Details modal open -> Go back to Overview tab if in sub-tab, else close modal
  const recordModal = document.getElementById("recordDetailsModal");
  if (recordModal && (recordModal.classList.contains("open") || AppState.activeModal === "recordDetailsModal")) {
    if (AppState.detailActiveTab && AppState.detailActiveTab !== "overview") {
      setDetailActiveTab("overview");
      return true;
    }
    closeModal("recordDetailsModal");
    return true;
  }

  // 8. Statement modal open
  const stmtModal = document.getElementById("statementModal");
  if (stmtModal && (stmtModal.classList.contains("open") || AppState.activeModal === "statementModal")) {
    closeModal("statementModal");
    return true;
  }

  // 9. Order Form modal open
  const orderModal = document.getElementById("orderModal");
  if (orderModal && (orderModal.classList.contains("open") || AppState.activeModal === "orderModal")) {
    handleOrderModalClose();
    return true;
  }

  // 10. Any other active modal
  if (AppState.activeModal) {
    closeModal(AppState.activeModal);
    return true;
  }

  // 11. Settings open
  if (AppState.isSettingsOpen) {
    closeSettingsPage();
    return true;
  }

  // 12. Other tabs open -> Go to landing tab (orders)
  if (AppState.activeTab !== "orders") {
    switchTab("orders");
    return true;
  }

  // 13. Landing screen -> return false to let Android OS exit/minimize the app
  if (window.AndroidNative && typeof window.AndroidNative.closeApp === "function") {
    window.AndroidNative.closeApp();
  }
  return false;
};

// =============================================================
// CRUD FORMS
// =============================================================

// Menu Items & Calendar State (Top-level scope)
let currentOrderItems = [];
let calendarSelectedDate = new Date();
let calendarViewYear = calendarSelectedDate.getFullYear();
let calendarViewMonth = calendarSelectedDate.getMonth();
let calendarSelectedTime = "12:30 PM";

const CALENDAR_MONTH_NAMES = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December"
];
const CALENDAR_MONTH_NAMES_SHORT = [
  "Jan", "Feb", "Mar", "Apr", "May", "Jun",
  "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"
];

function formatCalendarDate(d) {
  if (!d || !(d instanceof Date) || isNaN(d.getTime())) return "";
  const day = d.getDate();
  const m = CALENDAR_MONTH_NAMES_SHORT[d.getMonth()];
  const y = d.getFullYear();
  return `${day} ${m} ${y}`;
}

function formatCalendarDateISO(d) {
  if (!d || !(d instanceof Date) || isNaN(d.getTime())) return "";
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

function parseISODate(str) {
  if (!str) return new Date();
  const parts = str.split("-");
  if (parts.length === 3) {
    const y = parseInt(parts[0], 10);
    const m = parseInt(parts[1], 10) - 1;
    const d = parseInt(parts[2], 10);
    const dt = new Date(y, m, d);
    if (!isNaN(dt.getTime())) return dt;
  }
  const dt = new Date(str);
  return isNaN(dt.getTime()) ? new Date() : dt;
}

function setCalendarDateTime(dateStr, timeStr) {
  const d = parseISODate(dateStr);
  calendarSelectedDate = d;
  calendarViewYear = d.getFullYear();
  calendarViewMonth = d.getMonth();
  calendarSelectedTime = timeStr || "12:30 PM";

  const dateInput = document.getElementById("orderEventDate");
  const timeInput = document.getElementById("orderDeliveryTime");
  const displayDate = document.getElementById("dtpDisplayDate");
  const displayTime = document.getElementById("dtpDisplayTime");

  if (dateInput) dateInput.value = formatCalendarDateISO(d);
  if (timeInput) timeInput.value = calendarSelectedTime;
  if (displayDate) displayDate.textContent = formatCalendarDate(d);
  if (displayTime) displayTime.textContent = `${calendarSelectedTime} (Serving Time)`;
}

function updateOrderFormMenuPreview() {
  const chipsContainer = document.getElementById("selectedMenuItemsChips");
  const hiddenInput = document.getElementById("orderMenuItems");
  const viewBtnLabel = document.getElementById("viewMenuBtnLabel");

  if (viewBtnLabel) {
    viewBtnLabel.textContent = `View Menu (${currentOrderItems.length})`;
  }

  if (hiddenInput) {
    hiddenInput.value = currentOrderItems.map(i => `${i.name}${i.quantity ? ' (' + i.quantity + ')' : ''}`).join(", ");
  }

  if (chipsContainer) {
    chipsContainer.innerHTML = "";
    currentOrderItems.forEach(item => {
      const chip = document.createElement("span");
      chip.className = "selected-menu-item-chip";
      const isRaw = item.type === "raw";
      chip.innerHTML = `
        <span>${isRaw ? '📦 ' : ''}${escapeHtml(item.name)}${item.quantity ? ` <small style="opacity:0.8;font-weight:700;">· ${escapeHtml(item.quantity)}</small>` : ''}</span>
        <button type="button" class="chip-del-btn" title="Remove">&times;</button>
      `;
      chip.querySelector(".chip-del-btn").addEventListener("click", (e) => {
        e.stopPropagation();
        triggerHaptic();
        currentOrderItems = currentOrderItems.filter(i => i !== item);
        updateOrderFormMenuPreview();
      });
      chipsContainer.appendChild(chip);
    });
  }
}

// Backwards compatibility alias
const updateMenuItemsChipsAndTextarea = updateOrderFormMenuPreview;

function setCustomDropdown(fieldId, value) {
  if (fieldId === "inventoryUnit") {
    if (value === "L") value = "Ltr";
    if (value === "g") value = "gms";
  }
  const hiddenInput = document.getElementById(fieldId);
  const labelEl = document.getElementById(`${fieldId}Label`);
  const menuEl = document.getElementById(`${fieldId}Menu`);
  if (!hiddenInput) return;

  hiddenInput.value = value;
  if (menuEl) {
    let matchedLabel = value;
    menuEl.querySelectorAll(".filter-menu-item").forEach(item => {
      const isMatch = item.dataset.val === value || item.textContent.trim() === value;
      item.classList.toggle("active", isMatch);
      if (isMatch) matchedLabel = item.dataset.label || item.textContent.trim();
    });
    if (labelEl) labelEl.textContent = matchedLabel;
  } else if (labelEl) {
    labelEl.textContent = value;
  }
}

function setOrderFormDropdown(fieldId, value) {
  setCustomDropdown(fieldId, value);
}

function openOrderModal(orderId = null) {
  document.getElementById("orderForm").reset();
  const title = document.getElementById("orderModalTitle");

  if (orderId) {
    const o = AppState.data.orders.find(item => item.id === orderId);
    if (!o) return;
    title.textContent = "Edit Catering Order";
    document.getElementById("orderId").value = o.id;
    document.getElementById("orderCustomerName").value = o.customerName || "";
    document.getElementById("orderCustomerPhone").value = o.customerPhone || "";
    setOrderFormDropdown("orderEventType", o.eventType || "Wedding");
    setCalendarDateTime(o.eventDate, o.deliveryTime || "12:30 PM");
    setOrderFormDropdown("orderEventMeal", o.eventMeal || "Lunch");
    document.getElementById("orderGuestCount").value = o.guestCount || "";
    setOrderFormDropdown("orderStatus", (o.status === "New / Booked" ? "Booked" : (o.status || "Booked")));
    document.getElementById("orderVenue").value = o.venue || "";
    document.getElementById("orderTotalAmount").value = formatINR(o.totalAmount || 0);
    document.getElementById("orderAdvancePaid").value = formatINR(o.advancePaid || 0);
    const balVal = formatINR(o.balanceDue || Math.max(0, (o.totalAmount || 0) - (o.advancePaid || 0)));
    document.getElementById("orderBalanceDue").value = balVal;
    const balDisp = document.getElementById("orderBalanceDueDisplay");
    if (balDisp) balDisp.textContent = "₹" + balVal;

    // Catering notes (independent free text)
    document.getElementById("orderCateringNotes").value = o.cateringNotes || o.notes || "";

    // Items list
    if (o.itemsList && Array.isArray(o.itemsList)) {
      currentOrderItems = JSON.parse(JSON.stringify(o.itemsList));
    } else if (o.menuItems) {
      currentOrderItems = o.menuItems.split(",").map((s, idx) => {
        const trimmed = s.trim();
        const match = trimmed.match(/^(.*?)(?:\((.*?)\))?$/);
        const name = (match ? match[1] : trimmed).trim();
        const qty = (match && match[2]) ? match[2].trim() : (o.guestCount ? `${o.guestCount} pax` : "250 pax");
        return {
          id: "item_" + Date.now() + "_" + idx,
          name: name,
          type: "dish",
          category: "Menu Dish",
          quantity: qty
        };
      }).filter(i => Boolean(i.name));
    } else {
      currentOrderItems = [];
    }
    updateOrderFormMenuPreview();
  } else {
    AppState.editReturnToDetailOrder = null;
    title.textContent = "New Catering Order";
    document.getElementById("orderId").value = "";
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    setCalendarDateTime(formatCalendarDateISO(tomorrow), "12:30 PM");
    document.getElementById("orderTotalAmount").value = "0.00";
    document.getElementById("orderAdvancePaid").value = "0.00";
    document.getElementById("orderBalanceDue").value = "0.00";
    const balDisp = document.getElementById("orderBalanceDueDisplay");
    if (balDisp) balDisp.textContent = "₹0.00";
    setOrderFormDropdown("orderEventType", "Wedding");
    setOrderFormDropdown("orderEventMeal", "Lunch");
    setOrderFormDropdown("orderStatus", "Booked");
    document.getElementById("orderCateringNotes").value = "";
    currentOrderItems = [];
    updateOrderFormMenuPreview();
  }

  const totalIn = document.getElementById("orderTotalAmount");
  const advIn = document.getElementById("orderAdvancePaid");
  const balIn = document.getElementById("orderBalanceDue");

  function recalcBalance() {
    const tot = parseINR(totalIn.value);
    const adv = parseINR(advIn.value);
    const bal = Math.max(0, tot - adv);
    const balFormatted = formatINR(bal);
    if (balIn) balIn.value = balFormatted;
    const balDisp = document.getElementById("orderBalanceDueDisplay");
    if (balDisp) balDisp.textContent = "₹" + balFormatted;
  }
  totalIn.oninput = recalcBalance;
  advIn.oninput = recalcBalance;

  totalIn.onblur = function() {
    if (totalIn.value.trim()) totalIn.value = formatINR(parseINR(totalIn.value));
    recalcBalance();
  };
  advIn.onblur = function() {
    if (advIn.value.trim()) advIn.value = formatINR(parseINR(advIn.value));
    recalcBalance();
  };
  totalIn.onfocus = function() {
    const raw = parseINR(totalIn.value);
    totalIn.value = raw > 0 ? String(raw) : "";
  };
  advIn.onfocus = function() {
    const raw = parseINR(advIn.value);
    advIn.value = raw > 0 ? String(raw) : "";
  };

  openModal("orderModal");
}

document.getElementById("orderForm").onsubmit = function(e) {
  e.preventDefault();
  triggerHaptic();

  const id = document.getElementById("orderId").value;
  const custName = document.getElementById("orderCustomerName").value.trim();
  const eventDate = document.getElementById("orderEventDate").value;
  const total = parseINR(document.getElementById("orderTotalAmount").value);
  const advance = parseINR(document.getElementById("orderAdvancePaid").value);
  const eventType = document.getElementById("orderEventType").value;
  const eventMeal = document.getElementById("orderEventMeal").value;
  const cateringNotes = document.getElementById("orderCateringNotes").value.trim();

  const existingOrder = AppState.data.orders.find(o => o.id === id);
  const orderNumber = existingOrder ? existingOrder.orderNumber : generateOrderNumber(custName, eventDate, AppState.data.orders.length + 1);

  const menuSummary = currentOrderItems.map(i => `${i.name}${i.quantity ? ' (' + i.quantity + ')' : ''}`).join(", ");

  const newOrder = {
    id: id || ("ord_" + Date.now()),
    orderNumber: orderNumber,
    customerName: custName,
    customerPhone: document.getElementById("orderCustomerPhone").value.trim(),
    category: eventType,
    eventType: eventType,
    eventDate: eventDate,
    eventMeal: eventMeal,
    deliveryTime: document.getElementById("orderDeliveryTime").value.trim() || "12:30 PM",
    guestCount: Number(document.getElementById("orderGuestCount").value) || 0,
    status: document.getElementById("orderStatus").value,
    venue: document.getElementById("orderVenue").value.trim(),
    totalAmount: total,
    advancePaid: advance,
    balanceDue: Math.max(0, total - advance),
    direction: "owedToMe",
    itemsList: currentOrderItems,
    menuItems: menuSummary,
    cateringNotes: cateringNotes,
    notes: cateringNotes || `${eventType} · ${eventMeal}`,
    createdAt: existingOrder ? existingOrder.createdAt : new Date().toISOString()
  };

  const existingIdx = AppState.data.orders.findIndex(o => String(o.id) === String(id));
  if (existingIdx >= 0) {
    const existing = AppState.data.orders[existingIdx];
    const updated = {
      ...existing,
      ...newOrder,
      history: Array.isArray(existing.history) ? existing.history : []
    };
    logOrderAction(updated, "Order Details Updated", `Details updated (${updated.guestCount} Pax · ${formatCurrency(updated.totalAmount)})`);
    AppState.data.orders[existingIdx] = updated;
    showNativeToast("Order updated!");
  } else {
    logOrderAction(newOrder, "Order Created", `Booked #${newOrder.orderNumber} for ${newOrder.customerName} (${newOrder.guestCount} Pax)`);
    AppState.data.orders.unshift(newOrder);
    showNativeToast(`Order #${orderNumber} booked!`);
  }

  saveData();
  closeModal("orderModal");
  renderActiveScreen();

  if (AppState.editReturnToDetailOrder) {
    const updatedOrder = AppState.data.orders.find(o => o.id === AppState.editReturnToDetailOrder.id) || newOrder;
    AppState.editReturnToDetailOrder = null;
    openRecordDetailModal(updatedOrder);
  }
};

/** Open View Mode for an Inventory item, Vendor, or Customer with Details on left and Transaction History on right. */
function openEntityViewModal(type, recordId, colorClassOverride = null) {
  triggerHaptic();

  const configs = {
    inventory: {
      listKey: "inventory",
      navTitle: "Inventory Item",
      navSub: "Stock Details & Transaction History",
      confirmTitle: "Delete Inventory Item?",
      openEdit: openInventoryModal,
      txActions: [
        { key: "in", label: "+ Stock In", sign: 1 },
        { key: "out", label: "- Stock Used", sign: -1 }
      ],
      amountPlaceholder(item) { return `Qty (${item.unit || "pcs"})`; },
      applyTx(item, kind, amt, note) {
        const cur = Number(item.quantity) || 0;
        const next = kind === "in" ? cur + amt : Math.max(0, cur - amt);
        item.quantity = Number(next.toFixed(2));
        item.updatedAt = new Date().toISOString();
        const unit = item.unit || "pcs";
        logOrderAction(
          item,
          kind === "in" ? `Stock Added (+${amt} ${unit})` : `Stock Used (-${amt} ${unit})`,
          `${note ? note + " · " : ""}Updated balance: ${item.quantity} ${unit} (Rate: ${formatCurrency(item.unitPrice || 0)}/${unit})`
        );
      },
      ensureHistory(item) {
        if (Array.isArray(item.history) && item.history.length > 0) return;
        const qty = Number(item.quantity) || 0;
        const min = Number(item.minStock) || 0;
        const price = Number(item.unitPrice) || 0;
        const unit = item.unit || "pcs";
        const isLow = qty <= min;
        item.history = [
          {
            id: `tx_inv_stat_${item.id}`,
            title: isLow ? "Low Stock Alert Triggered" : "Stock Level Healthy",
            description: `Current stock: ${qty} ${unit} · Alert threshold: ${min} ${unit}.`,
            time: "Current",
            timestamp: new Date().toISOString()
          },
          {
            id: `tx_inv_val_${item.id}`,
            title: "Opening Stock Valuation",
            description: `${qty} ${unit} × ${formatCurrency(price)}/${unit} = ${formatCurrency(qty * price)} total value.`,
            time: item.updatedAt ? formatDateDisplay(item.updatedAt.slice(0, 10)) : "Registered",
            timestamp: item.updatedAt || new Date().toISOString()
          },
          {
            id: `tx_inv_init_${item.id}`,
            title: "Item Registered in Inventory",
            description: `Added "${item.name}" under ${item.category || "Inventory"}.`,
            time: item.updatedAt ? formatDateDisplay(item.updatedAt.slice(0, 10)) : "Registered",
            timestamp: item.updatedAt || new Date().toISOString()
          }
        ];
      },
      buildView(item) {
        const qty = Number(item.quantity) || 0;
        const min = Number(item.minStock) || 0;
        const price = Number(item.unitPrice) || 0;
        const unit = item.unit || "pcs";
        const isLow = qty <= min;
        return {
          title: item.name || "Item",
          subtitle: item.category || "Inventory",
          badgeText: isLow ? "Low Stock" : "In Stock",
          badgeClass: isLow ? "red" : "green",
          avatarClass: isLow ? "color-rose" : "color-teal",
          fields: [
            { label: "Category", value: item.category || "—" },
            { label: "Unit of Measure", value: unit },
            { label: "Current Stock", value: `${qty} ${unit}` },
            { label: "Low Stock Alert Level", value: `${min} ${unit}` },
            { label: "Cost Price / Unit", value: formatCurrency(price) },
            { label: "Total Valuation", value: formatCurrency(qty * price) },
            { label: "Last Updated", value: item.updatedAt ? formatDateDisplay(item.updatedAt.slice(0, 10)) : "—", fullSpan: true }
          ],
          deleteMsg: `Are you sure you want to delete "${item.name}" from inventory? This cannot be undone.`,
          deleteToast: `Deleted "${item.name}"`
        };
      }
    },
    vendor: {
      listKey: "vendors",
      navTitle: "Vendor Details",
      navSub: "Supplier Details & Transaction History",
      confirmTitle: "Delete Vendor?",
      openEdit: openVendorModal,
      txActions: [
        { key: "paid", label: "Payment Paid", sign: -1 },
        { key: "purchase", label: "+ Bill / Purchase", sign: 1 }
      ],
      amountPlaceholder() { return "Amount (₹)"; },
      applyTx(vendor, kind, amt, note) {
        const cur = Number(vendor.balanceDue) || 0;
        const next = kind === "paid" ? Math.max(0, cur - amt) : cur + amt;
        vendor.balanceDue = Math.round(next);
        vendor.updatedAt = new Date().toISOString();
        logOrderAction(
          vendor,
          kind === "paid" ? `Paid ${formatCurrency(amt)}` : `Purchase Billed ${formatCurrency(amt)}`,
          `${note ? note + " · " : ""}Updated balance due: ${formatCurrency(vendor.balanceDue)}`
        );
      },
      ensureHistory(vendor) {
        ensureVendorHistoryEntries(vendor);
      },
      buildView(vendor) {
        const due = Number(vendor.balanceDue) || 0;
        return {
          title: vendor.name || "Vendor",
          subtitle: vendor.category || "Supplier",
          badgeText: due > 0 ? `Due ${formatCurrency(due)}` : "Cleared",
          badgeClass: due > 0 ? "red" : "green",
          avatarClass: "color-blue",
          fields: [
            { label: "Supplier Category", value: vendor.category || "—" },
            { label: "Contact Person", value: vendor.contactPerson || "—" },
            { label: "Phone Number", value: vendor.phone || "—", isPhone: !!vendor.phone },
            { label: "Balance Due", value: due > 0 ? formatCurrency(due) : "₹0 (Cleared)" },
            { label: "Market Address / Location", value: vendor.address || "Not specified", fullSpan: true },
            { label: "Last Updated", value: vendor.updatedAt ? formatDateDisplay(vendor.updatedAt.slice(0, 10)) : "—", fullSpan: true }
          ],
          deleteMsg: `Are you sure you want to delete vendor "${vendor.name}"? This cannot be undone.`,
          deleteToast: `Deleted vendor "${vendor.name}"`
        };
      }
    },
    customer: {
      listKey: "customers",
      navTitle: "Customer Details",
      navSub: "Client Details & Transaction History",
      confirmTitle: "Delete Customer?",
      openEdit: openCustomerModal,
      txActions: [
        { key: "received", label: "Payment Received", sign: -1 },
        { key: "charge", label: "+ Charge / Order", sign: 1 }
      ],
      amountPlaceholder() { return "Amount (₹)"; },
      applyTx(customer, kind, amt, note) {
        const cur = Number(customer.balance) || 0;
        const next = kind === "received" ? Math.max(0, cur - amt) : cur + amt;
        customer.balance = Math.round(next);
        customer.updatedAt = new Date().toISOString();
        logOrderAction(
          customer,
          kind === "received" ? `Received ${formatCurrency(amt)}` : `Charged ${formatCurrency(amt)}`,
          `${note ? note + " · " : ""}Updated balance: ${formatCurrency(customer.balance)}`
        );
      },
      ensureHistory(customer) {
        if (Array.isArray(customer.history) && customer.history.length > 0) return;
        const entries = [];
        const cName = String(customer.name || "").trim().toLowerCase();
        const cPhone = String(customer.phone || "").replace(/\s+/g, "");
        const relatedOrders = (AppState.data.orders || []).filter(o => {
          const oName = String(o.customerName || "").trim().toLowerCase();
          const oPhone = String(o.customerPhone || "").replace(/\s+/g, "");
          return (cName && oName === cName) || (cPhone && oPhone && oPhone === cPhone);
        });

        relatedOrders.forEach(ord => {
          entries.push({
            id: `tx_cus_ord_${ord.id}`,
            title: `Order #${ord.orderNumber || ""} · ${formatCurrency(ord.totalAmount || 0)}`,
            description: `${ord.eventType || "Catering"} (${ord.status || "Booked"}) · Paid: ${formatCurrency(ord.advancePaid || 0)} · Due: ${formatCurrency(ord.balanceDue || 0)}`,
            time: formatDateDisplay(ord.eventDate),
            timestamp: ord.createdAt || new Date().toISOString()
          });
        });

        const bal = Number(customer.balance) || 0;
        entries.push({
          id: `tx_cus_bal_${customer.id}`,
          title: bal > 0 ? `Open Balance: ${formatCurrency(bal)}` : "Account Cleared",
          description: `Dietary: ${customer.dietary || "Standard"}${customer.address ? " · " + customer.address : ""}`,
          time: "Current",
          timestamp: new Date().toISOString()
        });

        entries.push({
          id: `tx_cus_init_${customer.id}`,
          title: "Customer Profile Created",
          description: `${customer.name} (${customer.phone || "No phone"}) registered.`,
          time: customer.updatedAt ? formatDateDisplay(customer.updatedAt.slice(0, 10)) : "Registered",
          timestamp: customer.updatedAt || new Date().toISOString()
        });

        customer.history = entries;
      },
      buildView(customer) {
        const bal = Number(customer.balance) || 0;
        return {
          title: customer.name || "Customer",
          subtitle: customer.category || "Client",
          badgeText: bal > 0 ? `Owes ${formatCurrency(bal)}` : "Cleared",
          badgeClass: "green",
          avatarClass: "color-purple",
          fields: [
            { label: "Phone Number", value: customer.phone || "—", isPhone: !!customer.phone },
            { label: "Dietary Preference", value: customer.dietary || "Standard" },
            { label: "Balance", value: bal > 0 ? formatCurrency(bal) : "₹0 (Cleared)" },
            { label: "Client Type", value: customer.category || "Client" },
            { label: "Address / Location", value: customer.address || "Not specified", fullSpan: true },
            { label: "Notes & Preferences", value: customer.notes || "No notes added", fullSpan: true }
          ],
          deleteMsg: `Are you sure you want to delete customer "${customer.name}"? This cannot be undone.`,
          deleteToast: `Deleted customer "${customer.name}"`
        };
      }
    }
  };

  const cfg = configs[type];
  if (!cfg) return;

  const list = Array.isArray(AppState.data[cfg.listKey]) ? AppState.data[cfg.listKey] : [];
  const recordIdx = list.findIndex(entry => String(entry.id) === String(recordId));
  const record = recordIdx >= 0 ? list[recordIdx] : null;
  if (!record) return;
  const resolvedAvatarClass = colorClassOverride || getPastelColorClass(Math.max(0, recordIdx));

  if (!Array.isArray(record.history) || record.history.length === 0) {
    cfg.ensureHistory(record);
    saveData();
  }

  const navTitle = document.getElementById("evNavTitle");
  if (navTitle) navTitle.textContent = cfg.navTitle;
  const navSub = document.getElementById("evNavSubtitle");
  if (navSub) navSub.textContent = cfg.navSub;

  function renderViewDetailsPanel() {
    const view = cfg.buildView(record);

    const avatarEl = document.getElementById("evAvatar");
    if (avatarEl) {
      avatarEl.className = `avatar-sq-pastel ${resolvedAvatarClass} ev-avatar`;
      avatarEl.textContent = getSingleInitial(view.title);
    }
    const titleEl = document.getElementById("evTitle");
    if (titleEl) titleEl.textContent = view.title;
    const subEl = document.getElementById("evSubtitle");
    if (subEl) subEl.textContent = view.subtitle;

    const badgeEl = document.getElementById("evBadge");
    if (badgeEl) {
      badgeEl.className = `ev-status-pill ${view.badgeClass || ""}`;
      badgeEl.textContent = view.badgeText;
    }

    const gridEl = document.getElementById("evFieldsGrid");
    if (gridEl) {
      gridEl.innerHTML = view.fields.map(f => {
        const valHtml = f.isPhone
          ? `<a href="tel:${escapeHtml(f.value)}">${escapeHtml(f.value)}</a>`
          : escapeHtml(f.value);
        return `
          <div class="ev-field-card ${f.fullSpan ? "full-span" : ""}">
            <span class="ev-field-label">${escapeHtml(f.label)}</span>
            <span class="ev-field-val">${valHtml}</span>
          </div>
        `;
      }).join("");
    }

    const histSub = document.getElementById("evHistorySubtitle");
    if (histSub) histSub.textContent = `Activity timeline for ${view.title}`;
  }

  function updateEntityHistoryScrollHint() {
    const timelineEl = document.getElementById("evHistoryTimelineList");
    const hintBtn = document.getElementById("evHistoryScrollHint");
    if (!timelineEl || !hintBtn) return;
    const remaining = timelineEl.scrollHeight - timelineEl.clientHeight - timelineEl.scrollTop;
    hintBtn.style.display = remaining > 12 ? "inline-flex" : "none";
  }

  function syncEntityHistoryHeight() {
    const detailsCard = document.getElementById("evDetailsCard");
    const historyCard = document.getElementById("evHistoryCard");
    if (!detailsCard || !historyCard) return;

    if (window.innerWidth >= 820) {
      historyCard.style.height = "";
      historyCard.style.maxHeight = "";
      const targetH = detailsCard.offsetHeight;
      if (targetH > 0) {
        historyCard.style.height = `${targetH}px`;
        historyCard.style.maxHeight = `${targetH}px`;
      }
    } else {
      historyCard.style.height = "";
      historyCard.style.maxHeight = "";
    }
    requestAnimationFrame(updateEntityHistoryScrollHint);
  }

  function renderViewHistoryTimeline() {
    const timelineEl = document.getElementById("evHistoryTimelineList");
    if (!timelineEl) return;
    const entries = Array.isArray(record.history) ? record.history : [];
    if (entries.length === 0) {
      timelineEl.innerHTML = `<p style="font-size:12.5px; color:var(--muted); margin:0;">No transactions recorded yet.</p>`;
      updateEntityHistoryScrollHint();
      return;
    }
    timelineEl.innerHTML = entries.map(entry => `
      <div class="timeline-item">
        <span class="timeline-time">${escapeHtml(entry.time || formatDateDisplay(entry.timestamp))}</span>
        <span class="timeline-title">${escapeHtml(entry.title)}</span>
        <span class="timeline-desc">${escapeHtml(entry.description)}</span>
      </div>
    `).join("");
    timelineEl.scrollTop = 0;
    syncEntityHistoryHeight();
  }

  const timelineElRef = document.getElementById("evHistoryTimelineList");
  if (timelineElRef) {
    timelineElRef.onscroll = updateEntityHistoryScrollHint;
  }
  const historyHintBtn = document.getElementById("evHistoryScrollHint");
  if (historyHintBtn) {
    historyHintBtn.onclick = () => {
      const tl = document.getElementById("evHistoryTimelineList");
      if (tl) tl.scrollBy({ top: 150, behavior: "smooth" });
    };
  }
  window.syncActiveEntityViewHeight = syncEntityHistoryHeight;

  renderViewDetailsPanel();
  renderViewHistoryTimeline();

  // Transaction Quick Entry Controls
  const txToggleBtn = document.getElementById("evAddTxToggleBtn");
  const txForm = document.getElementById("evAddTxForm");
  const txKindPills = document.getElementById("evTxKindPills");
  const txAmtInput = document.getElementById("evTxAmount");
  const txNoteInput = document.getElementById("evTxNote");
  let activeTxKind = cfg.txActions[0].key;

  if (txForm) txForm.style.display = "none";
  if (txToggleBtn) {
    txToggleBtn.classList.remove("active");
    txToggleBtn.textContent = "+ Add Entry";
    txToggleBtn.onclick = () => {
      triggerHaptic();
      const willOpen = txForm && txForm.style.display === "none";
      if (txForm) txForm.style.display = willOpen ? "flex" : "none";
      txToggleBtn.classList.toggle("active", willOpen);
      txToggleBtn.textContent = willOpen ? "✕ Close" : "+ Add Entry";
      if (willOpen && txAmtInput) txAmtInput.focus();
      syncEntityHistoryHeight();
    };
  }

  if (txAmtInput) {
    txAmtInput.value = "";
    txAmtInput.placeholder = cfg.amountPlaceholder(record);
  }
  if (txNoteInput) txNoteInput.value = "";

  if (txKindPills) {
    txKindPills.innerHTML = cfg.txActions.map((act, idx) => `
      <button type="button" class="ev-tx-pill ${idx === 0 ? "active" : ""}" data-kind="${escapeHtml(act.key)}">${escapeHtml(act.label)}</button>
    `).join("");
    txKindPills.querySelectorAll(".ev-tx-pill").forEach(btn => {
      btn.addEventListener("click", () => {
        triggerHaptic();
        activeTxKind = btn.dataset.kind;
        txKindPills.querySelectorAll(".ev-tx-pill").forEach(b => b.classList.toggle("active", b === btn));
      });
    });
  }

  if (txForm) {
    txForm.onsubmit = (e) => {
      e.preventDefault();
      const amt = Number(txAmtInput?.value || 0);
      if (!amt || amt <= 0) {
        showNativeToast("Enter a valid positive number.");
        return;
      }
      triggerHaptic();
      const note = (txNoteInput?.value || "").trim();
      cfg.applyTx(record, activeTxKind, amt, note);
      saveData();
      renderViewDetailsPanel();
      renderViewHistoryTimeline();
      renderActiveScreen();
      if (txAmtInput) txAmtInput.value = "";
      if (txNoteInput) txNoteInput.value = "";
      if (txForm) txForm.style.display = "none";
      if (txToggleBtn) {
        txToggleBtn.classList.remove("active");
        txToggleBtn.textContent = "+ Add Entry";
      }
      showNativeToast("Transaction recorded!");
    };
  }

  const cancelBtn = document.getElementById("evCancelBtn");
  if (cancelBtn) {
    cancelBtn.onclick = () => closeModal("entityViewModal");
  }

  const vendorShareBtn = document.getElementById("evShareVendorPdfBtn");
  if (vendorShareBtn) {
    vendorShareBtn.style.display = type === "vendor" ? "inline-flex" : "none";
    vendorShareBtn.onclick = () => {
      triggerHaptic();
      openVendorSharePdfModal(record.id);
    };
  }

  const editBtn = document.getElementById("evEditBtn");
  if (editBtn) {
    editBtn.onclick = () => {
      AppState.editReturnEntityView = { type, id: record.id, colorClass: resolvedAvatarClass };
      closeModal("entityViewModal");
      cfg.openEdit(record.id);
    };
  }

  const delBtn = document.getElementById("evDeleteBtn");
  if (delBtn) {
    delBtn.onclick = () => {
      triggerHaptic();
      const view = cfg.buildView(record);
      openConfirmDeleteModal({
        title: cfg.confirmTitle,
        message: view.deleteMsg,
        confirmLabel: "Delete",
        onConfirm: () => {
          AppState.data[cfg.listKey] = (AppState.data[cfg.listKey] || []).filter(
            entry => String(entry.id) !== String(record.id)
          );
          saveData();
          closeModal("entityViewModal");
          renderActiveScreen();
          window.updateGlobalScrollHint?.();
          showNativeToast(view.deleteToast);
        }
      });
    };
  }

  openModal("entityViewModal");
  requestAnimationFrame(() => syncEntityHistoryHeight());
  setTimeout(syncEntityHistoryHeight, 60);
}
window.openEntityViewModal = openEntityViewModal;

function ensureVendorHistoryEntries(vendor) {
  if (!vendor) return [];
  if (Array.isArray(vendor.history) && vendor.history.length > 0) return vendor.history;
  const due = Number(vendor.balanceDue) || 0;
  const dt = vendor.updatedAt ? formatDateDisplay(vendor.updatedAt.slice(0, 10)) : "Account";
  vendor.history = [
    {
      id: `tx_ven_bal_${vendor.id}`,
      title: due > 0 ? `Pending Balance: ${formatCurrency(due)}` : "Balance Cleared",
      description: `${vendor.category || "Supplier"} account · ${due > 0 ? "Amount payable to vendor." : "No pending dues."}`,
      time: "Current",
      timestamp: vendor.updatedAt || new Date().toISOString()
    },
    {
      id: `tx_ven_init_${vendor.id}`,
      title: "Vendor Account Registered",
      description: `${vendor.contactPerson ? vendor.contactPerson + " · " : ""}${vendor.phone || ""}${vendor.address ? " · " + vendor.address : ""}`.trim() || "Supplier added to ledger.",
      time: dt,
      timestamp: vendor.updatedAt || new Date().toISOString()
    }
  ];
  return vendor.history;
}

function toLocalYmd(dateLike) {
  if (!dateLike) return "";
  const d = dateLike instanceof Date ? dateLike : new Date(dateLike);
  if (isNaN(d.getTime())) return "";
  const pad = (n) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
}

function parseVendorHistoryEntryMeta(entry, fallbackIso) {
  const title = String(entry?.title || "Entry");
  const desc = String(entry?.description || "");
  const ymd = toLocalYmd(entry?.timestamp) || toLocalYmd(fallbackIso) || toLocalYmd(new Date());
  const dateLabel = entry?.time && entry.time !== "Current"
    ? entry.time
    : (ymd ? formatDateDisplay(ymd) : "Today");

  const amtMatch = title.match(/₹\s*([\d,]+(?:\.\d+)?)/);
  const amount = amtMatch ? Number(amtMatch[1].replace(/,/g, "")) || 0 : 0;
  const lower = title.toLowerCase();
  let kind = "account";
  if (lower.startsWith("paid") || lower.includes("payment")) kind = "paid";
  else if (lower.includes("purchase") || lower.includes("billed")) kind = "billed";
  else if (lower.includes("balance")) kind = "balance";

  return {
    title,
    description: desc,
    ymd,
    dateLabel,
    amount,
    amountLabel: amount > 0 ? formatCurrency(amount) : "—",
    kind
  };
}

function openVendorSharePdfModal(vendorId) {
  const vendor = (AppState.data.vendors || []).find(v => String(v.id) === String(vendorId));
  if (!vendor) return;
  ensureVendorHistoryEntries(vendor);

  const modal = document.getElementById("vendorSharePdfModal");
  const titleEl = document.getElementById("vendorPdfModalTitle");
  const subEl = document.getElementById("vendorPdfModalSub");
  const fromEl = document.getElementById("vendorPdfFromDate");
  const toEl = document.getElementById("vendorPdfToDate");
  const fromBtn = document.getElementById("vendorPdfFromBtn");
  const toBtn = document.getElementById("vendorPdfToBtn");
  const fromLabelEl = document.getElementById("vendorPdfFromLabel");
  const toLabelEl = document.getElementById("vendorPdfToLabel");
  const inlineCalEl = document.getElementById("vendorPdfInlineCalendar");
  const calTargetLabelEl = document.getElementById("vendorPdfCalTargetLabel");
  const calMonthTitleEl = document.getElementById("vendorPdfCalMonthTitle");
  const calMonthTitleBtn = document.getElementById("vendorPdfCalMonthTitleBtn");
  const calMonthChevron = document.getElementById("vendorPdfCalMonthChevron");
  const calPrevMonthBtn = document.getElementById("vendorPdfCalPrevMonthBtn");
  const calNextMonthBtn = document.getElementById("vendorPdfCalNextMonthBtn");
  const calDaysView = document.getElementById("vendorPdfCalDaysView");
  const calDaysGrid = document.getElementById("vendorPdfCalDaysGrid");
  const calPickerView = document.getElementById("vendorPdfCalPickerView");
  const calPickerYearText = document.getElementById("vendorPdfCalPickerYearText");
  const calPrevYearBtn = document.getElementById("vendorPdfCalPrevYearBtn");
  const calNextYearBtn = document.getElementById("vendorPdfCalNextYearBtn");
  const calQuickYears = document.getElementById("vendorPdfCalQuickYears");
  const calMonthsGrid = document.getElementById("vendorPdfCalMonthsGrid");
  const calClearBtn = document.getElementById("vendorPdfCalClearBtn");
  const calDoneBtn = document.getElementById("vendorPdfCalDoneBtn");

  const presetRow = document.getElementById("vendorPdfPresetRow");
  const matchCountEl = document.getElementById("vendorPdfMatchCount");
  const paidTotalEl = document.getElementById("vendorPdfPaidTotal");
  const curDueEl = document.getElementById("vendorPdfCurrentDue");
  const rangeBadgeEl = document.getElementById("vendorPdfRangeBadge");
  const previewListEl = document.getElementById("vendorPdfPreviewList");
  const confirmBtn = document.getElementById("vendorPdfShareConfirmBtn");
  if (!modal) return;

  if (titleEl) titleEl.textContent = `${vendor.name} · Payment History`;
  if (subEl) subEl.textContent = `${vendor.category || "Supplier"}${vendor.phone ? " · " + vendor.phone : ""}`;

  const MONTH_NAMES = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
  const MONTH_SHORT = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

  let activePreset = "all";
  let lastFiltered = [];
  let lastPaidSum = 0;
  let lastBilledSum = 0;
  let lastRangeLabel = "All Dates";
  let calActiveTarget = null; // "from" | "to" | null
  let calYear = new Date().getFullYear();
  let calMonth = new Date().getMonth();
  let calPickerYear = calYear;
  let calIsMonthPickerOpen = false;

  function syncDateButtonLabels() {
    const fVal = fromEl ? fromEl.value : "";
    const tVal = toEl ? toEl.value : "";
    if (fromLabelEl) fromLabelEl.textContent = fVal ? formatDateDisplay(fVal) : "All Dates";
    if (toLabelEl) toLabelEl.textContent = tVal ? formatDateDisplay(tVal) : "All Dates";
    if (fromBtn) fromBtn.classList.toggle("active", calActiveTarget === "from");
    if (toBtn) toBtn.classList.toggle("active", calActiveTarget === "to");
    if (calTargetLabelEl) {
      calTargetLabelEl.textContent = calActiveTarget === "to" ? "Select To Date" : "Select From Date";
    }
  }

  function toggleCalMonthPicker(show) {
    calIsMonthPickerOpen = !!show;
    if (calDaysView) calDaysView.style.display = calIsMonthPickerOpen ? "none" : "block";
    if (calPickerView) calPickerView.style.display = calIsMonthPickerOpen ? "block" : "none";
    if (calMonthChevron) calMonthChevron.classList.toggle("rotated", calIsMonthPickerOpen);
    if (calIsMonthPickerOpen) {
      calPickerYear = calYear;
      renderInlineMonthYearPicker();
    }
  }

  function renderInlineMonthYearPicker() {
    if (calPickerYearText) calPickerYearText.textContent = String(calPickerYear);
    if (calQuickYears) {
      const curY = new Date().getFullYear();
      const yrs = [curY - 1, curY, curY + 1, curY + 2];
      calQuickYears.innerHTML = yrs.map(y =>
        `<button type="button" class="fin-cal-quick-year-pill ${y === calPickerYear ? "active" : ""}" data-yr="${y}">${y}</button>`
      ).join("");
      calQuickYears.querySelectorAll(".fin-cal-quick-year-pill").forEach(btn => {
        btn.onclick = () => {
          triggerHaptic();
          calPickerYear = parseInt(btn.dataset.yr, 10);
          renderInlineMonthYearPicker();
        };
      });
    }
    if (calMonthsGrid) {
      calMonthsGrid.innerHTML = MONTH_SHORT.map((m, idx) =>
        `<button type="button" class="fin-cal-month-pill ${idx === calMonth && calPickerYear === calYear ? "active" : ""}" data-mo="${idx}">${m}</button>`
      ).join("");
      calMonthsGrid.querySelectorAll(".fin-cal-month-pill").forEach(btn => {
        btn.onclick = () => {
          triggerHaptic();
          calMonth = parseInt(btn.dataset.mo, 10);
          calYear = calPickerYear;
          toggleCalMonthPicker(false);
          renderInlineCalendarDays();
        };
      });
    }
  }

  function renderInlineCalendarDays() {
    if (!calDaysGrid) return;
    if (calMonthTitleEl) calMonthTitleEl.textContent = `${MONTH_NAMES[calMonth]} ${calYear}`;

    const firstDay = new Date(calYear, calMonth, 1).getDay();
    const daysInMonth = new Date(calYear, calMonth + 1, 0).getDate();
    const prevMonthDays = new Date(calYear, calMonth, 0).getDate();
    const todayYmd = toLocalYmd(new Date());
    const fVal = fromEl ? fromEl.value : "";
    const tVal = toEl ? toEl.value : "";

    let html = "";
    const totalCells = Math.ceil((firstDay + daysInMonth) / 7) * 7;
    const pad = (n) => String(n).padStart(2, "0");

    for (let i = 0; i < totalCells; i++) {
      let dayNum, m = calMonth, y = calYear, isOther = false;
      if (i < firstDay) {
        dayNum = prevMonthDays - (firstDay - 1 - i);
        m = calMonth - 1;
        if (m < 0) { m = 11; y--; }
        isOther = true;
      } else if (i >= firstDay + daysInMonth) {
        dayNum = i - (firstDay + daysInMonth) + 1;
        m = calMonth + 1;
        if (m > 11) { m = 0; y++; }
        isOther = true;
      } else {
        dayNum = i - firstDay + 1;
      }

      const cellYmd = `${y}-${pad(m + 1)}-${pad(dayNum)}`;
      const isSelected = (cellYmd === fVal) || (cellYmd === tVal);
      const inRange = !!(fVal && tVal && cellYmd > fVal && cellYmd < tVal);
      const isToday = cellYmd === todayYmd;

      const classes = [
        "fin-cal-day-cell",
        isOther ? "other-month" : "",
        isToday ? "today" : "",
        inRange ? "in-range" : "",
        isSelected ? "selected" : ""
      ].filter(Boolean).join(" ");

      html += `<div class="${classes}" data-ymd="${cellYmd}">${dayNum}</div>`;
    }

    calDaysGrid.innerHTML = html;
    calDaysGrid.querySelectorAll(".fin-cal-day-cell").forEach(cell => {
      cell.onclick = () => {
        triggerHaptic();
        const pickedYmd = cell.dataset.ymd;
        if (!pickedYmd) return;

        if (calActiveTarget === "to") {
          if (toEl) toEl.value = pickedYmd;
          if (fromEl && fromEl.value && pickedYmd < fromEl.value) {
            fromEl.value = pickedYmd;
          }
        } else {
          if (fromEl) fromEl.value = pickedYmd;
          if (toEl && toEl.value && pickedYmd > toEl.value) {
            toEl.value = pickedYmd;
          }
        }

        const parts = pickedYmd.split("-").map(Number);
        if (parts.length === 3) {
          calYear = parts[0];
          calMonth = parts[1] - 1;
        }
        onManualDateChange();
        if (calActiveTarget === "from") {
          calActiveTarget = "to";
        }
        syncDateButtonLabels();
        renderInlineCalendarDays();
      };
    });
  }

  function openInlineCalendarFor(target) {
    if (!inlineCalEl) return;
    if (calActiveTarget === target && inlineCalEl.style.display !== "none") {
      calActiveTarget = null;
      inlineCalEl.style.display = "none";
      syncDateButtonLabels();
      return;
    }
    calActiveTarget = target;
    const seedYmd = target === "to" ? (toEl?.value || fromEl?.value) : (fromEl?.value || toEl?.value);
    const seedDate = seedYmd ? new Date(seedYmd + "T00:00:00") : new Date();
    if (!isNaN(seedDate.getTime())) {
      calYear = seedDate.getFullYear();
      calMonth = seedDate.getMonth();
    }
    toggleCalMonthPicker(false);
    inlineCalEl.style.display = "block";
    syncDateButtonLabels();
    renderInlineCalendarDays();
  }

  function closeInlineCalendar() {
    calActiveTarget = null;
    if (inlineCalEl) inlineCalEl.style.display = "none";
    syncDateButtonLabels();
  }

  function applyPresetDates(preset) {
    activePreset = preset;
    if (presetRow) {
      presetRow.querySelectorAll(".sort-pill").forEach(btn => {
        btn.classList.toggle("active", btn.dataset.preset === preset);
      });
    }
    const now = new Date();
    const todayYmd = toLocalYmd(now);
    if (preset === "all") {
      if (fromEl) fromEl.value = "";
      if (toEl) toEl.value = "";
      closeInlineCalendar();
    } else if (preset === "today") {
      if (fromEl) fromEl.value = todayYmd;
      if (toEl) toEl.value = todayYmd;
      closeInlineCalendar();
    } else if (preset === "week") {
      const start = new Date(now.getFullYear(), now.getMonth(), now.getDate() - 6);
      if (fromEl) fromEl.value = toLocalYmd(start);
      if (toEl) toEl.value = todayYmd;
      closeInlineCalendar();
    } else if (preset === "month") {
      const start = new Date(now.getFullYear(), now.getMonth(), 1);
      const end = new Date(now.getFullYear(), now.getMonth() + 1, 0);
      if (fromEl) fromEl.value = toLocalYmd(start);
      if (toEl) toEl.value = toLocalYmd(end);
      closeInlineCalendar();
    } else if (preset === "custom") {
      openInlineCalendarFor("from");
    }
    syncDateButtonLabels();
    refreshFilteredPreview();
  }

  function refreshFilteredPreview() {
    const fromVal = fromEl ? fromEl.value : "";
    const toVal = toEl ? toEl.value : "";

    if (fromVal && toVal) {
      lastRangeLabel = `${formatDateDisplay(fromVal)} – ${formatDateDisplay(toVal)}`;
    } else if (fromVal) {
      lastRangeLabel = `From ${formatDateDisplay(fromVal)}`;
    } else if (toVal) {
      lastRangeLabel = `Up to ${formatDateDisplay(toVal)}`;
    } else {
      lastRangeLabel = "All Dates";
    }

    const parsedAll = (vendor.history || []).map(e => parseVendorHistoryEntryMeta(e, vendor.updatedAt));
    lastFiltered = parsedAll.filter(item => {
      if (fromVal && item.ymd && item.ymd < fromVal) return false;
      if (toVal && item.ymd && item.ymd > toVal) return false;
      return true;
    });

    lastPaidSum = lastFiltered.filter(x => x.kind === "paid").reduce((s, x) => s + x.amount, 0);
    lastBilledSum = lastFiltered.filter(x => x.kind === "billed").reduce((s, x) => s + x.amount, 0);
    const curDue = Number(vendor.balanceDue) || 0;

    if (matchCountEl) matchCountEl.textContent = String(lastFiltered.length);
    if (paidTotalEl) paidTotalEl.textContent = formatCurrency(lastPaidSum);
    if (curDueEl) {
      curDueEl.textContent = curDue > 0 ? formatCurrency(curDue) : "₹0";
      curDueEl.style.color = curDue > 0 ? "#EF4444" : "#10B981";
    }
    if (rangeBadgeEl) rangeBadgeEl.textContent = lastRangeLabel;

    if (previewListEl) {
      if (lastFiltered.length === 0) {
        previewListEl.innerHTML = `<div style="padding:18px 12px; text-align:center; font-size:12.5px; color:var(--muted);">No payment or bill entries found for selected date filter.</div>`;
      } else {
        previewListEl.innerHTML = lastFiltered.map(it => {
          const amtColor = it.kind === "paid" ? "#10B981" : it.kind === "billed" ? "#D97706" : "var(--muted)";
          return `
            <div class="vendor-pdf-preview-row">
              <div class="vppr-left">
                <span class="vppr-title">${escapeHtml(it.title)}</span>
                <span class="vppr-meta">${escapeHtml(it.dateLabel)}${it.description ? " · " + escapeHtml(it.description) : ""}</span>
              </div>
              <span class="vppr-amount" style="color:${amtColor};">${escapeHtml(it.amountLabel)}</span>
            </div>
          `;
        }).join("");
      }
    }
  }

  if (presetRow) {
    presetRow.querySelectorAll(".sort-pill").forEach(btn => {
      btn.onclick = () => {
        triggerHaptic();
        applyPresetDates(btn.dataset.preset || "all");
      };
    });
  }

  const onManualDateChange = () => {
    activePreset = "custom";
    if (presetRow) {
      presetRow.querySelectorAll(".sort-pill").forEach(btn => {
        btn.classList.toggle("active", btn.dataset.preset === "custom");
      });
    }
    refreshFilteredPreview();
  };
  if (fromBtn) {
    fromBtn.onclick = () => {
      triggerHaptic();
      openInlineCalendarFor("from");
    };
  }
  if (toBtn) {
    toBtn.onclick = () => {
      triggerHaptic();
      openInlineCalendarFor("to");
    };
  }
  if (calPrevMonthBtn) {
    calPrevMonthBtn.onclick = () => {
      triggerHaptic();
      calMonth--;
      if (calMonth < 0) { calMonth = 11; calYear--; }
      renderInlineCalendarDays();
    };
  }
  if (calNextMonthBtn) {
    calNextMonthBtn.onclick = () => {
      triggerHaptic();
      calMonth++;
      if (calMonth > 11) { calMonth = 0; calYear++; }
      renderInlineCalendarDays();
    };
  }
  if (calMonthTitleBtn) {
    calMonthTitleBtn.onclick = () => {
      triggerHaptic();
      toggleCalMonthPicker(!calIsMonthPickerOpen);
    };
  }
  if (calPrevYearBtn) {
    calPrevYearBtn.onclick = () => {
      triggerHaptic();
      calPickerYear--;
      renderInlineMonthYearPicker();
    };
  }
  if (calNextYearBtn) {
    calNextYearBtn.onclick = () => {
      triggerHaptic();
      calPickerYear++;
      renderInlineMonthYearPicker();
    };
  }
  if (calClearBtn) {
    calClearBtn.onclick = () => {
      triggerHaptic();
      if (calActiveTarget === "to" && toEl) toEl.value = "";
      else if (calActiveTarget === "from" && fromEl) fromEl.value = "";
      syncDateButtonLabels();
      refreshFilteredPreview();
      renderInlineCalendarDays();
    };
  }
  if (calDoneBtn) {
    calDoneBtn.onclick = () => {
      triggerHaptic();
      closeInlineCalendar();
    };
  }

  if (confirmBtn) {
    confirmBtn.onclick = () => {
      triggerHaptic();
      if (lastFiltered.length === 0) {
        showNativeToast("No transactions match the selected dates.");
        return;
      }
      const curDue = Number(vendor.balanceDue) || 0;
      const safeName = String(vendor.name || "Vendor").replace(/[^a-zA-Z0-9_-]/g, "_") || "Vendor";
      const payload = {
        docType: "vendor_payment_history",
        title: `${vendor.name} Payment History`,
        vendorName: vendor.name || "Vendor",
        vendorCategory: vendor.category || "Supplier",
        vendorPhone: vendor.phone || "",
        vendorAddress: vendor.address || "",
        dateFilterLabel: lastRangeLabel,
        reportDate: formatDateDisplay(toLocalYmd(new Date())),
        totalPaid: formatCurrency(lastPaidSum),
        totalBilled: formatCurrency(lastBilledSum),
        balanceDue: curDue > 0 ? formatCurrency(curDue) : "₹0",
        items: lastFiltered.map(it => ({
          dateLabel: it.dateLabel,
          title: it.title,
          description: it.description,
          kind: it.kind,
          amountLabel: it.amountLabel
        }))
      };

      closeModal("vendorSharePdfModal");
      if (window.AndroidNative && typeof window.AndroidNative.shareDocumentPdf === "function") {
        window.AndroidNative.shareDocumentPdf(`Vendor_Payments_${safeName}`, JSON.stringify(payload));
        showNativeToast(`Payment history PDF generated (${lastFiltered.length} entries)!`);
      } else {
        shareText(payload.title, `${vendor.name} Payment History (${lastRangeLabel}) · Paid: ${payload.totalPaid} · Due: ${payload.balanceDue}`);
      }
    };
  }

  applyPresetDates("all");
  openModal("vendorSharePdfModal");
}
window.openVendorSharePdfModal = openVendorSharePdfModal;

/** Bind or hide a modal's Delete button so Inventory, Vendors, Customers, and Menu delete with confirmation. */
function configureModalDeleteButton(btnId, entityConfig) {
  const delBtn = document.getElementById(btnId);
  if (!delBtn) return;

  if (!entityConfig) {
    delBtn.style.display = "none";
    delBtn.onclick = null;
    return;
  }

  delBtn.style.display = "inline-flex";
  delBtn.onclick = (e) => {
    e.preventDefault();
    e.stopPropagation();
    triggerHaptic();
    const { listKey, id, modalId, confirmTitle, confirmMessage, toastText } = entityConfig;
    openConfirmDeleteModal({
      title: confirmTitle || "Delete Item?",
      message: confirmMessage || "Are you sure you want to delete this item? This cannot be undone.",
      confirmLabel: "Delete",
      onConfirm: () => {
        const list = AppState.data[listKey];
        if (Array.isArray(list)) {
          AppState.data[listKey] = list.filter(entry => String(entry.id) !== String(id));
        }
        saveData();
        closeModal(modalId);
        renderActiveScreen();
        window.updateGlobalScrollHint?.();
        showNativeToast(toastText);
      }
    });
  };
}

function openInventoryModal(itemId = null) {
  document.getElementById("inventoryForm").reset();
  const title = document.getElementById("inventoryModalTitle");

  if (itemId) {
    const item = AppState.data.inventory.find(i => String(i.id) === String(itemId));
    if (!item) return;
    title.textContent = "Edit Inventory Item";
    document.getElementById("inventoryId").value = item.id;
    document.getElementById("inventoryName").value = item.name;
    let unitVal = item.unit || "kg";
    if (unitVal === "L") unitVal = "Ltr";
    if (unitVal === "g") unitVal = "gms";
    setCustomDropdown("inventoryCategory", item.category || "Groceries & Grains");
    setCustomDropdown("inventoryUnit", unitVal);
    document.getElementById("inventoryQuantity").value = item.quantity;
    document.getElementById("inventoryMinStock").value = item.minStock;
    document.getElementById("inventoryUnitPrice").value = item.unitPrice || 0;
    configureModalDeleteButton("deleteInventoryBtn", {
      listKey: "inventory",
      id: item.id,
      modalId: "inventoryModal",
      confirmTitle: "Delete Inventory Item?",
      confirmMessage: `Are you sure you want to delete "${item.name}" from inventory? This cannot be undone.`,
      toastText: `Deleted "${item.name}"`
    });
  } else {
    AppState.editReturnEntityView = null;
    configureModalDeleteButton("deleteInventoryBtn", null);
    title.textContent = "Add Inventory Item";
    document.getElementById("inventoryId").value = "";
    setCustomDropdown("inventoryCategory", "Groceries & Grains");
    setCustomDropdown("inventoryUnit", "kg");
  }

  openModal("inventoryModal");
}

document.getElementById("inventoryForm").onsubmit = function(e) {
  e.preventDefault();
  triggerHaptic();

  const id = document.getElementById("inventoryId").value;
  let unitVal = document.getElementById("inventoryUnit").value || "kg";
  if (unitVal === "L") unitVal = "Ltr";
  if (unitVal === "g") unitVal = "gms";

  const newItem = {
    id: id || ("inv_" + Date.now()),
    name: document.getElementById("inventoryName").value.trim(),
    category: document.getElementById("inventoryCategory").value || "Groceries & Grains",
    unit: unitVal,
    quantity: Number(document.getElementById("inventoryQuantity").value) || 0,
    minStock: Number(document.getElementById("inventoryMinStock").value) || 0,
    unitPrice: Number(document.getElementById("inventoryUnitPrice").value) || 0,
    updatedAt: new Date().toISOString()
  };

  const existingIdx = AppState.data.inventory.findIndex(i => String(i.id) === String(id));
  if (existingIdx >= 0) {
    const existing = AppState.data.inventory[existingIdx];
    const updated = {
      ...existing,
      ...newItem,
      history: Array.isArray(existing.history) ? existing.history : []
    };
    logOrderAction(updated, "Item Updated", `Stock: ${updated.quantity} ${updated.unit} · Rate: ${formatCurrency(updated.unitPrice)}/${updated.unit}`);
    AppState.data.inventory[existingIdx] = updated;
    showNativeToast("Item updated!");
  } else {
    logOrderAction(newItem, "Stock Added", `Opening stock: ${newItem.quantity} ${newItem.unit} (${newItem.category})`);
    AppState.data.inventory.unshift(newItem);
    showNativeToast("New stock item added!");
  }

  saveData();
  closeModal("inventoryModal");
  renderActiveScreen();

  if (AppState.editReturnEntityView && AppState.editReturnEntityView.type === "inventory") {
    const ret = AppState.editReturnEntityView;
    AppState.editReturnEntityView = null;
    openEntityViewModal("inventory", ret.id, ret.colorClass);
  }
};

function openVendorModal(vendorId = null) {
  document.getElementById("vendorForm").reset();
  const title = document.getElementById("vendorModalTitle");

  if (vendorId) {
    const v = AppState.data.vendors.find(item => String(item.id) === String(vendorId));
    if (!v) return;
    title.textContent = "Edit Vendor";
    document.getElementById("vendorId").value = v.id;
    document.getElementById("vendorName").value = v.name;
    document.getElementById("vendorContactPerson").value = v.contactPerson || "";
    document.getElementById("vendorPhone").value = v.phone;
    setCustomDropdown("vendorCategory", v.category || "Dairy & Milk");
    document.getElementById("vendorAddress").value = v.address || "";
    configureModalDeleteButton("deleteVendorBtn", {
      listKey: "vendors",
      id: v.id,
      modalId: "vendorModal",
      confirmTitle: "Delete Vendor?",
      confirmMessage: `Are you sure you want to delete vendor "${v.name}"? This cannot be undone.`,
      toastText: `Deleted vendor "${v.name}"`
    });
  } else {
    AppState.editReturnEntityView = null;
    configureModalDeleteButton("deleteVendorBtn", null);
    title.textContent = "Add Vendor";
    document.getElementById("vendorId").value = "";
    setCustomDropdown("vendorCategory", "Dairy & Milk");
  }

  openModal("vendorModal");
}

document.getElementById("vendorForm").onsubmit = function(e) {
  e.preventDefault();
  triggerHaptic();

  const id = document.getElementById("vendorId").value;
  const existingIdx = AppState.data.vendors.findIndex(v => String(v.id) === String(id));
  const existingVendor = existingIdx >= 0 ? AppState.data.vendors[existingIdx] : null;

  const newVendor = {
    id: id || ("ven_" + Date.now()),
    name: document.getElementById("vendorName").value.trim(),
    contactPerson: document.getElementById("vendorContactPerson").value.trim(),
    phone: document.getElementById("vendorPhone").value.trim(),
    category: document.getElementById("vendorCategory").value || "Dairy & Milk",
    balanceDue: existingVendor ? Number(existingVendor.balanceDue || 0) : 0,
    address: document.getElementById("vendorAddress").value.trim(),
    updatedAt: new Date().toISOString()
  };

  if (existingIdx >= 0) {
    const updated = {
      ...existingVendor,
      ...newVendor,
      history: Array.isArray(existingVendor.history) ? existingVendor.history : []
    };
    logOrderAction(updated, "Vendor Updated", `${updated.category} · ${updated.phone}`);
    AppState.data.vendors[existingIdx] = updated;
    showNativeToast("Vendor updated!");
  } else {
    logOrderAction(newVendor, "Vendor Registered", `${newVendor.category} · ${newVendor.phone}`);
    AppState.data.vendors.unshift(newVendor);
    showNativeToast("New supplier registered!");
  }

  saveData();
  closeModal("vendorModal");
  renderActiveScreen();

  if (AppState.editReturnEntityView && AppState.editReturnEntityView.type === "vendor") {
    const ret = AppState.editReturnEntityView;
    AppState.editReturnEntityView = null;
    openEntityViewModal("vendor", ret.id, ret.colorClass);
  }
};

function openCustomerModal(customerId = null) {
  document.getElementById("customerForm").reset();
  const title = document.getElementById("customerModalTitle");

  if (customerId) {
    const c = AppState.data.customers.find(item => String(item.id) === String(customerId));
    if (!c) return;
    title.textContent = "Edit Customers";
    document.getElementById("customerId").value = c.id;
    document.getElementById("customerName").value = c.name;
    document.getElementById("customerPhone").value = c.phone;
    setCustomDropdown("customerDietary", c.dietary || "Standard");
    document.getElementById("customerAddress").value = c.address || "";
    document.getElementById("customerNotes").value = c.notes || "";
    configureModalDeleteButton("deleteCustomerBtn", {
      listKey: "customers",
      id: c.id,
      modalId: "customerModal",
      confirmTitle: "Delete Customer?",
      confirmMessage: `Are you sure you want to delete customer "${c.name}"? This cannot be undone.`,
      toastText: `Deleted customer "${c.name}"`
    });
  } else {
    AppState.editReturnEntityView = null;
    configureModalDeleteButton("deleteCustomerBtn", null);
    title.textContent = "Add Customer";
    document.getElementById("customerId").value = "";
    setCustomDropdown("customerDietary", "Standard");
  }

  openModal("customerModal");
}

document.getElementById("customerForm").onsubmit = function(e) {
  e.preventDefault();
  triggerHaptic();

  const id = document.getElementById("customerId").value;
  const existingIdx = AppState.data.customers.findIndex(c => String(c.id) === String(id));
  const existingCustomer = existingIdx >= 0 ? AppState.data.customers[existingIdx] : null;
  const newCustomer = {
    id: id || ("cus_" + Date.now()),
    name: document.getElementById("customerName").value.trim(),
    phone: document.getElementById("customerPhone").value.trim(),
    category: existingCustomer ? (existingCustomer.category || "Client · 1 open debt") : "Client · 1 open debt",
    balance: existingCustomer ? Number(existingCustomer.balance || 0) : 0,
    dietary: document.getElementById("customerDietary").value,
    address: document.getElementById("customerAddress").value.trim(),
    notes: document.getElementById("customerNotes").value.trim(),
    updatedAt: new Date().toISOString()
  };

  if (existingIdx >= 0) {
    const updated = {
      ...existingCustomer,
      ...newCustomer,
      history: Array.isArray(existingCustomer.history) ? existingCustomer.history : []
    };
    logOrderAction(updated, "Customer Updated", `${updated.dietary} · ${updated.phone}`);
    AppState.data.customers[existingIdx] = updated;
    showNativeToast("Customer updated!");
  } else {
    logOrderAction(newCustomer, "Customer Registered", `${newCustomer.dietary} · ${newCustomer.phone}`);
    AppState.data.customers.unshift(newCustomer);
    showNativeToast("New client registered!");
  }

  saveData();
  closeModal("customerModal");
  renderActiveScreen();

  if (AppState.editReturnEntityView && AppState.editReturnEntityView.type === "customer") {
    const ret = AppState.editReturnEntityView;
    AppState.editReturnEntityView = null;
    openEntityViewModal("customer", ret.id, ret.colorClass);
  }
};

// =============================================================
// INITIALIZATION
// =============================================================

document.addEventListener("DOMContentLoaded", () => {
  const savedTheme = localStorage.getItem("brc_app_theme");
  if (savedTheme) {
    document.documentElement.setAttribute("data-theme", savedTheme);
    document.querySelectorAll(".appearance-seg-btn").forEach(btn => {
      btn.classList.toggle("active", btn.dataset.theme === savedTheme);
    });
  } else {
    document.querySelectorAll(".appearance-seg-btn").forEach(btn => {
      btn.classList.toggle("active", btn.dataset.theme === "system");
    });
    if (window.AndroidNative && window.AndroidNative.isSystemNightMode) {
      const isNight = window.AndroidNative.isSystemNightMode();
      document.documentElement.setAttribute("data-theme", isNight ? "dark" : "light");
    }
  }

  updateHeroDate();
  syncStatusBar("orders");

  // Bottom Navigation
  document.querySelectorAll(".docked-nav-tab").forEach(tab => {
    tab.addEventListener("click", () => {
      const tabId = tab.dataset.tab;
      if (tabId) switchTab(tabId);
    });
  });

  // FAB button -> Direct form opening
  document.getElementById("fabAddBtn")?.addEventListener("click", handleFabClick);

  // Top Search button in Header -> Focuses search input
  document.getElementById("heroSearchBtn")?.addEventListener("click", () => {
    triggerHaptic();
    const searchInput = document.getElementById("ordersSearchInput");
    if (searchInput) {
      searchInput.focus();
      searchInput.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  });

  // Master Card Period Filter Button
  const periodBtn = document.getElementById("ordersPeriodFilterBtn");
  const periodMenu = document.getElementById("ordersPeriodMenu");
  periodBtn?.addEventListener("click", (e) => {
    e.stopPropagation();
    triggerHaptic();
    openDropdownMenu(periodBtn, periodMenu);
  });

  // Master Card Period Filter Choices
  periodMenu?.querySelectorAll(".filter-menu-item").forEach(item => {
    attachDropdownItem(item, () => {
      periodMenu.querySelectorAll(".filter-menu-item").forEach(i => i.classList.remove("active"));
      item.classList.add("active");
      const period = item.dataset.period;
      const label = item.textContent.trim();
      selectPeriodFilter(period, label);
      closeAllFilterMenus();
    });
  });

  // Export PDF Button -> Generates PDF with all filtered orders
  document.getElementById("exportOrdersPdfBtn")?.addEventListener("click", () => {
    triggerHaptic();
    exportFilteredOrdersPdf();
  });

  // Filter 1: All Sessions Dropdown
  const mealBtn = document.getElementById("filterOrdersMealBtn");
  const mealMenu = document.getElementById("filterDirectionsMenu");
  mealBtn?.addEventListener("click", (e) => {
    e.stopPropagation();
    triggerHaptic();
    openDropdownMenu(mealBtn, mealMenu);
  });

  mealMenu?.querySelectorAll(".filter-menu-item").forEach(item => {
    attachDropdownItem(item, () => {
      mealMenu.querySelectorAll(".filter-menu-item").forEach(i => i.classList.remove("active"));
      item.classList.add("active");
      const val = item.dataset.filter;
      AppState.ordersDirectionFilter = val;
      const label = item.textContent.trim();
      document.getElementById("filterMealLabel").textContent = val === "all" ? "All Sessions" : label;
      if (val === "all") mealBtn.classList.remove("active"); else mealBtn.classList.add("active");
      closeAllFilterMenus();
      renderOrdersTab();
    });
  });

  // Filter 2: All Statuses Dropdown
  const statusBtn = document.getElementById("filterOrdersStatusBtn");
  const statusMenu = document.getElementById("filterStatusesMenu");
  statusBtn?.addEventListener("click", (e) => {
    e.stopPropagation();
    triggerHaptic();
    openDropdownMenu(statusBtn, statusMenu);
  });

  statusMenu?.querySelectorAll(".filter-menu-item").forEach(item => {
    attachDropdownItem(item, () => {
      statusMenu.querySelectorAll(".filter-menu-item").forEach(i => i.classList.remove("active"));
      item.classList.add("active");
      const val = item.dataset.filter;
      AppState.ordersStatusFilter = val;
      const label = item.textContent.trim();
      document.getElementById("filterStatusLabel").textContent = val === "all" ? "All Statuses" : label;
      if (val === "all") statusBtn.classList.remove("active"); else statusBtn.classList.add("active");
      closeAllFilterMenus();
      renderOrdersTab();
    });
  });

  // Filter 3: All Events Dropdown
  const typeBtn = document.getElementById("filterOrdersTypeBtn");
  const typeMenu = document.getElementById("filterCategoriesMenu");
  typeBtn?.addEventListener("click", (e) => {
    e.stopPropagation();
    triggerHaptic();
    openDropdownMenu(typeBtn, typeMenu);
  });

  typeMenu?.querySelectorAll(".filter-menu-item").forEach(item => {
    attachDropdownItem(item, () => {
      typeMenu.querySelectorAll(".filter-menu-item").forEach(i => i.classList.remove("active"));
      item.classList.add("active");
      const val = item.dataset.filter;
      AppState.ordersCategoryFilter = val;
      const label = item.textContent.trim();
      document.getElementById("filterTypeLabel").textContent = val === "all" ? "All Events" : label;
      if (val === "all") typeBtn.classList.remove("active"); else typeBtn.classList.add("active");
      closeAllFilterMenus();
      renderOrdersTab();
    });
  });

  // Reset Button ✕
  document.getElementById("filterOrdersResetBtn")?.addEventListener("click", () => {
    triggerHaptic();
    AppState.ordersPeriodFilter = "all";
    AppState.ordersDirectionFilter = "all";
    AppState.ordersStatusFilter = "all";
    AppState.ordersCategoryFilter = "all";
    AppState.searchQuery = "";

    const searchInput = document.getElementById("ordersSearchInput");
    if (searchInput) searchInput.value = "";

    const periodLabelEl = document.getElementById("ordersPeriodLabel");
    if (periodLabelEl) periodLabelEl.textContent = "All Orders";
    document.getElementById("filterMealLabel").textContent = "All Sessions";
    document.getElementById("filterStatusLabel").textContent = "All Statuses";
    document.getElementById("filterTypeLabel").textContent = "All Events";

    periodBtn?.classList.remove("active");
    mealBtn?.classList.remove("active");
    statusBtn?.classList.remove("active");
    typeBtn?.classList.remove("active");

    periodMenu?.querySelectorAll(".filter-menu-item").forEach(i => i.classList.toggle("active", i.dataset.period === "all"));
    mealMenu?.querySelectorAll(".filter-menu-item").forEach(i => i.classList.toggle("active", i.dataset.filter === "all"));
    statusMenu?.querySelectorAll(".filter-menu-item").forEach(i => i.classList.toggle("active", i.dataset.filter === "all"));
    typeMenu?.querySelectorAll(".filter-menu-item").forEach(i => i.classList.toggle("active", i.dataset.filter === "all"));

    closeAllFilterMenus();
    renderOrdersTab();
  });

  // Global Backdrop & Outside Click Listeners
  const globalBackdrop = document.getElementById("globalDropdownBackdrop");
  if (globalBackdrop) {
    const handleBackdropTouch = (e) => {
      e.preventDefault();
      e.stopPropagation();
      e.stopImmediatePropagation();
      isBackdropInterceptionActive = true;
      setTimeout(() => { isBackdropInterceptionActive = false; }, 220);
      triggerHaptic();
      closeAllFilterMenus();
    };

    ['pointerdown', 'touchstart', 'touchend', 'click'].forEach(evt => {
      globalBackdrop.addEventListener(evt, handleBackdropTouch, { passive: false });
    });
  }

  // Capturing-phase listener on document: swallow any click while backdrop interception is active
  document.addEventListener('click', (e) => {
    if (isBackdropInterceptionActive) {
      e.preventDefault();
      e.stopPropagation();
      e.stopImmediatePropagation();
    }
  }, true);

  const handleOutsideClose = (e) => {
    const isAnyMenuOpen = Array.from(document.querySelectorAll(".filter-select-menu")).some(m => m.style.display === "block");
    if (!isAnyMenuOpen) return;

    if (e.target.closest(".filter-select-menu") ||
        e.target.closest(".dmc-pill-dropdown") ||
        e.target.closest(".filter-pill-btn") ||
        e.target.closest(".order-card-status-badge") ||
        e.target.closest(".rdh-status-pill-btn") ||
        e.target.closest(".rdh-more-btn") ||
        e.target.closest(".form-dropdown-btn") ||
        e.target.closest(".cms-add-btn") ||
        e.target.closest("#newVesselSelectBtn")) {
      return;
    }
    e.preventDefault();
    e.stopPropagation();
    e.stopImmediatePropagation();
    isBackdropInterceptionActive = true;
    setTimeout(() => { isBackdropInterceptionActive = false; }, 220);
    closeAllFilterMenus();
  };
  document.addEventListener("pointerdown", handleOutsideClose, true);
  document.addEventListener("touchstart", handleOutsideClose, { passive: false, capture: true });

  let lastWindowScrollY = window.scrollY;
  const fabFloatingBtn = document.getElementById("fabAddBtn");
  window.addEventListener("scroll", () => {
    const currentY = window.scrollY;
    if (Math.abs(currentY - lastWindowScrollY) > 24) {
      closeAllFilterMenus();
    }
    if (fabFloatingBtn) {
      if (currentY > lastWindowScrollY && currentY > 60) {
        fabFloatingBtn.classList.add("fab-hidden");
      } else {
        fabFloatingBtn.classList.remove("fab-hidden");
      }
    }
    lastWindowScrollY = currentY;
  }, { passive: true });

  // Top-Right Square + Buttons (Vendors, Customers, Inventory, Menu)
  document.getElementById("addVendorTopBtn")?.addEventListener("click", () => openVendorModal());
  document.getElementById("addCustomerTopBtn")?.addEventListener("click", () => openCustomerModal());
  document.getElementById("addInventoryTopBtn")?.addEventListener("click", () => openInventoryModal());
  document.getElementById("addMenuTopBtn")?.addEventListener("click", () => openCustomMenuModal());

  // Initialize Custom Dropdowns (Filter UI style for Orders, Inventory, Customers, Vendors and Menu)
  function initOrderFormDropdowns() {
    const dropdownFields = [
      "orderEventType", "orderEventMeal", "orderStatus",
      "inventoryCategory", "inventoryUnit", "customerDietary", "vendorCategory",
      "customRawCatSelect", "customRawUnitSelect",
      "newMasterDishCat", "newMasterDishUnit", "newMasterVesselCat",
      "customMenuEventType"
    ];
    dropdownFields.forEach(fieldId => {
      const btn = document.getElementById(`${fieldId}Btn`);
      const menu = document.getElementById(`${fieldId}Menu`);
      if (!btn || !menu) return;

      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        triggerHaptic();
        openDropdownMenu(btn, menu);
      });

      menu.querySelectorAll(".filter-menu-item").forEach(item => {
        attachDropdownItem(item, () => {
          const val = item.dataset.val || item.textContent.trim();
          setCustomDropdown(fieldId, val);
          closeAllFilterMenus();
        });
      });
    });
  }

  // =============================================================
  // FININSIGHT CALENDAR & TIME PICKER LOGIC
  // =============================================================

  let isMonthYearPickerOpen = false;
  let calendarPickerYear = calendarViewYear;

  function setMonthYearPickerVisibility(open) {
    isMonthYearPickerOpen = open;
    const daysView = document.getElementById("finCalDaysView");
    const pickerView = document.getElementById("finCalPickerView");
    const titleBtn = document.getElementById("finCalMonthTitleBtn");
    const prevMonthBtn = document.getElementById("finCalPrevMonthBtn");
    const nextMonthBtn = document.getElementById("finCalNextMonthBtn");

    if (daysView) daysView.style.display = open ? "none" : "block";
    if (pickerView) pickerView.style.display = open ? "block" : "none";
    if (titleBtn) titleBtn.classList.toggle("picker-open", open);
    if (prevMonthBtn) prevMonthBtn.style.visibility = open ? "hidden" : "visible";
    if (nextMonthBtn) nextMonthBtn.style.visibility = open ? "hidden" : "visible";

    if (open) {
      calendarPickerYear = calendarViewYear;
      renderMonthYearPicker();
    }
  }

  function renderMonthYearPicker() {
    const yearText = document.getElementById("finCalPickerYearText");
    const quickYears = document.getElementById("finCalQuickYears");
    const monthsGrid = document.getElementById("finCalMonthsGrid");
    if (!yearText || !quickYears || !monthsGrid) return;

    yearText.textContent = calendarPickerYear;

    // Quick Years Strip
    quickYears.innerHTML = "";
    const startYr = calendarPickerYear - 2;
    const endYr = calendarPickerYear + 4;
    for (let yr = startYr; yr <= endYr; yr++) {
      const pill = document.createElement("button");
      pill.type = "button";
      pill.className = `fin-cal-year-pill ${yr === calendarPickerYear ? "active" : ""}`;
      pill.textContent = yr;
      pill.addEventListener("click", () => {
        triggerHaptic();
        calendarPickerYear = yr;
        renderMonthYearPicker();
      });
      quickYears.appendChild(pill);
    }

    // 12 Months Grid
    monthsGrid.innerHTML = "";
    const today = new Date();
    const isTodayYear = today.getFullYear() === calendarPickerYear;
    const currentMonthIndex = today.getMonth();

    const isSelectedYear = calendarViewYear === calendarPickerYear;

    CALENDAR_MONTH_NAMES_SHORT.forEach((mName, mIdx) => {
      const cell = document.createElement("button");
      cell.type = "button";
      cell.className = "fin-cal-month-cell";
      if (isTodayYear && mIdx === currentMonthIndex) {
        cell.classList.add("current-month");
      }
      if (isSelectedYear && mIdx === calendarViewMonth) {
        cell.classList.add("selected");
      }
      cell.textContent = mName;
      cell.addEventListener("click", () => {
        triggerHaptic();
        calendarViewYear = calendarPickerYear;
        calendarViewMonth = mIdx;

        // If a date was already selected, adjust safely to the new month's days
        if (calendarSelectedDate) {
          const daysInNewMonth = new Date(calendarViewYear, calendarViewMonth + 1, 0).getDate();
          const safeDay = Math.min(calendarSelectedDate.getDate(), daysInNewMonth);
          calendarSelectedDate = new Date(calendarViewYear, calendarViewMonth, safeDay);
        }

        setMonthYearPickerVisibility(false);
        renderCalendarGrid();
        updateCalendarDateTimeSummary();
      });
      monthsGrid.appendChild(cell);
    });
  }

  function renderCalendarGrid() {
    const grid = document.getElementById("finCalDaysGrid");
    const title = document.getElementById("finCalMonthTitle");
    if (!grid || !title) return;

    title.textContent = `${CALENDAR_MONTH_NAMES[calendarViewMonth]} ${calendarViewYear}`;
    grid.innerHTML = "";

    const firstDayIndex = new Date(calendarViewYear, calendarViewMonth, 1).getDay();
    const daysInMonth = new Date(calendarViewYear, calendarViewMonth + 1, 0).getDate();
    const daysInPrevMonth = new Date(calendarViewYear, calendarViewMonth, 0).getDate();

    const today = new Date();
    const isCurrentMonth = today.getFullYear() === calendarViewYear && today.getMonth() === calendarViewMonth;
    const todayDate = today.getDate();

    const isSelectedMonth = calendarSelectedDate &&
      calendarSelectedDate.getFullYear() === calendarViewYear &&
      calendarSelectedDate.getMonth() === calendarViewMonth;
    const selectedDateNum = calendarSelectedDate ? calendarSelectedDate.getDate() : -1;

    // Previous month trailing days
    for (let i = firstDayIndex - 1; i >= 0; i--) {
      const d = daysInPrevMonth - i;
      const cell = document.createElement("div");
      cell.className = "fin-cal-day-cell other-month";
      cell.textContent = d;
      cell.addEventListener("click", () => {
        triggerHaptic();
        calendarViewMonth--;
        if (calendarViewMonth < 0) {
          calendarViewMonth = 11;
          calendarViewYear--;
        }
        calendarSelectedDate = new Date(calendarViewYear, calendarViewMonth, d);
        renderCalendarGrid();
        updateCalendarDateTimeSummary();
      });
      grid.appendChild(cell);
    }

    // Current month days
    for (let d = 1; d <= daysInMonth; d++) {
      const cell = document.createElement("div");
      cell.className = "fin-cal-day-cell";
      if (isCurrentMonth && d === todayDate) {
        cell.classList.add("today");
      }
      if (isSelectedMonth && d === selectedDateNum) {
        cell.classList.add("selected");
      }
      cell.textContent = d;
      cell.addEventListener("click", () => {
        triggerHaptic();
        calendarSelectedDate = new Date(calendarViewYear, calendarViewMonth, d);
        renderCalendarGrid();
        updateCalendarDateTimeSummary();
      });
      grid.appendChild(cell);
    }

    // Next month leading days to complete full grid row
    const totalCells = firstDayIndex + daysInMonth;
    const remaining = (7 - (totalCells % 7)) % 7;
    for (let d = 1; d <= remaining; d++) {
      const cell = document.createElement("div");
      cell.className = "fin-cal-day-cell other-month";
      cell.textContent = d;
      cell.addEventListener("click", () => {
        triggerHaptic();
        calendarViewMonth++;
        if (calendarViewMonth > 11) {
          calendarViewMonth = 0;
          calendarViewYear++;
        }
        calendarSelectedDate = new Date(calendarViewYear, calendarViewMonth, d);
        renderCalendarGrid();
        updateCalendarDateTimeSummary();
      });
      grid.appendChild(cell);
    }
  }

  function updateCalendarDateTimeSummary() {
    const sumEl = document.getElementById("finCalSelectedSummary");
    if (sumEl) {
      sumEl.textContent = `${formatCalendarDate(calendarSelectedDate)} · ${calendarSelectedTime || "12:30 PM"}`;
    }
  }

  function initCalendarDateTimePicker() {
    const triggerBtn = document.getElementById("openDateTimePickerBtn");
    const monthTitleBtn = document.getElementById("finCalMonthTitleBtn");
    const prevMonthBtn = document.getElementById("finCalPrevMonthBtn");
    const nextMonthBtn = document.getElementById("finCalNextMonthBtn");
    const prevYearBtn = document.getElementById("finCalPrevYearBtn");
    const nextYearBtn = document.getElementById("finCalNextYearBtn");
    const applyBtn = document.getElementById("applyDateTimePickerBtn");
    const presetPills = document.querySelectorAll("#finTimePresetsGrid .fin-time-preset-pill");

    const timeHourVal = document.getElementById("timeHourVal");
    const timeMinVal = document.getElementById("timeMinVal");
    const timeHourUpBtn = document.getElementById("timeHourUpBtn");
    const timeHourDownBtn = document.getElementById("timeHourDownBtn");
    const timeMinUpBtn = document.getElementById("timeMinUpBtn");
    const timeMinDownBtn = document.getElementById("timeMinDownBtn");
    const ampmBtnAM = document.getElementById("ampmBtnAM");
    const ampmBtnPM = document.getElementById("ampmBtnPM");

    let currentHour = 12;
    let currentMin = 30;
    let activeAmPm = "PM";

    function syncTimeDisplay() {
      if (timeHourVal) timeHourVal.textContent = currentHour;
      if (timeMinVal) timeMinVal.textContent = currentMin < 10 ? '0' + currentMin : currentMin;
      if (ampmBtnAM) ampmBtnAM.classList.toggle("active", activeAmPm === "AM");
      if (ampmBtnPM) ampmBtnPM.classList.toggle("active", activeAmPm === "PM");

      const minFormatted = currentMin < 10 ? '0' + currentMin : currentMin;
      calendarSelectedTime = `${currentHour}:${minFormatted} ${activeAmPm}`;

      presetPills.forEach(pill => {
        pill.classList.toggle("active", pill.dataset.time === calendarSelectedTime);
      });
      updateCalendarDateTimeSummary();
    }

    function parseTime(timeStr) {
      const isAm = /AM/i.test(timeStr);
      activeAmPm = isAm ? "AM" : "PM";
      const clean = (timeStr || "12:30").replace(/\s*(AM|PM)/i, "").trim();
      const parts = clean.split(":");
      let h = parseInt(parts[0], 10);
      let m = parseInt(parts[1], 10);
      if (isNaN(h) || h < 1 || h > 12) h = 12;
      if (isNaN(m) || m < 0 || m > 59) m = 30;
      currentHour = h;
      currentMin = m;
    }

    timeHourUpBtn?.addEventListener("click", () => {
      triggerHaptic();
      currentHour = currentHour >= 12 ? 1 : currentHour + 1;
      syncTimeDisplay();
    });

    timeHourDownBtn?.addEventListener("click", () => {
      triggerHaptic();
      currentHour = currentHour <= 1 ? 12 : currentHour - 1;
      syncTimeDisplay();
    });

    timeMinUpBtn?.addEventListener("click", () => {
      triggerHaptic();
      currentMin = (currentMin + 5) % 60;
      syncTimeDisplay();
    });

    timeMinDownBtn?.addEventListener("click", () => {
      triggerHaptic();
      currentMin = currentMin - 5 < 0 ? 55 : currentMin - 5;
      syncTimeDisplay();
    });

    ampmBtnAM?.addEventListener("click", () => {
      triggerHaptic();
      activeAmPm = "AM";
      syncTimeDisplay();
    });

    ampmBtnPM?.addEventListener("click", () => {
      triggerHaptic();
      activeAmPm = "PM";
      syncTimeDisplay();
    });

    monthTitleBtn?.addEventListener("click", () => {
      triggerHaptic();
      setMonthYearPickerVisibility(!isMonthYearPickerOpen);
    });

    prevYearBtn?.addEventListener("click", () => {
      triggerHaptic();
      calendarPickerYear--;
      renderMonthYearPicker();
    });

    nextYearBtn?.addEventListener("click", () => {
      triggerHaptic();
      calendarPickerYear++;
      renderMonthYearPicker();
    });

    triggerBtn?.addEventListener("click", () => {
      triggerHaptic();
      const currentDateVal = document.getElementById("orderEventDate").value;
      const currentTimeVal = document.getElementById("orderDeliveryTime").value;

      if (currentDateVal) {
        calendarSelectedDate = parseISODate(currentDateVal);
        calendarViewYear = calendarSelectedDate.getFullYear();
        calendarViewMonth = calendarSelectedDate.getMonth();
      }
      calendarSelectedTime = currentTimeVal || "12:30 PM";
      parseTime(calendarSelectedTime);
      syncTimeDisplay();

      setMonthYearPickerVisibility(false);
      renderCalendarGrid();
      updateCalendarDateTimeSummary();
      openModal("calendarDateTimePickerModal");
    });

    prevMonthBtn?.addEventListener("click", () => {
      triggerHaptic();
      calendarViewMonth--;
      if (calendarViewMonth < 0) {
        calendarViewMonth = 11;
        calendarViewYear--;
      }
      renderCalendarGrid();
    });

    nextMonthBtn?.addEventListener("click", () => {
      triggerHaptic();
      calendarViewMonth++;
      if (calendarViewMonth > 11) {
        calendarViewMonth = 0;
        calendarViewYear++;
      }
      renderCalendarGrid();
    });

    presetPills.forEach(pill => {
      pill.addEventListener("click", () => {
        triggerHaptic();
        calendarSelectedTime = pill.dataset.time;
        parseTime(calendarSelectedTime);
        syncTimeDisplay();
      });
    });

    applyBtn?.addEventListener("click", () => {
      triggerHaptic();
      const finalDateStr = formatCalendarDateISO(calendarSelectedDate);
      const finalTimeStr = calendarSelectedTime || "12:30 PM";

      document.getElementById("orderEventDate").value = finalDateStr;
      document.getElementById("orderDeliveryTime").value = finalTimeStr;
      document.getElementById("dtpDisplayDate").textContent = formatCalendarDate(calendarSelectedDate);
      document.getElementById("dtpDisplayTime").textContent = `${finalTimeStr} (Serving Time)`;

      closeModal("calendarDateTimePickerModal");
    });
  }

  // =============================================================
  // MASTER DISHES CATALOG & SETTINGS (uses global getCateringDishes)
  // =============================================================

  function renderMasterDishesList() {
    const listEl = document.getElementById("masterDishesList") || document.getElementById("masterDishesCatalogList");
    if (!listEl) return;
    const dishes = getCateringDishes();

    const countSub = document.getElementById("prefDishesCountSub");
    if (countSub) {
      countSub.textContent = `${dishes.length} dishes configured`;
    }
    const countText = document.getElementById("masterDishesCountText");
    if (countText) {
      countText.textContent = `${dishes.length} dishes configured`;
    }

    if (dishes.length === 0) {
      listEl.innerHTML = `<div style="text-align:center;padding:20px;color:var(--muted);font-size:13px;">No dishes in catalog. Add your first dish above.</div>`;
      return;
    }

    listEl.innerHTML = dishes.map((d, idx) => `
      <div style="display:flex; align-items:center; justify-content:space-between; padding:12px 14px; background:var(--surface); border:1px solid var(--line); border-radius:8px;">
        <div style="display:flex; flex-direction:column; gap:2px;">
          <span style="font-weight:700; font-size:14px; color:var(--text);">${escapeHtml(d.name)}</span>
          <span style="font-size:12px; color:var(--muted); font-weight:600;">${escapeHtml(d.category || "Dish")} · Standard Unit: <strong>${escapeHtml(d.unit || "pax")}</strong></span>
        </div>
        <button type="button" class="del-master-dish-btn wo-circle-x-btn" data-idx="${idx}" title="Remove Dish">✕</button>
      </div>
    `).join("");

    listEl.querySelectorAll(".del-master-dish-btn").forEach(btn => {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        triggerHaptic();
        const idx = parseInt(btn.dataset.idx, 10);
        const removed = dishes.splice(idx, 1);
        saveData();
        renderMasterDishesList();
        renderDishesPickerList();
        if (typeof renderCustomMenuSections === "function") renderCustomMenuSections();
        if (removed && removed[0]) {
          showNativeToast(`Removed "${removed[0].name}"`);
        }
      });
    });
  }

  function openManageDishesModal() {
    triggerHaptic();
    setCustomDropdown("newMasterDishCat", "Starters");
    setCustomDropdown("newMasterDishUnit", "pax");
    renderMasterDishesList();
    openModal("manageDishesModal");
  }

  function saveNewMasterDish() {
    const nameInput = document.getElementById("newMasterDishName");
    const catInput = document.getElementById("newMasterDishCat") || document.getElementById("newMasterDishCategory");
    const unitInput = document.getElementById("newMasterDishUnit");

    const name = nameInput ? nameInput.value.trim() : "";
    if (!name) {
      showNativeToast("Please enter a dish name");
      return;
    }

    const category = catInput ? catInput.value : "Starters";
    const unit = unitInput ? unitInput.value : "pax";

    triggerHaptic();
    const dishes = getCateringDishes();
    dishes.push({
      id: "dish_" + Date.now(),
      name: name,
      category: category,
      unit: unit
    });

    saveData();
    if (nameInput) nameInput.value = "";
    renderMasterDishesList();
    renderDishesPickerList();
    if (typeof renderCustomMenuSections === "function") renderCustomMenuSections();
    showNativeToast(`Added "${name}" (${unit}) to catalog`);
  }

  // =============================================================
  // MENU ITEMS & KITCHEN RAW MATERIALS PICKER
  // =============================================================

  let activeMenuCategory = "all";
  let menuDishesSearch = "";
  let menuRawSearch = "";

  function getGuestCountDefaultNumber() {
    const guests = parseInt(document.getElementById("orderGuestCount")?.value, 10);
    return (guests && guests > 0) ? guests : 250;
  }

  function updateItemsCountBadge() {
    const countEl = document.getElementById("menuItemsSelectedCount");
    if (countEl) {
      countEl.textContent = `${currentOrderItems.length} items in order`;
    }
  }

  function renderDishesPickerList() {
    const container = document.getElementById("menuDishesPickerList");
    if (!container) return;
    updateItemsCountBadge();

    const dishesList = getCateringDishes();
    const filtered = dishesList.filter(item => {
      const matchesCat = activeMenuCategory === "all" || item.category === activeMenuCategory;
      const matchesSearch = !menuDishesSearch || item.name.toLowerCase().includes(menuDishesSearch.toLowerCase());
      return matchesCat && matchesSearch;
    });

    container.innerHTML = "";
    if (filtered.length === 0) {
      container.innerHTML = `<div style="text-align:center;padding:24px;color:var(--muted);font-size:13px;">No dishes found. Type above to add a custom dish.</div>`;
      return;
    }

    const defaultPaxNum = getGuestCountDefaultNumber();

    filtered.forEach(dish => {
      const existing = currentOrderItems.find(i => i.type !== "raw" && i.name.toLowerCase() === dish.name.toLowerCase());
      const isSelected = Boolean(existing);
      const unitStr = dish.unit || "pax";

      let currentQtyNum = defaultPaxNum;
      if (existing && existing.quantity) {
        const match = String(existing.quantity).match(/([\d.]+)/);
        if (match) currentQtyNum = match[1];
      }

      const card = document.createElement("div");
      card.className = `menu-item-picker-card ${isSelected ? "selected" : ""}`;
      card.innerHTML = `
        <div class="mipc-info">
          <span class="mipc-name">${escapeHtml(dish.name)}</span>
          <span class="mipc-category">${escapeHtml(dish.category || "Dish")}</span>
        </div>
        <div class="mipc-actions">
          <div class="qty-pill-wrap">
            <input type="number" class="mipc-qty-num-input" value="${escapeHtml(String(currentQtyNum))}" min="1" step="1">
            <span class="qty-unit-tag">${escapeHtml(unitStr)}</span>
          </div>
          <button type="button" class="mipc-btn">${isSelected ? "✓ Added" : "+ Add"}</button>
        </div>
      `;

      const qtyInput = card.querySelector(".mipc-qty-num-input");
      const actionBtn = card.querySelector(".mipc-btn");

      qtyInput.addEventListener("input", (e) => {
        const val = e.target.value.trim();
        if (existing) {
          existing.quantity = val ? `${val} ${unitStr}` : `${defaultPaxNum} ${unitStr}`;
          updateOrderFormMenuPreview();
        }
      });

      actionBtn.addEventListener("click", () => {
        triggerHaptic();
        const enteredNum = qtyInput.value.trim() || defaultPaxNum;
        const finalQtyStr = `${enteredNum} ${unitStr}`;
        if (existing) {
          currentOrderItems = currentOrderItems.filter(i => i !== existing);
        } else {
          currentOrderItems.push({
            id: "dish_" + Date.now() + "_" + Math.floor(Math.random() * 1000),
            name: dish.name,
            type: "dish",
            category: dish.category || "Dish",
            unit: unitStr,
            quantity: finalQtyStr
          });
        }
        renderDishesPickerList();
        updateOrderFormMenuPreview();
      });

      container.appendChild(card);
    });
  }

  function renderRawMaterialsPickerList() {
    const container = document.getElementById("menuRawPickerList");
    if (!container) return;
    updateItemsCountBadge();

    const inventory = AppState.data.inventory || [];
    const filtered = inventory.filter(item => {
      return !menuRawSearch ||
        item.name.toLowerCase().includes(menuRawSearch.toLowerCase()) ||
        (item.category && item.category.toLowerCase().includes(menuRawSearch.toLowerCase()));
    });

    container.innerHTML = "";
    if (filtered.length === 0) {
      container.innerHTML = `<div style="text-align:center;padding:24px;color:var(--muted);font-size:13px;">No kitchen inventory raw materials found. Add ingredients below or in Settings.</div>`;
      return;
    }

    filtered.forEach(rawItem => {
      const existing = currentOrderItems.find(i => i.type === "raw" && (i.id === rawItem.id || i.name.toLowerCase() === rawItem.name.toLowerCase()));
      const isSelected = Boolean(existing);
      const unitStr = rawItem.unit || "kg";
      let currentQtyNum = 1;
      if (existing && existing.quantity) {
        const match = String(existing.quantity).match(/([\d.]+)/);
        if (match) currentQtyNum = match[1];
      }

      const card = document.createElement("div");
      card.className = `menu-item-picker-card ${isSelected ? "selected" : ""}`;
      const stockVal = rawItem.quantity != null ? rawItem.quantity : (rawItem.stock != null ? rawItem.stock : 0);
      const inStock = stockVal > 0;
      card.innerHTML = `
        <div class="mipc-info">
          <span class="mipc-name">${escapeHtml(rawItem.name)}</span>
          <span class="mipc-category">${escapeHtml(rawItem.category || "Raw Material")} · <strong style="color:${inStock ? '#10b981' : '#ef4444'}">${inStock ? 'Stock: ' + stockVal + ' ' + unitStr : 'Out of stock'}</strong></span>
        </div>
        <div class="mipc-actions">
          <div class="qty-pill-wrap">
            <input type="number" class="mipc-qty-num-input" value="${escapeHtml(String(currentQtyNum))}" min="0.1" step="any">
            <span class="qty-unit-tag">${escapeHtml(unitStr)}</span>
          </div>
          <button type="button" class="mipc-btn">${isSelected ? "✓ Added" : "+ Add"}</button>
        </div>
      `;

      const qtyInput = card.querySelector(".mipc-qty-num-input");
      const actionBtn = card.querySelector(".mipc-btn");

      qtyInput.addEventListener("input", (e) => {
        const val = e.target.value.trim();
        if (existing) {
          existing.quantity = val ? `${val} ${unitStr}` : `1 ${unitStr}`;
          updateOrderFormMenuPreview();
        }
      });

      actionBtn.addEventListener("click", () => {
        triggerHaptic();
        const enteredNum = qtyInput.value.trim() || 1;
        const finalQtyStr = `${enteredNum} ${unitStr}`;
        if (existing) {
          currentOrderItems = currentOrderItems.filter(i => i !== existing);
        } else {
          currentOrderItems.push({
            id: rawItem.id,
            name: rawItem.name,
            type: "raw",
            category: rawItem.category || "Kitchen Inventory",
            quantity: finalQtyStr,
            unit: unitStr,
            stock: stockVal
          });
        }
        renderRawMaterialsPickerList();
        updateOrderFormMenuPreview();
      });

      container.appendChild(card);
    });
  }

  function renderViewMenuContent() {
    const container = document.getElementById("viewMenuContent");
    const subEl = document.getElementById("viewMenuSub");
    if (!container) return;

    const dishes = currentOrderItems.filter(i => i.type !== "raw");
    const rawMaterials = currentOrderItems.filter(i => i.type === "raw");

    const custName = document.getElementById("orderCustomerName")?.value || "Valued Client";
    const eventDate = document.getElementById("orderEventDate")?.value || "2026-11-25";
    const delTime = document.getElementById("orderDeliveryTime")?.value || "12:30 PM";
    const guests = document.getElementById("orderGuestCount")?.value || "250";
    const meal = document.getElementById("orderEventMeal")?.value || "Lunch";
    const venue = document.getElementById("orderVenue")?.value || "To be confirmed";

    if (subEl) {
      subEl.textContent = `PDF Statement · ${dishes.length} Dishes · ${rawMaterials.length} Raw Materials`;
    }

    if (currentOrderItems.length === 0) {
      container.innerHTML = `
        <div style="text-align:center;padding:48px 20px;color:var(--muted);">
          <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" style="opacity:0.3;margin-bottom:12px;">
            <path d="M9 5H7C5.89543 5 5 5.89543 5 7V19C5 20.1046 5.89543 21 7 21H17C18.1046 21 19 20.1046 19 19V7C19 5.89543 18.1046 5 17 5H15"/>
            <rect x="9" y="3" width="6" height="4" rx="1.5"/>
          </svg>
          <p style="font-size:14px;font-weight:600;margin:0 0 4px;">No items added yet</p>
          <p style="font-size:12px;margin:0;">Tap "+ Add More Items" to curate dishes and kitchen ingredients.</p>
        </div>
      `;
      return;
    }

    const totalBill = parseINR(document.getElementById("orderTotalAmount")?.value || 180000);
    const advancePaid = parseINR(document.getElementById("orderAdvancePaid")?.value || 80000);
    const balanceDue = Math.max(0, totalBill - advancePaid);

    let dishesRows = "";
    dishes.forEach((d) => {
      dishesRows += `
        <tr>
          <td style="font-weight:700; color:#0f172a;">${escapeHtml(d.name)}</td>
          <td style="color:#64748b; font-size:12px;">${escapeHtml(d.category || "Dish")}</td>
          <td class="wo-pax-text">${escapeHtml(d.quantity || (guests + " pax"))}</td>
        </tr>
      `;
    });

    let rawChips = "";
    if (rawMaterials.length > 0) {
      rawChips = rawMaterials.map(r => `
        <span class="wo-raw-pill">${escapeHtml(r.name)} · ${escapeHtml(r.quantity || "1 kg")}</span>
      `).join("");
    }

    container.innerHTML = `
      <div class="paper-statement-card paper-menu-card">
        <div class="psc-header-row" style="display:flex; justify-content:space-between; align-items:center; margin-bottom:12px; gap:12px;">
          <h2 class="psc-title" style="font-size:22px; font-weight:800; color:#0f172a; margin:0;">Order Preview</h2>
          <img src="brc_logo.svg" alt="BRC Logo" style="height:26px; width:auto; max-width:140px; object-fit:contain; display:block; flex-shrink:0;">
        </div>

        <div class="psc-details-box" style="margin-bottom:14px;">
          <p class="psc-sub" style="font-size:13px; color:#475569; margin:0 0 3px; width:100%;">BRC specification for <strong>${escapeHtml(custName)}</strong></p>
          <p class="psc-sub muted-sub" style="font-size:12px; color:#64748b; margin:0 0 2px; width:100%;">Event: ${escapeHtml(eventDate)} (${escapeHtml(meal)}) · ${escapeHtml(delTime)}</p>
          <p class="psc-sub muted-sub" style="font-size:12px; color:#64748b; margin:0; width:100%;">Venue: ${escapeHtml(venue)} · Guest Count: ${escapeHtml(guests)} Pax</p>
        </div>

        <div class="psc-balance-summary-grid" style="background:#f8fafc; border:1px solid #e2e8f0; border-radius:8px; padding:12px 14px; margin-bottom:16px; display:flex; flex-direction:column; gap:10px;">
          <div style="display:flex; justify-content:space-between; align-items:center;">
            <div style="text-align:left;">
              <span style="font-size:11px; font-weight:700; color:#64748b; text-transform:uppercase; letter-spacing:0.5px;">Total Bill</span>
              <strong style="display:block; font-size:15px; font-weight:800; color:#0f172a; margin-top:2px;">${formatCurrencyExact(totalBill)}</strong>
            </div>
            <div style="text-align:right;">
              <span style="font-size:11px; font-weight:700; color:#64748b; text-transform:uppercase; letter-spacing:0.5px;">Advance</span>
              <strong style="display:block; font-size:15px; font-weight:800; color:#059669; margin-top:2px;">+${formatCurrencyExact(advancePaid)}</strong>
            </div>
          </div>
          <div style="padding-top:8px; border-top:1px dashed #e2e8f0; text-align:center;">
            <span style="font-size:11px; font-weight:700; color:#64748b; text-transform:uppercase; letter-spacing:0.5px;">Balance Due</span>
            <strong style="display:block; font-size:15px; font-weight:800; color:#dc2626; margin-top:2px;">${formatCurrencyExact(balanceDue)}</strong>
          </div>
        </div>

        ${dishes.length > 0 ? `
          <h3 class="pmc-section-heading" style="font-size:13px; font-weight:800; text-transform:uppercase; color:#475569; letter-spacing:0.5px; margin:16px 0 8px;">Catering Dishes (${dishes.length})</h3>
          <table class="pmc-table">
            <thead>
              <tr>
                <th>Dish Name</th>
                <th>Category</th>
                <th style="text-align:right;">Serving</th>
              </tr>
            </thead>
            <tbody>
              ${dishesRows}
            </tbody>
          </table>
        ` : ''}

        ${rawMaterials.length > 0 ? `
          <h3 class="pmc-section-heading" style="font-size:13px; font-weight:800; text-transform:uppercase; color:#475569; letter-spacing:0.5px; margin:20px 0 8px;">Kitchen Raw Materials (${rawMaterials.length})</h3>
          <div class="wo-raw-chips-grid">
            ${rawChips}
          </div>
        ` : ''}

        <div class="psc-total-row" style="margin-top:20px; padding-top:12px; border-top:1.5px solid #e2e8f0; display:flex; justify-content:space-between; align-items:center;">
          <span class="psc-total-label" style="font-size:12px; font-weight:700; color:#64748b;">Curated Menu Summary</span>
          <span class="psc-total-val" style="font-size:13px; font-weight:800; color:#0f172a;">${dishes.length} Dishes · ${rawMaterials.length} Raw Materials</span>
        </div>

        <div class="psc-footer-row" style="margin-top:14px; display:flex; justify-content:space-between; font-size:11px; color:#94a3b8;">
          <span>Generated by BRC Inventory & Catering</span>
          <span>Page 1</span>
        </div>
      </div>
    `;
  }

  function shareMenuPdf() {
    triggerHaptic();
    const custName = document.getElementById("orderCustomerName")?.value || "Valued Client";
    const eventDate = document.getElementById("orderEventDate")?.value || "2026-11-25";
    const delTime = document.getElementById("orderDeliveryTime")?.value || "12:30 PM";
    const guests = document.getElementById("orderGuestCount")?.value || "250";
    const meal = document.getElementById("orderEventMeal")?.value || "Lunch";
    const venue = document.getElementById("orderVenue")?.value || "To be confirmed";

    const dishes = currentOrderItems.filter(i => i.type !== "raw");
    const raw = currentOrderItems.filter(i => i.type === "raw");

    let text = `*BRC CATERING MENU SPECIFICATION*\n`;
    text += `Customer: ${custName}\n`;
    text += `Event Date: ${eventDate} (${meal}) | ${delTime}\n`;
    text += `Guests: ${guests} Pax | Venue: ${venue}\n\n`;

    if (dishes.length > 0) {
      text += `*CATERING DISHES (${dishes.length}):*\n`;
      dishes.forEach((d, i) => {
        text += `${i + 1}. ${d.name} (${d.category || 'Dish'}) - ${d.quantity || '250 pax'}\n`;
      });
      text += `\n`;
    }

    if (raw.length > 0) {
      text += `*KITCHEN RAW MATERIALS (${raw.length}):*\n`;
      raw.forEach((r, i) => {
        text += `${i + 1}. ${r.name} - ${r.quantity || '1 kg'}\n`;
      });
      text += `\n`;
    }

    text += `Generated by BRC Inventory & Catering Management\n`;

    shareText(`Catering Menu - ${custName}`, text);
    try {
      window.print();
    } catch (e) {
      console.log("Print invoke", e);
    }
  }

  let currentWizardStep = 1;

  function setWizardStep(step) {
    currentWizardStep = step;
    const dishesView = document.getElementById("mptsDishesView");
    const rawView = document.getElementById("mptsRawMaterialsView");
    const titleEl = document.getElementById("wizardHeaderTitle");
    const subEl = document.getElementById("wizardHeaderSubtitle");
    const nextBtn = document.getElementById("doneAddMenuItemsBtn");

    if (step === 1) {
      if (dishesView) dishesView.style.display = "block";
      if (rawView) rawView.style.display = "none";
      if (titleEl) titleEl.textContent = "Catering Dishes";
      if (subEl) subEl.textContent = "Step 1 of 3 · Select dishes for order";
      if (nextBtn) nextBtn.innerHTML = `Next ➔`;
      renderDishesPickerList();
    } else if (step === 2) {
      if (dishesView) dishesView.style.display = "none";
      if (rawView) rawView.style.display = "block";
      if (titleEl) titleEl.textContent = "Kitchen Raw Material";
      if (subEl) subEl.textContent = "Step 2 of 3 · Select raw materials";
      if (nextBtn) nextBtn.innerHTML = `Next ➔`;
      renderRawMaterialsPickerList();
    }
  }

  function initMenuItemsPicker() {
    const openAddBtn = document.getElementById("openAddMenuItemsBtn");
    const openViewBtn = document.getElementById("openViewMenuModalBtn");
    const doneAddBtn = document.getElementById("doneAddMenuItemsBtn");
    const vmAddMoreBtn = document.getElementById("vmAddMoreBtn");
    const vmSharePdfBtn = document.getElementById("vmSharePdfBtn");
    const vmDoneBtn = document.getElementById("vmDoneBtn");
    const wizardBackBtn = document.getElementById("wizardBackBtn");
    const viewMenuBackBtn = document.getElementById("viewMenuBackBtn");

    const dishesSearchInput = document.getElementById("menuDishesSearchInput");
    const rawSearchInput = document.getElementById("menuRawSearchInput");

    const customDishInput = document.getElementById("customDishInput");
    const customDishQtyNum = document.getElementById("customDishQtyNum");
    const addCustomDishBtn = document.getElementById("addCustomDishBtn");

    const customRawInput = document.getElementById("customRawInput");
    const customRawCatSelect = document.getElementById("customRawCatSelect");
    const customRawQtyNum = document.getElementById("customRawQtyNum");
    const customRawUnitSelect = document.getElementById("customRawUnitSelect");
    const addCustomRawBtn = document.getElementById("addCustomRawBtn");

    function openAddMenuItemsModal() {
      triggerHaptic();
      const activeOrder = AppState.activeDetailRecord;
      if (activeOrder) {
        if (activeOrder.itemsList && Array.isArray(activeOrder.itemsList) && activeOrder.itemsList.length > 0) {
          currentOrderItems = JSON.parse(JSON.stringify(activeOrder.itemsList));
        } else if (activeOrder.items && Array.isArray(activeOrder.items) && activeOrder.items.length > 0) {
          currentOrderItems = JSON.parse(JSON.stringify(activeOrder.items));
        } else if (activeOrder.menuItems) {
          currentOrderItems = activeOrder.menuItems.split(",").map((s, idx) => {
            const trimmed = s.trim();
            const match = trimmed.match(/^(.*?)(?:\((.*?)\))?$/);
            const name = (match ? match[1] : trimmed).trim();
            const qty = (match && match[2]) ? match[2].trim() : (activeOrder.guestCount ? `${activeOrder.guestCount} pax` : "250 pax");
            return {
              id: "item_" + Date.now() + "_" + idx,
              name: name,
              type: "dish",
              category: "Menu Dish",
              quantity: qty
            };
          }).filter(i => Boolean(i.name));
        }
      }

      menuDishesSearch = "";
      menuRawSearch = "";
      if (dishesSearchInput) dishesSearchInput.value = "";
      if (rawSearchInput) rawSearchInput.value = "";
      setWizardStep(1);
      openModal("menuItemsModal");
    }
    window.openAddMenuItemsModal = openAddMenuItemsModal;
    window.openAddMenuItemsModalInternal = openAddMenuItemsModal;

    openAddBtn?.addEventListener("click", openAddMenuItemsModal);

    openViewBtn?.addEventListener("click", () => {
      triggerHaptic();
      renderViewMenuContent();
      openModal("viewMenuModal");
    });

    // Next Button in wizard
    doneAddBtn?.addEventListener("click", () => {
      triggerHaptic();
      if (currentWizardStep === 1) {
        setWizardStep(2);
      } else if (currentWizardStep === 2) {
        closeModal("menuItemsModal");
        renderViewMenuContent();
        openModal("viewMenuModal");
      }
    });

    // Wizard Back Button ‹
    wizardBackBtn?.addEventListener("click", () => {
      triggerHaptic();
      if (currentWizardStep === 2) {
        setWizardStep(1);
      } else {
        closeModal("menuItemsModal");
      }
    });

    // View Menu Back Button ‹ (Step 3 -> Step 2)
    viewMenuBackBtn?.addEventListener("click", () => {
      triggerHaptic();
      closeModal("viewMenuModal");
      openModal("menuItemsModal");
      setWizardStep(2);
    });

    // View Menu Done button
    vmDoneBtn?.addEventListener("click", () => {
      triggerHaptic();
      updateOrderFormMenuPreview();

      const activeOrder = AppState.activeDetailRecord;
      if (activeOrder) {
        activeOrder.itemsList = JSON.parse(JSON.stringify(currentOrderItems));
        activeOrder.items = JSON.parse(JSON.stringify(currentOrderItems));
        activeOrder.menuItems = currentOrderItems.map(i => `${i.name}${i.quantity ? ' (' + i.quantity + ')' : ''}`).join(", ");

        const storedOrder = AppState.data.orders.find(o => o.id === activeOrder.id);
        if (storedOrder) {
          storedOrder.itemsList = JSON.parse(JSON.stringify(currentOrderItems));
          storedOrder.items = JSON.parse(JSON.stringify(currentOrderItems));
          storedOrder.menuItems = activeOrder.menuItems;
        }
        saveData();
        renderDetailWorkOrderView(activeOrder);
        renderOrdersTab();
      }

      closeModal("viewMenuModal");
      showNativeToast("Catering menu saved to order");
    });

    vmAddMoreBtn?.addEventListener("click", () => {
      triggerHaptic();
      closeModal("viewMenuModal");
      openModal("menuItemsModal");
      setWizardStep(1);
    });

    vmSharePdfBtn?.addEventListener("click", shareMenuPdf);

    dishesSearchInput?.addEventListener("input", (e) => {
      menuDishesSearch = e.target.value.trim();
      renderDishesPickerList();
    });

    rawSearchInput?.addEventListener("input", (e) => {
      menuRawSearch = e.target.value.trim();
      renderRawMaterialsPickerList();
    });

    document.querySelectorAll("#menuItemsCategoryRow .filter-drop-pill").forEach(pill => {
      pill.addEventListener("click", () => {
        triggerHaptic();
        document.querySelectorAll("#menuItemsCategoryRow .filter-drop-pill").forEach(p => p.classList.remove("active"));
        pill.classList.add("active");
        activeMenuCategory = pill.dataset.cat;
        renderDishesPickerList();
      });
    });

    function handleAddCustomDish() {
      if (!customDishInput) return;
      const name = customDishInput.value.trim();
      if (!name) return;
      const qtyVal = customDishQtyNum ? customDishQtyNum.value.trim() : "";
      const defaultNum = getGuestCountDefaultNumber();
      const finalQty = `${qtyVal || defaultNum} pax`;

      triggerHaptic();
      currentOrderItems.push({
        id: "dish_custom_" + Date.now(),
        name: name,
        type: "dish",
        category: "Special Dish",
        unit: "pax",
        quantity: finalQty
      });

      // Save to master catalog so it is available across the app
      const masterDishes = getCateringDishes();
      if (!masterDishes.some(d => d.name.toLowerCase() === name.toLowerCase())) {
        masterDishes.push({
          id: "dish_" + Date.now(),
          name: name,
          category: "Special Dish",
          unit: "pax"
        });
        saveData();
      }

      customDishInput.value = "";
      renderDishesPickerList();
      updateOrderFormMenuPreview();
      showNativeToast(`Added "${name}" (${finalQty})`);
    }

    addCustomDishBtn?.addEventListener("click", handleAddCustomDish);
    customDishInput?.addEventListener("keydown", (e) => {
      if (e.key === "Enter") {
        e.preventDefault();
        handleAddCustomDish();
      }
    });

    const toggleCreateRawCardBtn = document.getElementById("toggleCreateRawCardBtn");
    const closeCreateRawCardBtn = document.getElementById("closeCreateRawCardBtn");
    const createRawInlineCard = document.getElementById("createRawInlineCard");

    toggleCreateRawCardBtn?.addEventListener("click", () => {
      triggerHaptic();
      if (createRawInlineCard) {
        const isHidden = createRawInlineCard.style.display === "none";
        createRawInlineCard.style.display = isHidden ? "block" : "none";
        if (isHidden && customRawInput) customRawInput.focus();
      }
    });

    closeCreateRawCardBtn?.addEventListener("click", () => {
      triggerHaptic();
      if (createRawInlineCard) createRawInlineCard.style.display = "none";
    });

    function handleAddCustomRaw() {
      if (!customRawInput) return;
      const name = customRawInput.value.trim();
      if (!name) return;
      const cat = customRawCatSelect ? customRawCatSelect.value : "Groceries & Grains";
      const unit = customRawUnitSelect ? customRawUnitSelect.value : "kg";
      const qtyVal = customRawQtyNum ? customRawQtyNum.value.trim() : "5";
      const finalQty = `${qtyVal || "5"} ${unit}`;

      triggerHaptic();

      // Add to inventory if not present
      if (!AppState.data.inventory) AppState.data.inventory = [];
      let invItem = AppState.data.inventory.find(i => i.name.toLowerCase() === name.toLowerCase());
      if (!invItem) {
        invItem = {
          id: "inv_" + Date.now(),
          name: name,
          category: cat,
          quantity: 0,
          unit: unit,
          minStock: 5,
          unitPrice: 100,
          updatedAt: new Date().toISOString()
        };
        AppState.data.inventory.push(invItem);
        saveData();
      }

      currentOrderItems.push({
        id: invItem.id,
        name: name,
        type: "raw",
        category: cat,
        unit: unit,
        quantity: finalQty,
        stock: invItem.quantity
      });

      customRawInput.value = "";
      if (createRawInlineCard) createRawInlineCard.style.display = "none";
      renderRawMaterialsPickerList();
      updateOrderFormMenuPreview();
      showNativeToast(`Added "${name}" (${finalQty})`);
    }

    addCustomRawBtn?.addEventListener("click", handleAddCustomRaw);
    customRawInput?.addEventListener("keydown", (e) => {
      if (e.key === "Enter") {
        e.preventDefault();
        handleAddCustomRaw();
      }
    });
  }

  // Initialize Order Form Custom Dropdowns
  initOrderFormDropdowns();

  // Initialize FinInsight-style Calendar & Time Picker
  initCalendarDateTimePicker();

  // Initialize Menu Items & Raw Materials Picker
  initMenuItemsPicker();

  // Search Inputs (Dynamic all possible criteria)
  document.querySelectorAll(".tab-search-input").forEach(input => {
    input.addEventListener("input", e => {
      AppState.searchQuery = e.target.value.trim();
      renderActiveScreen();
    });
  });

  // Vendor Sort Pills
  document.querySelectorAll("#vendorsPanel .sort-pill").forEach(pill => {
    pill.addEventListener("click", () => {
      triggerHaptic();
      document.querySelectorAll("#vendorsPanel .sort-pill").forEach(p => p.classList.remove("active"));
      pill.classList.add("active");
      AppState.vendorSort = pill.dataset.sort;
      renderVendorsTab();
    });
  });

  // Customer Sort Pills
  document.querySelectorAll("#customersPanel .sort-pill").forEach(pill => {
    pill.addEventListener("click", () => {
      triggerHaptic();
      document.querySelectorAll("#customersPanel .sort-pill").forEach(p => p.classList.remove("active"));
      pill.classList.add("active");
      AppState.customerSort = pill.dataset.sort;
      renderCustomersTab();
    });
  });

  // Inventory Sort Pills
  document.querySelectorAll("#inventoryPanel .sort-pill").forEach(pill => {
    pill.addEventListener("click", () => {
      triggerHaptic();
      document.querySelectorAll("#inventoryPanel .sort-pill").forEach(p => p.classList.remove("active"));
      pill.classList.add("active");
      AppState.invSort = pill.dataset.sort;
      renderInventoryTab();
    });
  });

  // Menu Sort Pills
  document.querySelectorAll("#menuPanel .sort-pill").forEach(pill => {
    pill.addEventListener("click", () => {
      triggerHaptic();
      document.querySelectorAll("#menuPanel .sort-pill").forEach(p => p.classList.remove("active"));
      pill.classList.add("active");
      AppState.menuSort = pill.dataset.sort;
      renderMenuTab();
    });
  });

  // Custom Menu Builder Interactions
  document.getElementById("customMenuCategorySearchInput")?.addEventListener("input", () => {
    renderCategoryDropdownItems();
  });
  document.querySelectorAll("#customMenuFoodTypeGroup .food-type-seg-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      triggerHaptic();
      setCustomMenuFoodType(btn.dataset.food);
    });
  });
  document.getElementById("shareCustomMenuBtn")?.addEventListener("click", () => {
    triggerHaptic();
    shareCustomMenuPdf(null);
  });
  document.getElementById("customMenuForm")?.addEventListener("submit", (e) => {
    e.preventDefault();
    triggerHaptic();
    const id = document.getElementById("customMenuId")?.value;
    const name = (document.getElementById("customMenuName")?.value || "").trim();
    if (!name) {
      showNativeToast("Please enter a Menu Name.");
      return;
    }

    const menuRecord = {
      id: id || ("menu_" + Date.now()),
      name,
      foodType: document.getElementById("customMenuFoodType")?.value || "Veg",
      eventType: document.getElementById("customMenuEventType")?.value || "Wedding",
      sections: {
        welcomeDrink: [...(customMenuDraftSections.welcomeDrink || [])],
        starters: [...(customMenuDraftSections.starters || [])],
        mainCourse: [...(customMenuDraftSections.mainCourse || [])],
        desserts: [...(customMenuDraftSections.desserts || [])]
      },
      updatedAt: new Date().toISOString()
    };

    const list = getCustomMenusList();
    const existingIdx = list.findIndex(m => String(m.id) === String(id));
    if (existingIdx >= 0) {
      list[existingIdx] = { ...list[existingIdx], ...menuRecord };
      showNativeToast(`Updated menu "${name}"`);
    } else {
      list.unshift(menuRecord);
      showNativeToast(`Created menu "${name}"`);
    }

    saveData();
    closeModal("customMenuModal");
    renderMenuTab();
    window.updateGlobalScrollHint?.();
  });

  // Top Hero Profile Button -> Opens Settings
  document.getElementById("heroProfileBtn")?.addEventListener("click", openSettingsPage);

  // Settings Nav -> Back button navigates to Orders
  document.getElementById("settingsBackBtn")?.addEventListener("click", () => {
    switchTab("orders");
  });

  // Settings Appearance 3-way Segment
  document.querySelectorAll(".appearance-seg-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      setAppearanceTheme(btn.dataset.theme);
    });
  });

  document.getElementById("prefExportCsv")?.addEventListener("click", exportLedgerToCsv);
  document.getElementById("prefLoadDemo")?.addEventListener("click", loadDemoData);
  document.getElementById("prefFeedback")?.addEventListener("click", () => {
    shareText("Feedback - BRC Inventory", "Hi, here is my feedback on the app:");
  });

  // Catering & Inventory Config in Settings
  document.getElementById("prefManageDishes")?.addEventListener("click", openManageDishesModal);
  document.getElementById("saveMasterDishBtn")?.addEventListener("click", saveNewMasterDish);
  document.getElementById("saveNewMasterDishBtn")?.addEventListener("click", saveNewMasterDish);
  document.getElementById("prefManageRawMaterials")?.addEventListener("click", () => {
    triggerHaptic();
    closeSettingsPage();
    switchTab("inventory");
    showNativeToast("Manage all kitchen raw materials & inventory units here");
  });

  // Initialize Order Card Status Dropdown
  initOrderCardStatusDropdown();

  // Initialize Venue Map Picker
  let venueMapInstance = null;
  let venueMarkerInstance = null;
  let currentVenueCoords = { lat: 12.9716, lng: 77.5946 }; // Default Bengaluru

  function initVenueMapPicker() {
    const openBtn = document.getElementById("openVenueMapBtn");
    const modal = document.getElementById("venueMapModal");
    const searchInput = document.getElementById("venueMapSearchInput");
    const searchBtn = document.getElementById("venueMapSearchBtn");
    const gpsBtn = document.getElementById("venueGpsBtn");
    const addressText = document.getElementById("venueSelectedAddressText");
    const confirmBtn = document.getElementById("confirmVenueAddressBtn");
    const venueInput = document.getElementById("orderVenue");

    if (!openBtn) return;

    function updateAddressDisplay(addr, coords) {
      if (addressText) addressText.textContent = addr;
      if (coords) currentVenueCoords = coords;
    }

    function reverseGeocode(lat, lng) {
      if (window.AndroidNative && typeof window.AndroidNative.reverseGeocodeNative === "function") {
        window.AndroidNative.reverseGeocodeNative(lat, lng);
      } else {
        fetch(`https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lng}`)
          .then(res => res.json())
          .then(data => {
            if (data && data.display_name) {
              updateAddressDisplay(data.display_name, { lat, lng });
            }
          })
          .catch(() => {
            updateAddressDisplay(`Location (${lat.toFixed(4)}, ${lng.toFixed(4)})`, { lat, lng });
          });
      }
    }

    window.onNativeReverseGeocode = function(addr, lat, lng) {
      if (addr) {
        updateAddressDisplay(addr, { lat, lng });
      }
    };

    let googleRoadmapLayer = null;
    let googleSatelliteLayer = null;
    let isSatelliteActive = false;

    function setupMap() {
      if (typeof L === "undefined") {
        console.warn("Leaflet library not loaded");
        return;
      }
      const container = document.getElementById("venueMapContainer");
      if (!container) return;

      const googlePinIcon = L.divIcon({
        className: "custom-gmap-pin",
        html: `<div style="width:32px;height:42px;display:flex;align-items:center;justify-content:center;filter:drop-shadow(0 4px 8px rgba(0,0,0,0.35));"><svg width="32" height="42" viewBox="0 0 24 32" fill="none"><path d="M12 0C5.373 0 0 5.373 0 12c0 9 12 20 12 20s12-11 12-20c0-6.627-5.373-12-12-12z" fill="#EA4335"/><circle cx="12" cy="11" r="4.5" fill="#FFFFFF"/></svg></div>`,
        iconSize: [32, 42],
        iconAnchor: [16, 42],
        popupAnchor: [0, -38]
      });

      if (!venueMapInstance) {
        venueMapInstance = L.map("venueMapContainer", {
          zoomControl: true
        }).setView([currentVenueCoords.lat, currentVenueCoords.lng], 15);

        // Google Maps Roadmap Layer
        googleRoadmapLayer = L.tileLayer("https://mt{s}.google.com/vt/lyrs=m&x={x}&y={y}&z={z}", {
          maxZoom: 20,
          subdomains: ["0", "1", "2", "3"],
          attribution: "© Google Maps"
        });

        // Google Maps Satellite / Hybrid Layer
        googleSatelliteLayer = L.tileLayer("https://mt{s}.google.com/vt/lyrs=y&x={x}&y={y}&z={z}", {
          maxZoom: 20,
          subdomains: ["0", "1", "2", "3"],
          attribution: "© Google Maps"
        });

        googleRoadmapLayer.addTo(venueMapInstance);

        venueMarkerInstance = L.marker([currentVenueCoords.lat, currentVenueCoords.lng], {
          draggable: true,
          icon: googlePinIcon
        }).addTo(venueMapInstance);

        venueMarkerInstance.on("dragend", (e) => {
          const pos = e.target.getLatLng();
          reverseGeocode(pos.lat, pos.lng);
        });

        venueMapInstance.on("click", (e) => {
          triggerHaptic();
          const pos = e.latlng;
          venueMarkerInstance.setLatLng(pos);
          reverseGeocode(pos.lat, pos.lng);
        });
      } else {
        setTimeout(() => {
          venueMapInstance.invalidateSize();
          venueMapInstance.setView([currentVenueCoords.lat, currentVenueCoords.lng], 15);
          venueMarkerInstance.setLatLng([currentVenueCoords.lat, currentVenueCoords.lng]);
        }, 300);
      }
    }

    const toggleLayerBtn = document.getElementById("toggleMapLayerBtn");
    const mapLayerText = document.getElementById("mapLayerText");
    toggleLayerBtn?.addEventListener("click", () => {
      triggerHaptic();
      if (!venueMapInstance || !googleRoadmapLayer || !googleSatelliteLayer) return;
      isSatelliteActive = !isSatelliteActive;
      if (isSatelliteActive) {
        venueMapInstance.removeLayer(googleRoadmapLayer);
        venueMapInstance.addLayer(googleSatelliteLayer);
        toggleLayerBtn.classList.add("active");
        toggleLayerBtn.setAttribute("title", "Roadmap View");
        if (mapLayerText) mapLayerText.textContent = "Roadmap";
        showNativeToast("Google Satellite view enabled");
      } else {
        venueMapInstance.removeLayer(googleSatelliteLayer);
        venueMapInstance.addLayer(googleRoadmapLayer);
        toggleLayerBtn.classList.remove("active");
        toggleLayerBtn.setAttribute("title", "Satellite View");
        if (mapLayerText) mapLayerText.textContent = "Satellite";
        showNativeToast("Google Roadmap view enabled");
      }
    });

    const openGmapsBtn = document.getElementById("openExternalGmapsBtn");
    openGmapsBtn?.addEventListener("click", () => {
      triggerHaptic();
      const addr = (addressText ? addressText.textContent : "") || "Banquet Hall";
      if (window.AndroidNative && typeof window.AndroidNative.openGoogleMapsLocation === "function") {
        window.AndroidNative.openGoogleMapsLocation(currentVenueCoords.lat, currentVenueCoords.lng, addr);
      } else {
        window.open(`https://www.google.com/maps/search/?api=1&query=${currentVenueCoords.lat},${currentVenueCoords.lng}`, "_blank");
      }
    });

    function loadLeafletIfNeeded(onReady) {
      if (typeof L !== "undefined") {
        onReady();
        return;
      }
      showNativeToast("Loading map...");
      const link = document.createElement("link");
      link.rel = "stylesheet";
      link.href = "https://unpkg.com/leaflet@1.9.4/dist/leaflet.css";
      document.head.appendChild(link);

      const script = document.createElement("script");
      script.src = "https://unpkg.com/leaflet@1.9.4/dist/leaflet.js";
      script.onload = () => {
        onReady();
      };
      script.onerror = () => {
        console.warn("Leaflet map CDN unavailable");
        showNativeToast("Map offline: Choose popular venue or type address");
      };
      document.head.appendChild(script);
    }

    openBtn.addEventListener("click", () => {
      triggerHaptic();
      openModal("venueMapModal");
      loadLeafletIfNeeded(() => {
        setTimeout(setupMap, 200);
      });
    });

    function applyLocationCoords(lat, lng, toastMsg) {
      currentVenueCoords = { lat, lng };
      if (venueMapInstance && venueMarkerInstance) {
        venueMapInstance.setView([lat, lng], 16);
        venueMarkerInstance.setLatLng([lat, lng]);
      }
      reverseGeocode(lat, lng);
      showNativeToast(toastMsg || "GPS Location pinned!");
    }

    window.onNativeLocationReceived = function(lat, lng) {
      applyLocationCoords(lat, lng, "Location pinned!");
    };

    gpsBtn?.addEventListener("click", () => {
      triggerHaptic();
      showNativeToast("Fetching current GPS location...");
      let locationHandled = false;
      window.onNativeLocationReceived = function(lat, lng) {
        locationHandled = true;
        applyLocationCoords(lat, lng, "GPS Location pinned!");
      };

      if (window.AndroidNative && typeof window.AndroidNative.requestCurrentLocation === "function") {
        window.AndroidNative.requestCurrentLocation();
        setTimeout(() => {
          if (!locationHandled && navigator.geolocation) {
            navigator.geolocation.getCurrentPosition(
              (pos) => {
                if (!locationHandled) {
                  locationHandled = true;
                  applyLocationCoords(pos.coords.latitude, pos.coords.longitude, "GPS Location pinned!");
                }
              },
              (err) => {
                if (!locationHandled) {
                  console.warn("Geolocation error:", err);
                  showNativeToast("Could not get GPS location. Select on map.");
                }
              },
              { enableHighAccuracy: true, timeout: 8000, maximumAge: 0 }
            );
          }
        }, 2000);
      } else if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(
          (pos) => {
            applyLocationCoords(pos.coords.latitude, pos.coords.longitude, "GPS Location pinned!");
          },
          (err) => {
            console.warn("Geolocation error:", err);
            showNativeToast("Could not get GPS location. Select on map.");
          },
          { enableHighAccuracy: true, timeout: 10000, maximumAge: 0 }
        );
      } else {
        showNativeToast("Geolocation not supported by device");
      }
    });

    const suggestionsBox = document.getElementById("venueSearchSuggestions");
    const clearSearchBtn = document.getElementById("venueMapClearSearchBtn");
    let searchDebounceTimer = null;
    let activeSearchAbort = null;
    let activeSuggestIndex = -1;
    let currentRenderedSuggestions = [];
    let lastSearchSeq = 0;

    const localPopularVenues = [
      { title: "Grand Crystal Hall", subtitle: "MG Road, Bengaluru", fullAddress: "Grand Crystal Hall, MG Road, Bengaluru", lat: 12.9756, lng: 77.6066, typeTag: "Banquet Hall" },
      { title: "Royal Palace Convention Center", subtitle: "Main Road, Bengaluru", fullAddress: "Royal Palace Convention Center, Main Road, Bengaluru", lat: 12.9912, lng: 77.5891, typeTag: "Convention" },
      { title: "TechCorp Auditorium", subtitle: "Ecospace, Bellandur, Bengaluru", fullAddress: "TechCorp Auditorium, Ecospace, Bellandur, Bengaluru", lat: 12.9260, lng: 77.6836, typeTag: "Auditorium" },
      { title: "Green Villa Garden Lawn", subtitle: "Koramangala, Bengaluru", fullAddress: "Green Villa Garden Lawn, Koramangala, Bengaluru", lat: 12.9352, lng: 77.6245, typeTag: "Garden Lawn" },
      { title: "Palace Grounds", subtitle: "Jayamahal, Bengaluru", fullAddress: "Palace Grounds, Jayamahal, Bengaluru", lat: 13.0035, lng: 77.5891, typeTag: "Event Ground" },
      { title: "Taj West End Banquet", subtitle: "Race Course Rd, Bengaluru", fullAddress: "Taj West End, Race Course Road, Bengaluru", lat: 12.9830, lng: 77.5833, typeTag: "Hotel" },
      { title: "The Leela Palace Ballroom", subtitle: "Old Airport Rd, Kodihalli, Bengaluru", fullAddress: "The Leela Palace, Old Airport Road, Bengaluru", lat: 12.9606, lng: 77.6484, typeTag: "Hotel" },
      { title: "ITC Gardenia Banquet Hall", subtitle: "Residency Rd, Bengaluru", fullAddress: "ITC Gardenia, Residency Road, Bengaluru", lat: 12.9680, lng: 77.5960, typeTag: "Hotel" },
      { title: "JW Marriott Grand Ballroom", subtitle: "Vittal Mallya Rd, Bengaluru", fullAddress: "JW Marriott Hotel, Vittal Mallya Road, Bengaluru", lat: 12.9719, lng: 77.5955, typeTag: "Hotel" },
      { title: "White Petals", subtitle: "Palace Grounds, Bellary Rd, Bengaluru", fullAddress: "White Petals, Palace Grounds, Bengaluru", lat: 13.0068, lng: 77.5878, typeTag: "Banquet Hall" },
      { title: "Princess Shrine", subtitle: "Mekhri Circle, Palace Grounds, Bengaluru", fullAddress: "Princess Shrine, Palace Grounds, Bengaluru", lat: 13.0089, lng: 77.5867, typeTag: "Convention" },
      { title: "Manpho Convention Centre", subtitle: "Manyata Tech Park Rd, Nagavara, Bengaluru", fullAddress: "Manpho Convention Centre, Nagavara, Bengaluru", lat: 13.0425, lng: 77.6208, typeTag: "Convention" },
      { title: "Gayathri Vihar", subtitle: "Palace Grounds, Near Mekhri Circle, Bengaluru", fullAddress: "Gayathri Vihar, Palace Grounds, Bengaluru", lat: 13.0041, lng: 77.5882, typeTag: "Event Ground" }
    ];

    function safeEscape(str) {
      return typeof escapeHtml === "function"
        ? escapeHtml(String(str || ""))
        : String(str || "").replace(/[&<>"']/g, ch => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", "\"": "&quot;", "'": "&#39;" }[ch]));
    }

    function updateClearBtnVisibility() {
      if (!clearSearchBtn || !searchInput) return;
      clearSearchBtn.style.display = searchInput.value.trim().length > 0 ? "inline-flex" : "none";
    }

    function highlightMatch(text, query) {
      const str = String(text || "");
      const tokens = String(query || "").trim().split(/\s+/).filter(t => t.length >= 1);
      if (!tokens.length) return safeEscape(str);
      const escapedTokens = tokens.map(t => t.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"));
      const re = new RegExp("(" + escapedTokens.join("|") + ")", "gi");
      let result = "";
      let lastIdx = 0;
      let m;
      while ((m = re.exec(str)) !== null) {
        if (m.index > lastIdx) {
          result += safeEscape(str.slice(lastIdx, m.index));
        }
        result += `<span class="vsi-match">${safeEscape(m[0])}</span>`;
        lastIdx = re.lastIndex;
        if (m[0].length === 0) break;
      }
      if (lastIdx < str.length) {
        result += safeEscape(str.slice(lastIdx));
      }
      return result;
    }

    function formatTypeTag(rawType, rawClass) {
      const val = String(rawType || rawClass || "").toLowerCase();
      if (!val) return "Place";
      if (val.includes("hotel") || val.includes("resort")) return "Hotel";
      if (val.includes("banquet") || val.includes("hall") || val.includes("community") || val.includes("events_venue") || val.includes("conference")) return "Venue";
      if (val.includes("restaurant") || val.includes("cafe")) return "Dining";
      if (val.includes("road") || val.includes("street") || val.includes("primary") || val.includes("secondary") || val.includes("residential") || val === "highway") return "Road";
      if (val.includes("suburb") || val.includes("neighbourhood") || val.includes("quarter") || val.includes("locality") || val.includes("district")) return "Locality";
      if (val.includes("city") || val.includes("town") || val.includes("village")) return "City";
      return val.replace(/_/g, " ").replace(/\b\w/g, c => c.toUpperCase()).slice(0, 14);
    }

    function hideSuggestions() {
      if (!suggestionsBox) return;
      suggestionsBox.style.display = "none";
      suggestionsBox.innerHTML = "";
      activeSuggestIndex = -1;
      currentRenderedSuggestions = [];
    }

    function updateActiveSuggestionHighlight() {
      if (!suggestionsBox) return;
      const rows = suggestionsBox.querySelectorAll(".venue-suggestion-item");
      rows.forEach((row, idx) => {
        row.classList.toggle("kbd-active", idx === activeSuggestIndex);
      });
      if (activeSuggestIndex >= 0 && rows[activeSuggestIndex]) {
        rows[activeSuggestIndex].scrollIntoView({ block: "nearest" });
      }
    }

    function selectVenueSuggestion(sel) {
      if (!sel) return;
      triggerHaptic();
      if (searchInput) searchInput.value = sel.title;
      updateClearBtnVisibility();
      hideSuggestions();

      if (sel.isCustomTextFallback) {
        updateAddressDisplay(sel.fullAddress || sel.title, currentVenueCoords);
        showNativeToast("Venue name set: " + sel.title);
        return;
      }

      if (sel.lat && sel.lng && (sel.lat !== 0 || sel.lng !== 0)) {
        applyLocationCoords(sel.lat, sel.lng, "Location pinned: " + sel.title);
        updateAddressDisplay(sel.fullAddress || sel.title, { lat: sel.lat, lng: sel.lng });
      } else if (sel.googlePlaceId && typeof getGooglePlacesApiKey === "function" && getGooglePlacesApiKey()) {
        showNativeToast("Pinning Google Maps location...");
        fetch(`https://places.googleapis.com/v1/places/${encodeURIComponent(sel.googlePlaceId)}`, {
          method: "GET",
          headers: {
            "X-Goog-Api-Key": getGooglePlacesApiKey(),
            "X-Goog-FieldMask": "displayName,formattedAddress,location"
          }
        })
          .then(r => r.ok ? r.json() : null)
          .then(place => {
            if (place && place.location && typeof place.location.latitude === "number") {
              const lat = place.location.latitude;
              const lng = place.location.longitude;
              const addrText = place.formattedAddress || sel.fullAddress || sel.title;
              applyLocationCoords(lat, lng, "Location pinned: " + sel.title);
              updateAddressDisplay(addrText, { lat, lng });
            } else {
              updateAddressDisplay(sel.fullAddress || sel.title);
            }
          })
          .catch(() => {
            updateAddressDisplay(sel.fullAddress || sel.title);
          });
      } else if (sel.magicKey) {
        showNativeToast("Pinning location...");
        const url = `https://geocode.arcgis.com/arcgis/rest/services/World/GeocodeServer/findAddressCandidates?magicKey=${encodeURIComponent(sel.magicKey)}&SingleLine=${encodeURIComponent(sel.rawText || sel.fullAddress || sel.title)}&outFields=PlaceName,Place_addr,Type&maxLocations=1&f=json`;
        fetch(url)
          .then(r => r.ok ? r.json() : null)
          .then(data => {
            const cand = data && Array.isArray(data.candidates) ? data.candidates[0] : null;
            if (cand && cand.location) {
              const lat = parseFloat(cand.location.y);
              const lng = parseFloat(cand.location.x);
              const addrText = (cand.attributes && cand.attributes.Place_addr)
                ? `${sel.title}, ${cand.attributes.Place_addr}`
                : (sel.fullAddress || sel.title);
              applyLocationCoords(lat, lng, "Location pinned: " + sel.title);
              updateAddressDisplay(addrText, { lat, lng });
            } else {
              updateAddressDisplay(sel.fullAddress || sel.title);
            }
          })
          .catch(() => {
            updateAddressDisplay(sel.fullAddress || sel.title);
          });
      } else if (window.AndroidNative && typeof window.AndroidNative.geocodeAddress === "function") {
        showNativeToast("Locating on Google Maps...");
        window.AndroidNative.geocodeAddress(sel.fullAddress || sel.title);
      } else {
        fetch(`https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(sel.fullAddress || sel.title)}&limit=1`)
          .then(r => r.json())
          .then(res => {
            if (res && res[0]) {
              const lat = parseFloat(res[0].lat);
              const lng = parseFloat(res[0].lon);
              applyLocationCoords(lat, lng, "Location pinned: " + sel.title);
              updateAddressDisplay(res[0].display_name, { lat, lng });
            } else {
              updateAddressDisplay(sel.fullAddress || sel.title);
            }
          })
          .catch(() => {
            updateAddressDisplay(sel.fullAddress || sel.title);
          });
      }
    }

    function renderSuggestions(items, opts = {}) {
      if (!suggestionsBox) return;
      const list = Array.isArray(items) ? items : [];
      currentRenderedSuggestions = list;
      activeSuggestIndex = -1;

      if (list.length === 0 && !opts.loading && !opts.emptyMessage) {
        hideSuggestions();
        return;
      }

      let html = "";
      if (opts.header && list.length > 0) {
        html += `<div class="vss-section-header">${safeEscape(opts.header)}</div>`;
      }

      html += list.map((it, idx) => `
        <div class="venue-suggestion-item" data-idx="${idx}" role="option">
          <div class="vsi-pin-icon">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5a2.5 2.5 0 0 1 0-5 2.5 2.5 0 0 1 0 5z"/>
            </svg>
          </div>
          <div class="vsi-body">
            <div class="vsi-title">${highlightMatch(it.title, opts.query)}</div>
            <div class="vsi-subtitle">${safeEscape(it.subtitle || it.fullAddress)}</div>
          </div>
          ${it.typeTag ? `<span class="vsi-type-tag">${safeEscape(it.typeTag)}</span>` : ""}
        </div>
      `).join("");

      if (opts.loading) {
        html += `
          <div class="vss-status-row">
            <span class="vss-spinner"></span>
            <span>Searching matching places...</span>
          </div>
        `;
      } else if (list.length === 0 && opts.emptyMessage) {
        html += `<div class="vss-status-row"><span>${safeEscape(opts.emptyMessage)}</span></div>`;
      }

      suggestionsBox.innerHTML = html;
      suggestionsBox.style.display = "block";

      suggestionsBox.querySelectorAll(".venue-suggestion-item").forEach(itemEl => {
        itemEl.addEventListener("mousedown", (e) => {
          e.preventDefault();
          e.stopPropagation();
          const idx = parseInt(itemEl.dataset.idx, 10);
          selectVenueSuggestion(currentRenderedSuggestions[idx]);
        });
      });
    }

    function getAllLocalVenues() {
      const merged = [...localPopularVenues];
      try {
        const orders = (typeof AppState !== "undefined" && AppState.data && Array.isArray(AppState.data.orders))
          ? AppState.data.orders
          : [];
        orders.forEach(o => {
          const v = String(o.venue || (o.transport && o.transport.dropLocation) || "").trim();
          if (!v || v.length < 3) return;
          const parts = v.split(",").map(s => s.trim()).filter(Boolean);
          const title = parts[0] || v;
          if (merged.some(m => m.title.toLowerCase() === title.toLowerCase())) return;
          merged.push({
            title,
            subtitle: parts.slice(1).join(", ") || "Saved Order Venue",
            fullAddress: v,
            lat: Number(o.venueLat) || 0,
            lng: Number(o.venueLng) || 0,
            typeTag: "Saved Venue"
          });
        });
      } catch (_) {}
      return merged;
    }

    function inferPlaceTypeTag(text) {
      const t = String(text || "").toLowerCase();
      if (/\b(hotel|taj|leela|marriott|oberoi|sheraton|itc|radisson|hyatt|novotel|shangri)\b/.test(t)) return "Hotel";
      if (/\b(caterer|caterers|catering|kitchen|bakery|sweets)\b/.test(t)) return "Caterers";
      if (/\b(hall|mantapa|convention|palace|auditorium|resort|lawn|banquet|club|mahal)\b/.test(t)) return "Venue";
      if (/\b(metro|station|airport|junction|bus stand)\b/.test(t)) return "Transit";
      if (/\b(road|rd|street|st|avenue|cross|lane|highway|circle)\b/.test(t)) return "Road";
      if (/\b(hospital|clinic|college|school|university|church|temple|mosque)\b/.test(t)) return "Landmark";
      return "Place";
    }

    function parseArcGisSuggestions(suggestions) {
      if (!Array.isArray(suggestions)) return [];
      return suggestions
        .filter(s => s && s.text && !s.isCollection)
        .map(s => {
          const rawText = String(s.text).trim();
          const cleaned = rawText.replace(/,\s*(IND|India)$/i, "").trim();
          const parts = cleaned.split(",").map(p => p.trim()).filter(Boolean);
          const title = parts[0] || cleaned;
          const subtitle = parts.slice(1).join(", ") || "Bengaluru, Karnataka";
          return {
            title,
            subtitle,
            fullAddress: cleaned,
            rawText,
            magicKey: s.magicKey || "",
            lat: 0,
            lng: 0,
            typeTag: inferPlaceTypeTag(title + " " + subtitle)
          };
        })
        .filter(it => it.title);
    }

    function parseNominatimResults(res, fallbackQuery) {
      if (!Array.isArray(res)) return [];
      return res.map(item => {
        const parts = (item.display_name || "").split(",").map(s => s.trim());
        let title = item.name || parts[0] || fallbackQuery;
        let subParts = parts.slice(1);
        if (/^\d+$/.test(title) && parts.length > 1) {
          title = parts[1];
          subParts = [parts[0], ...parts.slice(2)];
        }
        const sub = subParts.filter(s => s.toLowerCase() !== "india").slice(0, 4).join(", ");
        return {
          title,
          subtitle: sub || "India",
          fullAddress: item.display_name,
          lat: parseFloat(item.lat),
          lng: parseFloat(item.lon),
          typeTag: formatTypeTag(item.type, item.class)
        };
      }).filter(it => it.title && !isNaN(it.lat) && !isNaN(it.lng));
    }

    function mergeVenueSuggestions(primary, secondary) {
      const merged = [...primary];
      secondary.forEach(it => {
        const normTitle = it.title.toLowerCase().trim();
        const normSub = String(it.subtitle || "").toLowerCase().trim().slice(0, 24);
        const dup = merged.some(c => {
          const sameTitle = c.title.toLowerCase().trim() === normTitle;
          if (sameTitle && (!normSub || String(c.subtitle || "").toLowerCase().trim().slice(0, 24) === normSub)) {
            return true;
          }
          if (c.lat && c.lng && it.lat && it.lng) {
            return Math.abs(c.lat - it.lat) < 0.0012 && Math.abs(c.lng - it.lng) < 0.0012 && normTitle.slice(0, 8) === c.title.toLowerCase().trim().slice(0, 8);
          }
          return false;
        });
        if (!dup) merged.push(it);
      });
      return merged;
    }

    window.onNativePlaceSuggestions = function(nativeItems) {
      if (!nativeItems || !Array.isArray(nativeItems)) return;
      const rawQ = searchInput ? searchInput.value.trim() : "";
      const q = rawQ.toLowerCase();
      const localMatches = q ? getAllLocalVenues().filter(v =>
        v.title.toLowerCase().includes(q) || v.subtitle.toLowerCase().includes(q)
      ) : [];

      const combined = mergeVenueSuggestions(localMatches, nativeItems);
      if (combined.length > 0) {
        renderSuggestions(combined.slice(0, 8), { query: rawQ });
      }
    };

    window.onNativeGeocodeResult = function(lat, lng, fullAddr) {
      if (lat && lng) {
        applyLocationCoords(lat, lng, "Location pinned!");
        if (fullAddr) {
          updateAddressDisplay(fullAddr, { lat, lng });
        }
      }
    };

    function fetchAddressSuggestions(q) {
      if (activeSearchAbort) {
        try { activeSearchAbort.abort(); } catch (_) {}
        activeSearchAbort = null;
      }

      const allLocal = getAllLocalVenues();
      if (!q || q.length === 0) {
        renderSuggestions(allLocal.slice(0, 7), {
          header: "Popular & Recent Venues",
          query: ""
        });
        return;
      }

      const lower = q.toLowerCase();
      const tokens = lower.split(/\s+/).filter(Boolean);
      const localMatches = allLocal.filter(v => {
        const hay = (v.title + " " + v.subtitle).toLowerCase();
        return tokens.every(t => hay.includes(t));
      });

      if (q.length < 2) {
        renderSuggestions(localMatches.slice(0, 6), {
          header: localMatches.length ? "Matching Venues" : undefined,
          query: q,
          emptyMessage: localMatches.length ? undefined : "Type at least 2 characters to search places..."
        });
        return;
      }

      const seq = ++lastSearchSeq;
      renderSuggestions(localMatches, {
        query: q,
        loading: true
      });

      if (window.AndroidNative && typeof window.AndroidNative.searchPlaces === "function") {
        window.AndroidNative.searchPlaces(q);
        return;
      }

      const controller = new AbortController();
      activeSearchAbort = controller;
      const timeoutId = setTimeout(() => {
        try { controller.abort(); } catch (_) {}
      }, 4500);

      const biasLat = (currentVenueCoords && currentVenueCoords.lat) ? currentVenueCoords.lat : 12.9716;
      const biasLng = (currentVenueCoords && currentVenueCoords.lng) ? currentVenueCoords.lng : 77.5946;

      const gApiKey = typeof getGooglePlacesApiKey === "function" ? getGooglePlacesApiKey() : "";
      let pool = [...localMatches];
      let pendingProviders = gApiKey ? 3 : 2;

      const updateLiveDropdown = () => {
        if (seq !== lastSearchSeq) return;
        const stillLoading = pendingProviders > 0 && pool.length === 0;
        let displayList = pool.slice(0, 8);
        if (pendingProviders === 0) {
          const hasExactTitle = displayList.some(it => it.title.toLowerCase() === lower);
          if (!hasExactTitle && displayList.length < 8) {
            displayList.push({
              title: q,
              subtitle: gApiKey
                ? "Use this custom venue / address on current map pin"
                : "Use custom name on map pin (or tap API Key for Google Maps Places)",
              fullAddress: q,
              isCustomTextFallback: true,
              typeTag: "Custom"
            });
          }
        }
        renderSuggestions(displayList, {
          query: q,
          loading: stillLoading
        });
      };

      if (gApiKey) {
        fetch("https://places.googleapis.com/v1/places:autocomplete", {
          method: "POST",
          signal: controller.signal,
          headers: {
            "Content-Type": "application/json",
            "X-Goog-Api-Key": gApiKey,
            "X-Goog-FieldMask": "suggestions.placePrediction.placeId,suggestions.placePrediction.text,suggestions.placePrediction.structuredFormat,suggestions.placePrediction.types"
          },
          body: JSON.stringify({
            input: q,
            locationBias: {
              circle: {
                center: { latitude: biasLat, longitude: biasLng },
                radius: 50000.0
              }
            }
          })
        })
          .then(async r => {
            if (!r.ok) {
              const errData = await r.json().catch(() => null);
              if (errData && errData.error && errData.error.message && seq === lastSearchSeq) {
                console.warn("Google Places Autocomplete error:", errData.error.message);
              }
              return [];
            }
            const data = await r.json();
            const suggs = Array.isArray(data?.suggestions) ? data.suggestions : [];
            return suggs
              .filter(s => s && s.placePrediction)
              .map(s => {
                const pred = s.placePrediction;
                const mainText = pred.structuredFormat?.mainText?.text || pred.text?.text || "";
                const secondaryText = pred.structuredFormat?.secondaryText?.text || "";
                return {
                  title: mainText,
                  subtitle: secondaryText || pred.text?.text || "Google Maps",
                  fullAddress: pred.text?.text || [mainText, secondaryText].filter(Boolean).join(", "),
                  googlePlaceId: pred.placeId || "",
                  lat: 0,
                  lng: 0,
                  typeTag: inferPlaceTypeTag(mainText + " " + secondaryText + " " + (pred.types || []).join(" "))
                };
              })
              .filter(it => it.title && it.googlePlaceId);
          })
          .catch(() => [])
          .then(gList => {
            pendingProviders = Math.max(0, pendingProviders - 1);
            if (seq !== lastSearchSeq) return;
            if (gList.length > 0) {
              pool = mergeVenueSuggestions(gList, pool);
            }
            if (pendingProviders === 0) clearTimeout(timeoutId);
            updateLiveDropdown();
          });
      }

      const arcgisUrl = `https://geocode.arcgis.com/arcgis/rest/services/World/GeocodeServer/suggest?text=${encodeURIComponent(q)}&location=${biasLng},${biasLat}&maxSuggestions=8&f=json`;
      const nominatimUrl = `https://nominatim.openstreetmap.org/search?format=json&addressdetails=1&q=${encodeURIComponent(q)}&limit=5`;

      fetch(arcgisUrl, { signal: controller.signal })
        .then(r => r.ok ? r.json() : null)
        .then(data => data && data.suggestions ? parseArcGisSuggestions(data.suggestions) : [])
        .catch(() => [])
        .then(arcList => {
          pendingProviders = Math.max(0, pendingProviders - 1);
          if (seq !== lastSearchSeq) return;
          if (arcList.length > 0) {
            pool = mergeVenueSuggestions(pool, arcList);
          }
          if (pendingProviders === 0) clearTimeout(timeoutId);
          updateLiveDropdown();
        });

      fetch(nominatimUrl, { signal: controller.signal })
        .then(r => r.ok ? r.json() : null)
        .then(data => parseNominatimResults(data, q))
        .catch(() => [])
        .then(nomList => {
          pendingProviders = Math.max(0, pendingProviders - 1);
          if (seq !== lastSearchSeq) return;
          if (nomList.length > 0) {
            pool = mergeVenueSuggestions(pool, nomList);
          }
          if (pendingProviders === 0) clearTimeout(timeoutId);
          updateLiveDropdown();
        });
    }

    searchInput?.addEventListener("input", (e) => {
      updateClearBtnVisibility();
      clearTimeout(searchDebounceTimer);
      const val = e.target.value.trim();
      searchDebounceTimer = setTimeout(() => {
        fetchAddressSuggestions(val);
      }, 140);
    });

    searchInput?.addEventListener("focus", () => {
      updateClearBtnVisibility();
      const val = searchInput.value.trim();
      fetchAddressSuggestions(val);
    });

    clearSearchBtn?.addEventListener("click", (e) => {
      e.preventDefault();
      e.stopPropagation();
      if (searchInput) {
        searchInput.value = "";
        searchInput.focus();
      }
      updateClearBtnVisibility();
      fetchAddressSuggestions("");
    });

    document.addEventListener("click", (e) => {
      if (
        suggestionsBox &&
        !suggestionsBox.contains(e.target) &&
        e.target !== searchInput &&
        e.target !== clearSearchBtn
      ) {
        hideSuggestions();
      }
    });

    function performSearch() {
      const query = searchInput ? searchInput.value.trim() : "";
      if (!query) return;
      hideSuggestions();
      triggerHaptic();
      showNativeToast(`Searching places for "${query}"...`);

      if (window.AndroidNative && typeof window.AndroidNative.geocodeAddress === "function") {
        window.AndroidNative.geocodeAddress(query);
      } else {
        const biasLat = (currentVenueCoords && currentVenueCoords.lat) ? currentVenueCoords.lat : 12.9716;
        const biasLng = (currentVenueCoords && currentVenueCoords.lng) ? currentVenueCoords.lng : 77.5946;
        const gApiKey = typeof getGooglePlacesApiKey === "function" ? getGooglePlacesApiKey() : "";

        const runFallbackSearch = () => {
          fetch(`https://geocode.arcgis.com/arcgis/rest/services/World/GeocodeServer/findAddressCandidates?SingleLine=${encodeURIComponent(query)}&location=${biasLng},${biasLat}&outFields=PlaceName,Place_addr&maxLocations=1&f=json`)
            .then(res => res.ok ? res.json() : null)
            .then(data => {
              const cand = data && Array.isArray(data.candidates) ? data.candidates[0] : null;
              if (cand && cand.location) {
                const lat = parseFloat(cand.location.y);
                const lng = parseFloat(cand.location.x);
                const addr = (cand.attributes && cand.attributes.Place_addr)
                  ? `${cand.address}, ${cand.attributes.Place_addr}`
                  : cand.address;
                applyLocationCoords(lat, lng, "Found location!");
                updateAddressDisplay(addr || query, { lat, lng });
                return null;
              }
              return fetch(`https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(query)}&limit=1`).then(r => r.json());
            })
            .then(results => {
              if (!results) return;
              if (results.length > 0) {
                const first = results[0];
                const lat = parseFloat(first.lat);
                const lng = parseFloat(first.lon);
                applyLocationCoords(lat, lng, "Found location!");
                updateAddressDisplay(first.display_name, { lat, lng });
                showNativeToast("Found location!");
              } else {
                updateAddressDisplay(query);
                showNativeToast("Location set to search query");
              }
            })
            .catch(() => {
              updateAddressDisplay(query);
              showNativeToast("Using entered address text");
            });
        };

        if (gApiKey) {
          fetch("https://places.googleapis.com/v1/places:autocomplete", {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
              "X-Goog-Api-Key": gApiKey,
              "X-Goog-FieldMask": "suggestions.placePrediction.placeId,suggestions.placePrediction.text"
            },
            body: JSON.stringify({
              input: query,
              locationBias: {
                circle: {
                  center: { latitude: biasLat, longitude: biasLng },
                  radius: 50000.0
                }
              }
            })
          })
            .then(r => r.ok ? r.json() : null)
            .then(data => {
              const firstPred = data && Array.isArray(data.suggestions) && data.suggestions[0]?.placePrediction;
              if (!firstPred || !firstPred.placeId) {
                runFallbackSearch();
                return null;
              }
              return fetch(`https://places.googleapis.com/v1/places/${encodeURIComponent(firstPred.placeId)}`, {
                method: "GET",
                headers: {
                  "X-Goog-Api-Key": gApiKey,
                  "X-Goog-FieldMask": "displayName,formattedAddress,location"
                }
              }).then(r => r.ok ? r.json() : null);
            })
            .then(place => {
              if (!place) return;
              if (place.location && typeof place.location.latitude === "number") {
                const lat = place.location.latitude;
                const lng = place.location.longitude;
                applyLocationCoords(lat, lng, "Found location!");
                updateAddressDisplay(place.formattedAddress || query, { lat, lng });
              } else {
                runFallbackSearch();
              }
            })
            .catch(runFallbackSearch);
        } else {
          runFallbackSearch();
        }
      }
    }

    searchBtn?.addEventListener("click", performSearch);
    searchInput?.addEventListener("keydown", (e) => {
      if (e.key === "ArrowDown" && currentRenderedSuggestions.length > 0) {
        e.preventDefault();
        activeSuggestIndex = (activeSuggestIndex + 1) % currentRenderedSuggestions.length;
        updateActiveSuggestionHighlight();
      } else if (e.key === "ArrowUp" && currentRenderedSuggestions.length > 0) {
        e.preventDefault();
        activeSuggestIndex = activeSuggestIndex <= 0 ? currentRenderedSuggestions.length - 1 : activeSuggestIndex - 1;
        updateActiveSuggestionHighlight();
      } else if (e.key === "Escape") {
        hideSuggestions();
      } else if (e.key === "Enter") {
        e.preventDefault();
        if (activeSuggestIndex >= 0 && currentRenderedSuggestions[activeSuggestIndex]) {
          selectVenueSuggestion(currentRenderedSuggestions[activeSuggestIndex]);
        } else if (currentRenderedSuggestions.length > 0 && suggestionsBox && suggestionsBox.style.display !== "none") {
          selectVenueSuggestion(currentRenderedSuggestions[0]);
        } else {
          performSearch();
        }
      }
    });

    document.querySelectorAll(".qv-pill").forEach(pill => {
      pill.addEventListener("click", () => {
        triggerHaptic();
        const addr = pill.dataset.addr || pill.textContent.trim();
        updateAddressDisplay(addr);
        if (addr.includes("Grand Crystal")) currentVenueCoords = { lat: 12.9756, lng: 77.6066 };
        else if (addr.includes("Royal Palace")) currentVenueCoords = { lat: 12.9912, lng: 77.5891 };
        else if (addr.includes("TechCorp")) currentVenueCoords = { lat: 12.9260, lng: 77.6835 };
        else if (addr.includes("Green Villa")) currentVenueCoords = { lat: 12.9352, lng: 77.6245 };
        else if (addr.includes("Palace Grounds")) currentVenueCoords = { lat: 13.0035, lng: 77.5891 };

        if (venueMapInstance && venueMarkerInstance) {
          venueMapInstance.setView([currentVenueCoords.lat, currentVenueCoords.lng], 15);
          venueMarkerInstance.setLatLng([currentVenueCoords.lat, currentVenueCoords.lng]);
        }
      });
    });

    confirmBtn?.addEventListener("click", () => {
      triggerHaptic();
      const finalAddress = addressText ? addressText.textContent.trim() : "";
      if (venueInput && finalAddress) {
        venueInput.value = finalAddress;
      }
      closeModal("venueMapModal");
      showNativeToast("Venue address copied to order!");
    });
  }

  initVenueMapPicker();

  // Order Details Modal Actions (Matches Image 4)
  document.getElementById("rdhStatusPillBtn")?.addEventListener("click", (e) => {
    e.stopPropagation();
    triggerHaptic();
    if (AppState.activeDetailRecord) {
      openOrderCardStatusMenu(AppState.activeDetailRecord.id, document.getElementById("rdhStatusPillBtn"));
    }
  });

  // Order Details: In-Place Tab Switching
  document.getElementById("qacWorkOrder")?.addEventListener("click", () => {
    triggerHaptic();
    setDetailActiveTab("work-order");
  });

  document.getElementById("qacSetups")?.addEventListener("click", () => {
    triggerHaptic();
    setDetailActiveTab("setups");
  });

  document.getElementById("qacTransport")?.addEventListener("click", () => {
    triggerHaptic();
    setDetailActiveTab("transport");
  });

  document.getElementById("qacBilling")?.addEventListener("click", () => {
    triggerHaptic();
    setDetailActiveTab("billing");
  });

  // Order Details: 3-Dots Menu, Vessels, and Transport Modals Init
  initOrderDetailOptionsMenu();
  initManageVesselsModal();
  initVesselsEventListeners();
  initTransportAppsModal();
  initShareConfirmModal();
  initModalBackdropDismiss();

  // Legacy Record Detail Modal Actions
  document.getElementById("qacReceipt")?.addEventListener("click", () => {
    closeModal("recordDetailsModal");
    openStatementModal(AppState.activeDetailRecord);
  });
  document.getElementById("qacRemind")?.addEventListener("click", () => {
    if (AppState.activeDetailRecord) {
      dialNumber(AppState.activeDetailRecord.customerPhone);
    }
  });
  document.getElementById("qacLogPayment")?.addEventListener("click", () => {
    showNativeToast("Payment logged successfully!");
  });
  document.getElementById("qacTopUp")?.addEventListener("click", () => {
    openOrderModal();
  });
  document.getElementById("rdhNoteSubmitBtn")?.addEventListener("click", handleAddDetailNote);
  document.getElementById("rdhNoteInput")?.addEventListener("keydown", e => {
    if (e.key === "Enter") handleAddDetailNote();
  });
  document.getElementById("rdhPaidInFullBtn")?.addEventListener("click", () => {
    showNativeToast("Marked as paid in full!");
    closeModal("recordDetailsModal");
  });
  document.getElementById("rdhLogPaymentBtn")?.addEventListener("click", () => {
    showNativeToast("Payment logged!");
    closeModal("recordDetailsModal");
  });

  // Statement Actions
  document.getElementById("stSavePdfBtn")?.addEventListener("click", () => {
    exportLedgerToCsv();
  });
  document.getElementById("stShareBtn")?.addEventListener("click", () => {
    const title = document.getElementById("stNavTitle").textContent;
    const balance = document.getElementById("stCurrentBal").textContent;
    shareText(title, `${title}\n${balance}\nOutstanding: ${document.getElementById("stFooterOutstanding").textContent}\nGenerated by BRC Inventory`);
  });

  // =========================================================================
  // INITIALIZE FININSIGHTS SETTINGS, PIN, REMINDERS, PROFILE & BACKUP
  // =========================================================================

  syncProfileUI();
  syncSecurityUI();
  syncRemindersUI();
  syncBackupUI();
  const dSub = document.getElementById("prefDishesCountSub");
  if (dSub) dSub.textContent = `${(AppState.data.cateringDishes || []).length} dishes configured`;
  const vSub = document.getElementById("prefVesselsCountSub");
  if (vSub) vSub.textContent = `${(AppState.data.masterVessels || []).length} equipment items configured`;
  checkAppLockOnStartup();

  // 1. Edit Name & Profile
  document.getElementById("editProfileBtn")?.addEventListener("click", () => {
    triggerHaptic();
    const editInput = document.getElementById("editNameInput");
    if (editInput) {
      editInput.value = AppState.data.profile?.name || "Gladson Menezes";
    }
    openModal("profileEditDialog");
  });

  document.getElementById("profileEditForm")?.addEventListener("submit", (e) => {
    e.preventDefault();
    triggerHaptic();
    const val = document.getElementById("editNameInput")?.value?.trim();
    if (!val) return;
    AppState.data.profile = AppState.data.profile || {};
    AppState.data.profile.name = val;
    saveData();
    syncProfileUI();
    closeModal("profileEditDialog");
    showSuccessModal("Profile Saved!", "Display name updated successfully.");
  });

  // 2. PIN Lock & Biometric Setup
  const passcodeToggle = document.getElementById("passcodeToggle");
  passcodeToggle?.addEventListener("change", (e) => {
    triggerHaptic();
    if (e.target.checked) {
      isEnablingBioViaPinSetup = false;
      resetSetupPinForm();
      openModal("passcodeSetupDialog");
    } else {
      AppState.data.settings = AppState.data.settings || {};
      AppState.data.settings.security = AppState.data.settings.security || {};
      AppState.data.settings.security.enabled = false;
      AppState.data.settings.security.pin = "";
      AppState.data.settings.security.bioEnabled = false;
      const bToggle = document.getElementById("bioToggle");
      if (bToggle) bToggle.checked = false;
      saveData();
      showNativeToast("Passcode PIN disabled.");
    }
  });

  const changePinBtn = document.getElementById("changePinBtn");
  changePinBtn?.addEventListener("click", () => {
    triggerHaptic();
    isEnablingBioViaPinSetup = false;
    resetSetupPinForm();
    openModal("passcodeSetupDialog");
  });

  const bioToggle = document.getElementById("bioToggle");
  bioToggle?.addEventListener("change", (e) => {
    triggerHaptic();
    AppState.data.settings = AppState.data.settings || {};
    AppState.data.settings.security = AppState.data.settings.security || {};
    if (e.target.checked) {
      if (AppState.data.settings.security.pin) {
        AppState.data.settings.security.bioEnabled = true;
        saveData();
        showNativeToast("Biometric unlock enabled.");
      } else {
        isEnablingBioViaPinSetup = true;
        resetSetupPinForm();
        openModal("passcodeSetupDialog");
      }
    } else {
      AppState.data.settings.security.bioEnabled = false;
      saveData();
      showNativeToast("Biometric unlock disabled.");
    }
  });

  // Setup PIN Keypad Buttons
  document.querySelectorAll("[data-setup-pin]").forEach(btn => {
    btn.addEventListener("click", () => {
      triggerHaptic();
      const digit = btn.dataset.setupPin;
      if (setupPinStep === 1) {
        if (setupPinFirstPass.length < 4) {
          setupPinFirstPass += digit;
          updateSetupPinDisplay();
          if (setupPinFirstPass.length === 4) {
            setTimeout(() => {
              setupPinStep = 2;
              const subTitle = document.getElementById("setupPinSubTitle");
              if (subTitle) subTitle.textContent = "Confirm 4-digit PIN";
              updateSetupPinDisplay();
            }, 180);
          }
        }
      } else {
        if (setupPinSecondPass.length < 4) {
          setupPinSecondPass += digit;
          updateSetupPinDisplay();
          if (setupPinSecondPass.length === 4) {
            setTimeout(() => {
              if (setupPinFirstPass === setupPinSecondPass) {
                AppState.data.settings = AppState.data.settings || {};
                AppState.data.settings.security = AppState.data.settings.security || {};
                AppState.data.settings.security.enabled = true;
                AppState.data.settings.security.pin = setupPinFirstPass;

                if (isEnablingBioViaPinSetup) {
                  AppState.data.settings.security.bioEnabled = true;
                }
                saveData();
                syncSecurityUI();
                closeModal("passcodeSetupDialog");
                showSuccessModal(
                  isEnablingBioViaPinSetup ? "Biometrics & PIN Enabled!" : "PIN Lock Enabled!",
                  isEnablingBioViaPinSetup ? "Fingerprint / Face ID and PIN are active." : "App PIN protection is active."
                );
                isEnablingBioViaPinSetup = false;
                resetSetupPinForm();
              } else {
                showNativeToast("PINs do not match. Try again.");
                resetSetupPinForm();
              }
            }, 180);
          }
        }
      }
    });
  });

  document.getElementById("setupPinDelBtn")?.addEventListener("click", () => {
    triggerHaptic();
    if (setupPinStep === 1) {
      setupPinFirstPass = setupPinFirstPass.slice(0, -1);
    } else {
      setupPinSecondPass = setupPinSecondPass.slice(0, -1);
    }
    updateSetupPinDisplay();
  });

  document.getElementById("setupPinClearBtn")?.addEventListener("click", () => {
    triggerHaptic();
    if (setupPinStep === 1) {
      setupPinFirstPass = "";
    } else {
      setupPinSecondPass = "";
    }
    updateSetupPinDisplay();
  });

  // Lock Screen Keypad Buttons
  document.querySelectorAll("[data-pin]").forEach(btn => {
    btn.addEventListener("click", () => {
      triggerHaptic();
      if (enteredPin.length < 4) {
        enteredPin += btn.dataset.pin;
        updatePinDisplay();
        if (enteredPin.length === 4) {
          setTimeout(verifyUnlockPin, 120);
        }
      }
    });
  });

  document.getElementById("pinDelBtn")?.addEventListener("click", () => {
    triggerHaptic();
    enteredPin = enteredPin.slice(0, -1);
    updatePinDisplay();
  });

  document.getElementById("pinClearBtn")?.addEventListener("click", () => {
    triggerHaptic();
    enteredPin = "";
    updatePinDisplay();
  });

  document.getElementById("unlockBioBtn")?.addEventListener("click", () => {
    triggerHaptic();
    requestBiometricUnlock();
  });

  function checkAndAskNotificationPermission() {
    if (window.AndroidNative && typeof window.AndroidNative.checkNotificationPermission === "function") {
      if (!window.AndroidNative.checkNotificationPermission() && typeof window.AndroidNative.requestNotificationPermission === "function") {
        window.AndroidNative.requestNotificationPermission();
      }
    }
  }

  // 3. Reminders Navigation & Toggles
  document.getElementById("prefRemindersBtn")?.addEventListener("click", () => {
    triggerHaptic();
    checkAndAskNotificationPermission();
    syncRemindersUI();
    openModal("notificationRemindersDialog");
  });

  document.getElementById("remindOrderToggle")?.addEventListener("change", (e) => {
    triggerHaptic();
    if (e.target.checked) checkAndAskNotificationPermission();
    AppState.data.settings = AppState.data.settings || {};
    AppState.data.settings.reminders = AppState.data.settings.reminders || {};
    AppState.data.settings.reminders.order = e.target.checked;
    saveData();
    syncRemindersUI();
  });

  document.getElementById("remindStockToggle")?.addEventListener("change", (e) => {
    triggerHaptic();
    if (e.target.checked) checkAndAskNotificationPermission();
    AppState.data.settings = AppState.data.settings || {};
    AppState.data.settings.reminders = AppState.data.settings.reminders || {};
    AppState.data.settings.reminders.stock = e.target.checked;
    saveData();
    syncRemindersUI();
  });

  document.getElementById("remindOverdueToggle")?.addEventListener("change", (e) => {
    triggerHaptic();
    if (e.target.checked) checkAndAskNotificationPermission();
    AppState.data.settings = AppState.data.settings || {};
    AppState.data.settings.reminders = AppState.data.settings.reminders || {};
    AppState.data.settings.reminders.overdue = e.target.checked;
    saveData();
    syncRemindersUI();
  });

  function openReminderScheduleModal(target) {
    triggerHaptic();
    activeReminderTarget = target;
    const titleEl = document.getElementById("reminderScheduleModalTitle");
    const subEl = document.getElementById("reminderScheduleModalSub");
    if (target === "order") {
      if (titleEl) titleEl.textContent = "Order Reminder Schedule";
      if (subEl) subEl.textContent = "Choose notification timing for catering orders";
    } else if (target === "stock") {
      if (titleEl) titleEl.textContent = "Stock Reminder Schedule";
      if (subEl) subEl.textContent = "Choose notification timing for low inventory";
    } else if (target === "overdue") {
      if (titleEl) titleEl.textContent = "Amount Overdue Schedule";
      if (subEl) subEl.textContent = "Choose notification timing for unpaid balances";
    }

    // Set active choice in Days Tab
    const rem = AppState.data.settings?.reminders || {};
    const curDays = rem[`${target}Days`] !== undefined ? rem[`${target}Days`] : 1;
    document.querySelectorAll("#reminderDaysTabContent .popup-choice-btn").forEach(btn => {
      const val = parseInt(btn.dataset.timingVal, 10);
      btn.classList.toggle("active-choice", val === curDays);
    });

    // Set active choice in Time Tab
    const curTime = rem[`${target}Time`] || "09:00 AM";
    document.querySelectorAll("#reminderTimeTabContent .popup-choice-btn").forEach(btn => {
      btn.classList.toggle("active-choice", btn.dataset.timeVal === curTime);
    });

    openModal("reminderScheduleChoiceDialog");
  }

  document.getElementById("orderScheduleRow")?.addEventListener("click", () => openReminderScheduleModal("order"));
  document.getElementById("stockScheduleRow")?.addEventListener("click", () => openReminderScheduleModal("stock"));
  document.getElementById("overdueScheduleRow")?.addEventListener("click", () => openReminderScheduleModal("overdue"));

  // Schedule Choice Dialog Segmented Tabs (Days / Time)
  const tabsWrap = document.getElementById("reminderScheduleSegmentedTabs");
  const tabDaysBtn = document.getElementById("reminderTabDaysBtn");
  const tabTimeBtn = document.getElementById("reminderTabTimeBtn");
  const daysContent = document.getElementById("reminderDaysTabContent");
  const timeContent = document.getElementById("reminderTimeTabContent");

  tabDaysBtn?.addEventListener("click", () => {
    triggerHaptic();
    tabsWrap?.classList.remove("time-active");
    tabDaysBtn.classList.add("active");
    tabTimeBtn?.classList.remove("active");
    if (daysContent) daysContent.style.display = "flex";
    if (timeContent) timeContent.style.display = "none";
  });

  tabTimeBtn?.addEventListener("click", () => {
    triggerHaptic();
    tabsWrap?.classList.add("time-active");
    tabTimeBtn.classList.add("active");
    tabDaysBtn?.classList.remove("active");
    if (daysContent) daysContent.style.display = "none";
    if (timeContent) timeContent.style.display = "flex";
  });

  // Schedule Days Choices
  document.querySelectorAll("#reminderDaysTabContent .popup-choice-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      triggerHaptic();
      const val = parseInt(btn.dataset.timingVal, 10);
      AppState.data.settings = AppState.data.settings || {};
      AppState.data.settings.reminders = AppState.data.settings.reminders || {};
      AppState.data.settings.reminders[`${activeReminderTarget}Days`] = val;
      saveData();
      document.querySelectorAll("#reminderDaysTabContent .popup-choice-btn").forEach(b => b.classList.remove("active-choice"));
      btn.classList.add("active-choice");
      syncRemindersUI();
      closeModal("reminderScheduleChoiceDialog");
      showNativeToast(`Reminder schedule updated.`);
    });
  });

  // Schedule Time Choices
  document.querySelectorAll("#reminderTimeTabContent .popup-choice-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      triggerHaptic();
      const val = btn.dataset.timeVal;
      AppState.data.settings = AppState.data.settings || {};
      AppState.data.settings.reminders = AppState.data.settings.reminders || {};
      AppState.data.settings.reminders[`${activeReminderTarget}Time`] = val;
      saveData();
      document.querySelectorAll("#reminderTimeTabContent .popup-choice-btn").forEach(b => b.classList.remove("active-choice"));
      btn.classList.add("active-choice");
      syncRemindersUI();
      closeModal("reminderScheduleChoiceDialog");
      showNativeToast(`Reminder time set to ${val}.`);
    });
  });

  // Google Maps Places API (New) key helpers
  function getGooglePlacesApiKey() {
    return String(
      (typeof AppState !== "undefined" && AppState.data && AppState.data.settings && AppState.data.settings.googlePlacesApiKey) ||
      localStorage.getItem("brc_google_places_api_key") ||
      ""
    ).trim();
  }

  function saveGooglePlacesApiKey(rawKey) {
    const clean = String(rawKey || "").trim();
    if (typeof AppState !== "undefined" && AppState.data) {
      if (!AppState.data.settings) AppState.data.settings = {};
      if (clean) {
        AppState.data.settings.googlePlacesApiKey = clean;
      } else {
        delete AppState.data.settings.googlePlacesApiKey;
      }
      if (typeof saveData === "function") saveData();
    }
    if (clean) {
      localStorage.setItem("brc_google_places_api_key", clean);
    } else {
      localStorage.removeItem("brc_google_places_api_key");
    }
    syncGooglePlacesKeyUI();
  }

  function syncGooglePlacesKeyUI() {
    const key = getGooglePlacesApiKey();
    const statusEl = document.getElementById("googlePlacesKeyStatusLabel");
    const badgeEl = document.getElementById("googlePlacesKeyBadge");
    const modalBtn = document.getElementById("venueGmapsKeyBtn");
    const modalInput = document.getElementById("gmapsApiKeyInput");
    if (statusEl) {
      statusEl.textContent = key
        ? `Connected (${key.slice(0, 6)}••••${key.slice(-4)})`
        : "Required for exact Google business listings";
    }
    if (badgeEl) {
      badgeEl.textContent = key ? "Connected ›" : "Configure ›";
    }
    if (modalBtn) {
      modalBtn.textContent = key ? "API Key ✓" : "API Key";
    }
    if (modalInput && modalInput.value !== key) {
      modalInput.value = key;
    }
  }

  syncGooglePlacesKeyUI();

  document.getElementById("prefGooglePlacesKey")?.addEventListener("click", () => {
    triggerHaptic();
    const existing = getGooglePlacesApiKey();
    const next = window.prompt("Enter your Google Cloud API Key (with Places API (New) enabled) for exact Google Maps business search:", existing);
    if (next !== null) {
      saveGooglePlacesApiKey(next);
      showNativeToast(next.trim() ? "Google Places API key saved!" : "Google Places API key cleared");
    }
  });

  document.getElementById("venueGmapsKeyBtn")?.addEventListener("click", () => {
    triggerHaptic();
    const bar = document.getElementById("gmapsApiKeyBar");
    const inp = document.getElementById("gmapsApiKeyInput");
    if (!bar) return;
    const isHidden = bar.style.display === "none" || !bar.style.display;
    bar.style.display = isHidden ? "flex" : "none";
    if (isHidden && inp) {
      inp.value = getGooglePlacesApiKey();
      setTimeout(() => inp.focus(), 50);
    }
  });

  document.getElementById("gmapsApiKeySaveBtn")?.addEventListener("click", () => {
    triggerHaptic();
    const inp = document.getElementById("gmapsApiKeyInput");
    const bar = document.getElementById("gmapsApiKeyBar");
    const val = inp ? inp.value.trim() : "";
    saveGooglePlacesApiKey(val);
    if (bar) bar.style.display = "none";
    showNativeToast(val ? "Google Places API key saved! Search updated." : "Google Places API key cleared");
    const searchEl = document.getElementById("venueMapSearchInput");
    if (searchEl && searchEl.value.trim().length >= 2) {
      searchEl.dispatchEvent(new Event("input"));
    }
  });

  document.getElementById("gmapsApiKeyClearBtn")?.addEventListener("click", () => {
    triggerHaptic();
    const inp = document.getElementById("gmapsApiKeyInput");
    const bar = document.getElementById("gmapsApiKeyBar");
    if (inp) inp.value = "";
    saveGooglePlacesApiKey("");
    if (bar) bar.style.display = "none";
    showNativeToast("Google Places API key cleared");
  });

  // 4. Backup & Restore Listeners
  document.getElementById("prefBackupRestore")?.addEventListener("click", () => {
    triggerHaptic();
    syncBackupUI();
    openModal("backupRestoreDialog");
  });

  document.getElementById("backupNowBtn")?.addEventListener("click", handleBackupNow);
  document.getElementById("localExportBackupBtn")?.addEventListener("click", handleLocalExportBackup);

  let latestBackendBackupContent = null;

  document.getElementById("localImportBackupBtn")?.addEventListener("click", () => {
    triggerHaptic();
    if (window.AndroidNative && typeof window.AndroidNative.getLatestBackendBackup === "function") {
      try {
        const raw = window.AndroidNative.getLatestBackendBackup();
        const res = JSON.parse(raw);
        if (res && res.exists && res.content) {
          latestBackendBackupContent = res.content;
          const dateEl = document.getElementById("restoreBackupDateLabel");
          const sizeEl = document.getElementById("restoreBackupSizeLabel");
          if (dateEl) dateEl.textContent = res.formattedDate || "Recent Backup";
          if (sizeEl) sizeEl.textContent = res.fileSize || "JSON backup";
          openModal("restoreConfirmDialog");
          return;
        }
      } catch (err) {
        console.warn("getLatestBackendBackup error", err);
      }
    }

    showNativeToast("No backend backup found. Please create a backup first.");
  });

  document.getElementById("restoreLatestBackupConfirmBtn")?.addEventListener("click", () => {
    triggerHaptic();
    closeModal("restoreConfirmDialog");
    if (latestBackendBackupContent) {
      applyRestoredData(latestBackendBackupContent);
    } else {
      showNativeToast("No backend backup found. Please create a backup first.");
    }
  });

  document.getElementById("importJsonFileInput")?.addEventListener("change", handleLocalImportBackup);
  document.getElementById("localImportFileBtn")?.addEventListener("click", () => {
    triggerHaptic();
    if (window.AndroidNative && typeof window.AndroidNative.chooseBackupFile === "function") {
      window.AndroidNative.chooseBackupFile();
    } else {
      document.getElementById("importJsonFileInput")?.click();
    }
  });
  document.getElementById("prefRestorePurchases")?.addEventListener("click", () => {
    triggerHaptic();
    showNativeToast("BRC Inventory Pro is active — all features unlocked!");
  });

  // Google Drive Account Chooser (Matches Exact Screen from User Screenshot)
  function openGoogleChooseAccountSheet() {
    const container = document.getElementById("googleAccountsContainer");
    let accounts = [
      { name: "gladson menezes", email: "gladson.menezes@gmail.com" },
      { name: "Vipin Menezes", email: "vipin.menz@gmail.com" }
    ];

    if (window.AndroidNative && typeof window.AndroidNative.getDeviceGoogleAccounts === "function") {
      try {
        const raw = window.AndroidNative.getDeviceGoogleAccounts();
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed) && parsed.length > 0) {
          parsed.forEach(p => {
            if (!accounts.some(a => a.email.toLowerCase() === p.email.toLowerCase())) {
              accounts.push(p);
            }
          });
        }
      } catch (e) {
        console.warn("Could not read device accounts", e);
      }
    }

    if (container) {
      container.innerHTML = accounts.map(acc => `
        <button class="google-account-item" type="button" data-email="${escapeHtml(acc.email)}" data-name="${escapeHtml(acc.name)}">
          <div class="ga-avatar" style="background:#202124; border:1px solid rgba(255,255,255,0.15);">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#e8eaed" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
              <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>
            </svg>
          </div>
          <div class="ga-info">
            <strong>${escapeHtml(acc.name)}</strong>
            <small>${escapeHtml(acc.email)}</small>
          </div>
        </button>
      `).join("");

      container.querySelectorAll(".google-account-item").forEach(btn => {
        btn.addEventListener("click", () => {
          triggerHaptic();
          const email = btn.dataset.email;
          const name = btn.dataset.name || "";
          if (email) {
            closeModal("googleChooseAccountModal");
            window.onNativeGoogleAccountSelected(email, name);
          }
        });
      });
    }

    const disWrap = document.getElementById("googleDisconnectWrap");
    if (disWrap) {
      disWrap.style.display = AppState.data.settings?.gdriveAccount ? "block" : "none";
    }

    openModal("googleChooseAccountModal");
  }

  document.getElementById("gdriveAccountBtn")?.addEventListener("click", () => {
    triggerHaptic();
    if (window.AndroidNative && typeof window.AndroidNative.requestNativeGoogleSignIn === "function") {
      window.AndroidNative.requestNativeGoogleSignIn();
    } else {
      openGoogleChooseAccountSheet();
    }
  });

  window.onNativeGoogleAccountSelected = function(email, displayName) {
    if (!email) return;
    const title = document.getElementById("backupProgressTitle");
    const sub = document.getElementById("backupProgressSub");
    if (title) title.textContent = "Connecting Google Drive...";
    if (sub) sub.textContent = `Linking ${email}...`;
    openModal("backupProgressModal");

    setTimeout(() => {
      closeModal("backupProgressModal");
      AppState.data.settings = AppState.data.settings || {};
      AppState.data.settings.gdriveAccount = email;
      if (displayName) {
        AppState.data.settings.gdriveName = displayName;
      }
      saveData();
      syncBackupUI();
      showSuccessModal("Google Drive Connected!", `Backups will automatically sync to ${email}.`);
    }, 900);
  };

  document.getElementById("googleAddAccountBtn")?.addEventListener("click", () => {
    triggerHaptic();
    closeModal("googleChooseAccountModal");
    if (window.AndroidNative && typeof window.AndroidNative.requestNativeGoogleSignIn === "function") {
      window.AndroidNative.requestNativeGoogleSignIn();
    } else {
      const email = prompt("Enter Google account email to connect:", "user@gmail.com");
      if (email && email.includes("@")) {
        window.onNativeGoogleAccountSelected(email.trim());
      }
    }
  });

  document.getElementById("googleDisconnectBtn")?.addEventListener("click", () => {
    triggerHaptic();
    if (AppState.data.settings) {
      delete AppState.data.settings.gdriveAccount;
    }
    saveData();
    syncBackupUI();
    closeModal("googleChooseAccountModal");
    showNativeToast("Google Drive disconnected.");
  });

  // 5. Biometric vs PIN Lock Screen Switchers
  document.getElementById("showPinFromBioBtn")?.addEventListener("click", () => {
    triggerHaptic();
    showLockScreenView("pin");
  });
  document.getElementById("unlockBioBtn")?.addEventListener("click", () => {
    triggerHaptic();
    showLockScreenView("bio");
    requestBiometricUnlock();
  });
  document.getElementById("lockBioTouchTarget")?.addEventListener("click", () => {
    triggerHaptic();
    if (window.AndroidNative && window.AndroidNative.isWebEnvironment) {
      unlockAppWithBiometrics();
    } else {
      requestBiometricUnlock();
    }
  });

  // Left Navigation Rail 3-dash Open / Close Toggle (minimised with icons by default)
  const sideToggleBtn = document.getElementById("sideNavToggleBtn");
  const sideNavBackdrop = document.getElementById("sideNavBackdrop");
  function setSideNavExpanded(expanded) {
    document.body.classList.toggle("sidenav-expanded", !!expanded);
    if (sideToggleBtn) sideToggleBtn.setAttribute("aria-expanded", expanded ? "true" : "false");
  }
  setSideNavExpanded(false);
  sideToggleBtn?.addEventListener("click", () => {
    triggerHaptic();
    setSideNavExpanded(!document.body.classList.contains("sidenav-expanded"));
  });
  sideNavBackdrop?.addEventListener("click", () => {
    setSideNavExpanded(false);
  });

  // Global bottom scroll hint ("Scroll up for more details") across whole UI
  const scrollHintEl = document.getElementById("globalScrollHint");
  let scrollHintRaf = null;

  function getActiveScrollTarget() {
    const rdModal = document.getElementById("recordDetailsModal");
    if (rdModal && rdModal.classList.contains("open")) {
      const area = rdModal.querySelector(".record-detail-scroll-area");
      const hasBar = !!rdModal.querySelector(".record-detail-bottom-bar");
      return { el: area, isWindow: false, inModal: true, hasBottomBar: hasBar };
    }
    const stmtModal = document.getElementById("statementModal");
    if (stmtModal && stmtModal.classList.contains("open")) {
      const area = stmtModal.querySelector(".statement-body-container");
      return { el: area, isWindow: false, inModal: true, hasBottomBar: false };
    }
    const openFullscreen = Array.from(document.querySelectorAll(".fullscreen-modal.open")).pop();
    if (openFullscreen) {
      const bodyArea = openFullscreen.querySelector(".fullscreen-modal-body") || openFullscreen;
      const hasBar = !!openFullscreen.querySelector(".menu-items-bottom-bar");
      return { el: bodyArea, isWindow: false, inModal: true, hasBottomBar: hasBar };
    }
    const openDialog = Array.from(document.querySelectorAll(".dialog-modal.open")).filter(
      el => el.id !== "backupProgressModal" && el.id !== "successDialog"
    ).pop();
    if (openDialog) {
      return { el: openDialog, isWindow: false, inModal: true, hasBottomBar: false };
    }
    return {
      el: document.scrollingElement || document.documentElement,
      isWindow: true,
      inModal: false,
      hasBottomBar: false
    };
  }

  function updateGlobalScrollHint() {
    scrollHintRaf = null;
    if (!scrollHintEl) return;
    const lockScreen = document.getElementById("lockScreen");
    if (lockScreen && !lockScreen.classList.contains("hidden")) {
      scrollHintEl.classList.remove("visible");
      return;
    }

    const target = getActiveScrollTarget();
    const el = target.el;
    if (!el) {
      scrollHintEl.classList.remove("visible");
      return;
    }

    const scrollTop = target.isWindow ? (window.scrollY || el.scrollTop || 0) : el.scrollTop;
    const clientHeight = target.isWindow ? window.innerHeight : el.clientHeight;
    const scrollHeight = el.scrollHeight;
    const remaining = scrollHeight - clientHeight - scrollTop;

    scrollHintEl.classList.toggle("in-modal", !!target.inModal);
    scrollHintEl.classList.toggle("has-bottom-bar", !!target.hasBottomBar);
    scrollHintEl.classList.toggle("visible", remaining > 28);
  }

  function scheduleScrollHintUpdate() {
    if (scrollHintRaf !== null) return;
    scrollHintRaf = requestAnimationFrame(updateGlobalScrollHint);
  }

  window.updateGlobalScrollHint = scheduleScrollHintUpdate;

  scrollHintEl?.addEventListener("click", () => {
    const target = getActiveScrollTarget();
    if (!target.el) return;
    const step = Math.max(220, Math.round((target.isWindow ? window.innerHeight : target.el.clientHeight) * 0.55));
    if (target.isWindow) {
      window.scrollBy({ top: step, behavior: "smooth" });
    } else {
      target.el.scrollBy({ top: step, behavior: "smooth" });
    }
  });

  window.addEventListener("scroll", scheduleScrollHintUpdate, { passive: true, capture: true });
  window.addEventListener("resize", scheduleScrollHintUpdate, { passive: true });
  window.addEventListener("resize", () => {
    const evModal = document.getElementById("entityViewModal");
    if (evModal && evModal.classList.contains("open") && typeof window.syncActiveEntityViewHeight === "function") {
      window.syncActiveEntityViewHeight();
    }
  }, { passive: true });
  if (typeof MutationObserver !== "undefined") {
    const hintObserver = new MutationObserver(scheduleScrollHintUpdate);
    hintObserver.observe(document.body, {
      childList: true,
      subtree: true,
      attributes: true,
      attributeFilter: ["class", "style"]
    });
  }

  // Borderless Windows Desktop Host Controls (Minimize, Maximize/Restore, Close, Drag & Edge Resize)
  function initDesktopWindowControls() {
    const hasWebViewHost = Boolean(
      (window.chrome && window.chrome.webview && typeof window.chrome.webview.postMessage === "function") ||
      window.__BRC_DESKTOP_HOST__
    );
    if (!hasWebViewHost) return;

    document.body.classList.add("brc-desktop-app");

    const postWinMsg = (payload) => {
      try {
        if (window.chrome && window.chrome.webview) {
          window.chrome.webview.postMessage(JSON.stringify(payload));
        }
      } catch (_) {}
    };

    const minBtn = document.getElementById("brcWinMinBtn");
    const maxBtn = document.getElementById("brcWinMaxBtn");
    const closeBtn = document.getElementById("brcWinCloseBtn");
    const dragArea = document.getElementById("brcWinDragArea");

    let isWindowMaximized = false;

    window.__onBrcWindowState = function(maximized) {
      isWindowMaximized = !!maximized;
      if (!maxBtn) return;
      if (isWindowMaximized) {
        maxBtn.title = "Minimize Window Size (Restore)";
        maxBtn.setAttribute("aria-label", "Restore window size");
        maxBtn.innerHTML = `
          <svg width="11" height="11" viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="1.35">
            <rect x="2" y="3.5" width="6.5" height="6.5" rx="0.8"/>
            <path d="M3.5 3.5V2.5C3.5 2.2 3.7 2 4 2H9.5C9.8 2 10 2.2 10 2.5V8C10 8.3 9.8 8.5 9.5 8.5H8.5"/>
          </svg>
        `;
      } else {
        maxBtn.title = "Maximize";
        maxBtn.setAttribute("aria-label", "Maximize window");
        maxBtn.innerHTML = `
          <svg width="11" height="11" viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="1.4">
            <rect x="2" y="2" width="8" height="8" rx="1"/>
          </svg>
        `;
      }
    };

    minBtn?.addEventListener("click", () => postWinMsg({ type: "win-minimize" }));
    maxBtn?.addEventListener("click", () => postWinMsg({ type: "win-toggle-max" }));
    closeBtn?.addEventListener("click", () => postWinMsg({ type: "win-close" }));

    dragArea?.addEventListener("mousedown", (e) => {
      if (e.button === 0 && e.detail === 1) {
        postWinMsg({ type: "win-drag" });
      }
    });
    dragArea?.addEventListener("dblclick", () => {
      postWinMsg({ type: "win-toggle-max" });
    });

    // Edge resize hit detection (6px borderless grips when not maximized)
    const getResizeHitTest = (x, y, w, h) => {
      if (isWindowMaximized) return { ht: 0, cursor: "" };
      const b = 6;
      const left = x <= b;
      const right = x >= w - b;
      const top = y <= b;
      const bottom = y >= h - b;
      if (top && left) return { ht: 13, cursor: "nwse-resize" };     // HTTOPLEFT
      if (top && right) return { ht: 14, cursor: "nesw-resize" };    // HTTOPRIGHT
      if (bottom && left) return { ht: 16, cursor: "nesw-resize" };  // HTBOTTOMLEFT
      if (bottom && right) return { ht: 17, cursor: "nwse-resize" }; // HTBOTTOMRIGHT
      if (left) return { ht: 10, cursor: "ew-resize" };              // HTLEFT
      if (right) return { ht: 11, cursor: "ew-resize" };             // HTRIGHT
      if (top) return { ht: 12, cursor: "ns-resize" };               // HTTOP
      if (bottom) return { ht: 15, cursor: "ns-resize" };            // HTBOTTOM
      return { ht: 0, cursor: "" };
    };

    window.addEventListener("mousemove", (e) => {
      const hit = getResizeHitTest(e.clientX, e.clientY, window.innerWidth, window.innerHeight);
      document.documentElement.style.cursor = hit.cursor;
    }, { passive: true });

    window.addEventListener("mousedown", (e) => {
      if (e.button !== 0) return;
      const hit = getResizeHitTest(e.clientX, e.clientY, window.innerWidth, window.innerHeight);
      if (hit.ht) {
        e.preventDefault();
        postWinMsg({ type: "win-resize", ht: hit.ht });
      }
    });

    postWinMsg({ type: "win-sync-state" });
  }

  initDesktopWindowControls();

  // Initial screen & Cloudflare D1 auto-sync
  switchTab("orders");
  scheduleScrollHintUpdate();
  initCloudflareD1Sync();
});
