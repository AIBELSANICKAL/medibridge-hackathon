import { MEDICINES, KOTTAYAM_HUBS, BUILT_IN_PHARMACIES } from "./data.js";
import { FIREBASE_CONFIG, isFirebaseConfigured } from "./firebase-config.js";

// ==================== CONSTANTS & STORAGE KEYS ====================
const STORAGE_KEYS = {
  STOCK: "medibridge_stock_overrides_v2",
  ALERTS: "medibridge_alerts_v2",
  PRICES: "medibridge_verified_prices_v2",
  MONTHLY: "medibridge_monthly_list_v1",
  LARGE_TEXT: "medibridge_large_text_v1"
};

const STOCK_STATES = ["in_stock", "low_stock", "out_of_stock", "unknown"];

const OVERPASS_ENDPOINTS = [
  "https://overpass-api.de/api/interpreter",
  "https://overpass.kumi.systems/api/interpreter"
];

// ==================== APPLICATION STATE ====================
const state = {
  selectedMedId: MEDICINES[0].id,
  lang: "en",
  activeTab: "patient",
  viewMode: "radar", // "radar" | "map"
  stockFilter: "all",
  userLoc: {
    lat: KOTTAYAM_HUBS[0].lat,
    lon: KOTTAYAM_HUBS[0].lon,
    label: "Kottayam Town (Hub)",
    hubId: KOTTAYAM_HUBS[0].id
  },
  pharmacies: BUILT_IN_PHARMACIES.map((p) => ({ ...p })),
  stockOverrides: loadJson(STORAGE_KEYS.STOCK, {}),
  alerts: loadJson(STORAGE_KEYS.ALERTS, []),
  priceOverrides: loadJson(STORAGE_KEYS.PRICES, {}),
  monthlyList: [],
  // Offline & PWA
  simulatedOffline: false,
  // Combobox keyboard nav
  searchMatches: [],
  activeComboIndex: -1,
  // Map
  mapInstance: null,
  tileLayer: null,
  tileStyle: "esri", // "esri" | "carto"
  markerLayer: null,
  tileWatchdogTimer: null,
  tileLoadedOnce: false,
  // Portal & Auth
  firebaseEnabled: false,
  fbAuth: null,
  fbDb: null,
  fbModules: null,
  authUser: null,
  assignedPharmacyId: null,
  localDemoUnlocked: false,
  selectedPortalPharmacyId: "",
  unsubPharmacies: null,
  unsubAlerts: null,
  // Modal focus restoration & pending fulfill
  lastFocusedEl: null,
  pendingFulfillAlertId: null
};

// ==================== HELPERS ====================
function $(id) {
  return document.getElementById(id);
}

function loadJson(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function saveJson(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage quota errors
  }
}

function escapeHtml(str) {
  return String(str ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function isOffline() {
  return state.simulatedOffline || !navigator.onLine;
}

function isLiveFirebaseActive() {
  return state.firebaseEnabled && !isOffline();
}

function getSelectedMed() {
  return MEDICINES.find((m) => m.id === state.selectedMedId) || MEDICINES[0];
}

function haversineKm(lat1, lon1, lat2, lon2) {
  const toRad = (d) => (d * Math.PI) / 180;
  const R = 6371;
  const dLat = toRad(lat2 - lat1);
  const dLon = toRad(lon2 - lon1);
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLon / 2) ** 2;
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

function bearingDeg(lat1, lon1, lat2, lon2) {
  const toRad = (d) => (d * Math.PI) / 180;
  const y = Math.sin(toRad(lon2 - lon1)) * Math.cos(toRad(lat2));
  const x =
    Math.cos(toRad(lat1)) * Math.sin(toRad(lat2)) -
    Math.sin(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.cos(toRad(lon2 - lon1));
  return ((Math.atan2(y, x) * 180) / Math.PI + 360) % 360;
}

function deterministicHashStock(pharmacyId, medId) {
  let hash = 0;
  const key = `${pharmacyId}::${medId}`;
  for (let i = 0; i < key.length; i++) {
    hash = (hash * 31 + key.charCodeAt(i)) >>> 0;
  }
  const mod = hash % 10;
  if (mod < 5) return "in_stock";
  if (mod < 8) return "low_stock";
  return "out_of_stock";
}

function getStockInfo(pharmacy, medId) {
  const override = state.stockOverrides?.[pharmacy.id]?.[medId];
  if (override && STOCK_STATES.includes(override)) {
    return { status: override, origin: "portal" };
  }
  if (pharmacy.source === "osm") {
    return { status: "unknown", origin: "unknown" };
  }
  return { status: deterministicHashStock(pharmacy.id, medId), origin: "demo" };
}

function getStockLabel(status) {
  switch (status) {
    case "in_stock":
      return { text: "In Stock", badgeClass: "badge-in-stock", color: "#10b981" };
    case "low_stock":
      return { text: "Low Stock", badgeClass: "badge-low-stock", color: "#f59e0b" };
    case "out_of_stock":
      return { text: "Out of Stock", badgeClass: "badge-out-of-stock", color: "#ef4444" };
    default:
      return { text: "Stock Unknown", badgeClass: "badge-unknown", color: "#64748b" };
  }
}

let toastTimer = null;
function showToast(message) {
  const el = $("toast");
  el.textContent = message;
  el.classList.remove("hidden");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.add("hidden"), 4500);
}

// ==================== DISTANCE & SORTING ====================
function getSortedPharmacies() {
  return state.pharmacies
    .map((p) => ({
      ...p,
      distanceKm: haversineKm(state.userLoc.lat, state.userLoc.lon, p.lat, p.lon),
      bearing: bearingDeg(state.userLoc.lat, state.userLoc.lon, p.lat, p.lon)
    }))
    .sort((a, b) => a.distanceKm - b.distanceKm);
}

function resolveAssignedPharmacyId(rawId) {
  if (!rawId) return null;
  const match = state.pharmacies.find((p) => p.id === rawId) || BUILT_IN_PHARMACIES.find((p) => p.id === rawId);
  if (match) return match.id;
  const fallback = BUILT_IN_PHARMACIES[0];
  if (fallback) {
    console.warn(
      `[MediBridge] Firestore pharmacyId "${rawId}" does not match any ID in data.js (expected e.g. "${fallback.id}"). Falling back to first curated pharmacy: "${fallback.id}" (${fallback.name}).`
    );
    return fallback.id;
  }
  return null;
}

// ==================== FIREBASE V10 SETUP ====================
async function initFirebaseIfConfigured() {
  if (!isFirebaseConfigured()) {
    updateSyncStatusUI();
    return;
  }
  try {
    const [appMod, authMod, fsMod] = await Promise.all([
      import("https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js"),
      import("https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js"),
      import("https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js")
    ]);

    const app = appMod.initializeApp(FIREBASE_CONFIG);
    state.fbAuth = authMod.getAuth(app);
    state.fbDb = fsMod.getFirestore(app);
    state.fbModules = { authMod, fsMod };
    state.firebaseEnabled = true;

    // Live stock listener (public read)
    const pharmCol = fsMod.collection(state.fbDb, "pharmacies");
    state.unsubPharmacies = fsMod.onSnapshot(
      pharmCol,
      (snap) => {
        const merged = { ...state.stockOverrides };
        snap.forEach((docSnap) => {
          const data = docSnap.data();
          if (data && data.stock) {
            merged[docSnap.id] = { ...(merged[docSnap.id] || {}), ...data.stock };
          }
        });
        state.stockOverrides = merged;
        saveJson(STORAGE_KEYS.STOCK, merged);
        renderAll();
      },
      () => {
        updateSyncStatusUI();
      }
    );

    // Live verified medicine prices listener
    fsMod.onSnapshot(
      fsMod.collection(state.fbDb, "medicinePrices"),
      (snap) => {
        const mergedPrices = { ...state.priceOverrides };
        snap.forEach((docSnap) => {
          const d = docSnap.data();
          if (d && typeof d === "object") {
            mergedPrices[docSnap.id] = {
              brandPackSize: Number.isFinite(Number(d.brandPackSize)) ? Number(d.brandPackSize) : null,
              brandPackPrice: Number.isFinite(Number(d.brandPackPrice)) ? Number(d.brandPackPrice) : null,
              genericPackSize: Number.isFinite(Number(d.genericPackSize)) ? Number(d.genericPackSize) : null,
              genericPackPrice: Number.isFinite(Number(d.genericPackPrice)) ? Number(d.genericPackPrice) : null
            };
          }
        });
        state.priceOverrides = mergedPrices;
        saveJson(STORAGE_KEYS.PRICES, mergedPrices);
        renderAll();
      },
      () => {}
    );

    // Auth state listener
    authMod.onAuthStateChanged(state.fbAuth, async (user) => {
      state.authUser = user;
      state.assignedPharmacyId = null;

      if (state.unsubAlerts) {
        state.unsubAlerts();
        state.unsubAlerts = null;
      }

      if (user) {
        try {
          const mapDoc = await fsMod.getDoc(
            fsMod.doc(state.fbDb, "pharmacyUsers", user.uid)
          );
          if (mapDoc.exists() && mapDoc.data().pharmacyId) {
            const resolvedId = resolveAssignedPharmacyId(mapDoc.data().pharmacyId);
            state.assignedPharmacyId = resolvedId;
            state.selectedPortalPharmacyId = resolvedId || "";
            subscribeToFirestoreAlerts();
          } else {
            showToast("Account signed in, but no pharmacyUsers/{uid} mapping found.");
          }
        } catch {
          showToast("Unable to read pharmacy profile. Check Firestore rules.");
        }
      }

      updateSyncStatusUI();
      renderPortal();
      updateAlertBadge();
    });

    updateSyncStatusUI();
  } catch {
    state.firebaseEnabled = false;
    updateSyncStatusUI();
  }
}

function subscribeToFirestoreAlerts() {
  if (!state.fbDb || !state.fbModules) return;
  const { fsMod } = state.fbModules;
  const q = fsMod.query(
    fsMod.collection(state.fbDb, "emergencyAlerts"),
    fsMod.orderBy("createdAtMs", "desc")
  );
  state.unsubAlerts = fsMod.onSnapshot(
    q,
    (snap) => {
      const list = [];
      snap.forEach((docSnap) => {
        // Put id: docSnap.id AFTER ...docSnap.data() so any stored 'id' field never overwrites the real Firestore doc ID
        list.push({ ...docSnap.data(), id: docSnap.id });
      });
      state.alerts = list;
      saveJson(STORAGE_KEYS.ALERTS, list);
      renderPortalAlerts();
      updateAlertBadge();
    },
    (err) => {
      console.error("[MediBridge] emergencyAlerts snapshot error:", err);
    }
  );
}

// ==================== OVERPASS API (KOTTAYAM DISTRICT) ====================
async function fetchOsmPharmacies() {
  if (isOffline()) {
    $("osmStatusBadge").textContent = `${state.pharmacies.length} pharmacies (offline cache)`;
    return;
  }

  $("osmStatusBadge").textContent = "Checking OpenStreetMap pharmacies in Kottayam…";
  const query = `[out:json][timeout:15];nwr["amenity"="pharmacy"](9.35,76.30,9.90,77.00);out center 40;`;

  for (const endpoint of OVERPASS_ENDPOINTS) {
    try {
      const controller = new AbortController();
      const timeout = setTimeout(() => controller.abort(), 9000);
      const res = await fetch(endpoint, {
        method: "POST",
        body: query,
        signal: controller.signal
      });
      clearTimeout(timeout);
      if (!res.ok) continue;

      const data = await res.json();
      const elements = Array.isArray(data.elements) ? data.elements : [];
      if (!elements.length) continue;

      const existingIds = new Set(BUILT_IN_PHARMACIES.map((p) => p.id));
      const osmItems = [];

      for (const el of elements) {
        const lat = Number(el.lat ?? el.center?.lat);
        const lon = Number(el.lon ?? el.center?.lon);
        const rawName = el.tags?.name?.trim();
        if (!Number.isFinite(lat) || !Number.isFinite(lon) || !rawName) continue;

        const id = `osm-${el.type}-${el.id}`;
        if (existingIds.has(id)) continue;

        const town =
          el.tags?.["addr:city"] ||
          el.tags?.["addr:town"] ||
          el.tags?.["addr:suburb"] ||
          "Kottayam District";
        const addressParts = [
          el.tags?.["addr:street"],
          el.tags?.["addr:place"],
          town
        ].filter(Boolean);

        osmItems.push({
          id,
          name: rawName,
          town,
          address: addressParts.join(", ") || "Kottayam District, Kerala",
          lat,
          lon,
          phone: el.tags?.phone || el.tags?.["contact:phone"] || "",
          hours: el.tags?.opening_hours || "Hours not listed",
          type: "OpenStreetMap Pharmacy",
          source: "osm"
        });
      }

      if (osmItems.length) {
        state.pharmacies = [
          ...BUILT_IN_PHARMACIES.map((p) => ({ ...p })),
          ...osmItems.slice(0, 30)
        ];
        $("osmStatusBadge").textContent = `${BUILT_IN_PHARMACIES.length} curated + ${Math.min(30, osmItems.length)} OSM Kottayam pharmacies`;
        renderPharmacies();
        renderPortalDropdown();
        return;
      }
    } catch {
      // Silently try next endpoint
    }
  }

  $("osmStatusBadge").textContent = `${BUILT_IN_PHARMACIES.length} curated Kottayam pharmacies loaded`;
}

// ==================== RENDER: SEARCH & QUICK CHIPS ====================
function renderQuickChips() {
  const container = $("quickChips");
  container.innerHTML = "";
  MEDICINES.forEach((med) => {
    const btn = document.createElement("button");
    btn.type = "button";
    const active = med.id === state.selectedMedId;
    btn.className = active
      ? "px-3 py-1 rounded-full text-xs font-bold bg-teal-800 text-white border border-teal-800"
      : "px-3 py-1 rounded-full text-xs font-semibold bg-slate-100 hover:bg-teal-50 text-slate-800 border border-slate-300";
    btn.textContent = med.brandName;
    btn.addEventListener("click", () => selectMedicine(med.id));
    container.appendChild(btn);
  });
}

function filterMedicines(query) {
  const q = query.trim().toLowerCase();
  if (!q) return MEDICINES;
  return MEDICINES.filter((m) => {
    const hay = [
      m.brandName,
      m.genericName,
      m.salt,
      m.category,
      ...(m.keywords || [])
    ]
      .join(" ")
      .toLowerCase();
    return hay.includes(q);
  });
}

function renderSearchDropdown(matches) {
  const list = $("searchListbox");
  const input = $("medicineSearch");
  state.searchMatches = matches;

  if (!matches.length) {
    list.innerHTML = `<li class="px-4 py-3 text-sm text-slate-600">No matching medicine found in this curated demo set.</li>`;
    list.classList.remove("hidden");
    input.setAttribute("aria-expanded", "true");
    state.activeComboIndex = -1;
    input.setAttribute("aria-activedescendant", "");
    return;
  }

  list.innerHTML = matches
    .map((m, idx) => {
      const optId = `combo-opt-${m.id}`;
      const selected = idx === state.activeComboIndex;
      return `
        <li
          id="${optId}"
          role="option"
          aria-selected="${selected ? "true" : "false"}"
          data-med-id="${escapeHtml(m.id)}"
          class="combo-option px-4 py-2.5 cursor-pointer hover:bg-teal-50 flex items-center justify-between gap-2"
        >
          <div>
            <div class="text-sm font-bold text-slate-900">${escapeHtml(m.brandName)}</div>
            <div class="text-xs text-slate-600">${escapeHtml(m.genericName)}</div>
          </div>
          <span class="text-[11px] font-bold px-2 py-0.5 rounded-full bg-slate-100 text-slate-700">${escapeHtml(m.category)}</span>
        </li>
      `;
    })
    .join("");

  list.classList.remove("hidden");
  input.setAttribute("aria-expanded", "true");
}

function closeSearchDropdown() {
  const list = $("searchListbox");
  const input = $("medicineSearch");
  list.classList.add("hidden");
  input.setAttribute("aria-expanded", "false");
  input.setAttribute("aria-activedescendant", "");
  state.activeComboIndex = -1;
}

function selectMedicine(medId) {
  state.selectedMedId = medId;
  const med = getSelectedMed();
  $("medicineSearch").value = med.brandName;
  $("btnClearSearch").classList.remove("hidden");
  closeSearchDropdown();
  renderAll();
}

// ==================== RENDER: PILLAR 1 (UNDERSTAND IT) ====================
const RELEASE_LABELS = {
  IR: "IR • Immediate Release",
  SR: "SR • Sustained Release",
  XR: "XR • Extended Release",
  DR: "DR • Delayed Release"
};

function applyReleaseBadge(el, releaseType) {
  if (!el) return;
  const rt = releaseType || "IR";
  el.textContent = RELEASE_LABELS[rt] || rt;
  el.className = `px-2.5 py-0.5 rounded-full text-xs font-bold ${
    rt !== "IR" ? "badge-release-mr" : "badge-release-ir"
  }`;
}

function renderMedicineInfo() {
  const med = getSelectedMed();
  $("medCategoryBadge").textContent = med.category;
  $("medBrandTitle").textContent = med.brandName;
  $("medSaltSubtitle").textContent = `Salt: ${med.salt}`;

  applyReleaseBadge($("understandReleaseBadge"), med.releaseType);
  $("safetyTierBanner").classList.toggle(
    "hidden",
    med.safetyTier !== "doctor_approval_required"
  );

  const rxBadge = $("medRxBadge");
  if (med.rxRequired) {
    rxBadge.textContent = "Rx • Prescription Only";
    rxBadge.className = "px-2.5 py-0.5 rounded-full text-xs font-extrabold bg-rose-100 text-rose-950 border border-rose-300";
  } else {
    rxBadge.textContent = "OTC • General Pharmacy Item";
    rxBadge.className = "px-2.5 py-0.5 rounded-full text-xs font-extrabold bg-emerald-100 text-emerald-950 border border-emerald-300";
  }

  const copy = med[state.lang] || med.en;
  $("medUsesText").textContent = copy.uses;
  $("medHowToTakeText").textContent = copy.howToTake;
  $("medSideEffectsText").textContent = copy.sideEffects;
  $("medWarningsText").textContent = copy.warnings;

  // Toggle buttons state
  const isEn = state.lang === "en";
  $("btnLangEn").setAttribute("aria-pressed", String(isEn));
  $("btnLangMl").setAttribute("aria-pressed", String(!isEn));
  $("btnLangEn").className = isEn
    ? "px-3 py-1.5 rounded-md text-xs font-bold bg-teal-800 text-white transition"
    : "px-3 py-1.5 rounded-md text-xs font-bold text-slate-800 hover:bg-slate-200 transition";
  $("btnLangMl").className = !isEn
    ? "px-3 py-1.5 rounded-md text-xs font-bold bg-teal-800 text-white transition"
    : "px-3 py-1.5 rounded-md text-xs font-bold text-slate-800 hover:bg-slate-200 transition";

  $("lblUses").textContent = isEn ? "What it treats" : "എന്തിനുവേണ്ടി ഉപയോഗിക്കുന്നു";
  $("lblHowToTake").textContent = isEn ? "How to take" : "എങ്ങനെ കഴിക്കണം";
  $("lblSideEffects").textContent = isEn ? "Common side effects" : "സാധാരണ പാർശ്വഫലങ്ങൾ";
  $("lblWarnings").textContent = isEn ? "Safety & Do-Not-Mix Warnings" : "സുരക്ഷാ മുന്നറിയിപ്പുകൾ";
}

// ==================== RENDER: PILLAR 2 (AFFORD IT — PER UNIT) ====================
function getEffectivePricing(med) {
  const ov = state.priceOverrides[med.id] || {};
  const brandPackSize = ov.brandPackSize ?? med.brandPackSize;
  const brandPackPrice = ov.brandPackPrice ?? med.brandPackPrice;
  const genericPackSize = ov.genericPackSize ?? med.genericPackSize;
  const genericPackPrice = ov.genericPackPrice ?? med.genericPackPrice;

  const brandUnit =
    brandPackSize > 0 && brandPackPrice > 0
      ? brandPackPrice / brandPackSize
      : null;
  const genericUnit =
    genericPackSize > 0 && genericPackPrice > 0
      ? genericPackPrice / genericPackSize
      : null;

  return {
    brandPackSize,
    brandPackPrice,
    genericPackSize,
    genericPackPrice,
    brandUnit: Number.isFinite(brandUnit) ? brandUnit : null,
    genericUnit: Number.isFinite(genericUnit) ? genericUnit : null
  };
}

function renderPricing() {
  const med = getSelectedMed();
  const p = getEffectivePricing(med);

  applyReleaseBadge($("affordReleaseBadge"), med.releaseType);
  $("priceUnitName").textContent = med.unitLabel;
  $("brandNameCompare").textContent = med.brandName;
  $("genericNameCompare").textContent = med.genericName;
  $("genericPackMeta").textContent = `Pack of ${p.genericPackSize} ${med.unitLabel}${p.genericPackSize > 1 ? "s" : ""}`;

  // Brand display
  if (p.brandUnit !== null) {
    $("brandPackMeta").textContent = `Pack of ${p.brandPackSize} (Est.)`;
    $("brandUnitPriceDisplay").textContent = `₹${p.brandUnit.toFixed(2)} / ${med.unitLabel}`;
    $("brandPackPriceSub").textContent = `Est. MRP: ₹${Number(p.brandPackPrice).toFixed(2)} for ${p.brandPackSize}`;
  } else {
    $("brandPackMeta").textContent = "Pack size: Unavailable";
    $("brandUnitPriceDisplay").textContent = "Price unavailable";
    $("brandPackPriceSub").textContent = "Pharmacy staff can update MRP in Portal.";
  }

  // Generic display
  if (p.genericUnit !== null) {
    $("genericUnitPriceDisplay").textContent = `₹${p.genericUnit.toFixed(2)} / ${med.unitLabel}`;
    $("genericPackPriceSub").textContent = `Est. MRP: ₹${Number(p.genericPackPrice).toFixed(2)} for ${p.genericPackSize} (confirm at store)`;
  } else {
    $("genericUnitPriceDisplay").textContent = "Price unavailable";
    $("genericPackPriceSub").textContent = `Standard pack size: ${p.genericPackSize}.`;
  }

  // Savings badge hidden unless BOTH unit prices exist
  const badge = $("savingsBadge");
  if (p.brandUnit !== null && p.genericUnit !== null && p.brandUnit > p.genericUnit) {
    const pct = Math.round(((p.brandUnit - p.genericUnit) / p.brandUnit) * 100);
    const diff = (p.brandUnit - p.genericUnit).toFixed(2);
    badge.textContent = `Save ~${pct}% (₹${diff} / ${med.unitLabel})`;
    badge.classList.remove("hidden");
  } else {
    badge.classList.add("hidden");
  }

  renderMonthlyToggleButton(med, p);
  renderMonthlyTray();
}

// ==================== MONTHLY CHRONIC-CARE SAVINGS TRAY ====================
function sanitizeMonthlyList(raw) {
  if (!Array.isArray(raw)) return [];
  const seen = new Set();
  return raw.reduce((acc, item) => {
    if (!item || typeof item !== "object") return acc;
    if (!MEDICINES.some((m) => m.id === item.id) || seen.has(item.id)) return acc;
    seen.add(item.id);
    const qty = parseInt(item.qty, 10);
    acc.push({ id: item.id, qty: Number.isFinite(qty) && qty >= 1 ? Math.min(qty, 360) : 30 });
    return acc;
  }, []);
}

function renderMonthlyToggleButton(med, pricing) {
  const btn = $("btnMonthlyToggle");
  if (!btn) return;
  const isEn = state.lang === "en";
  const hasValidPrices = pricing.brandUnit !== null && pricing.genericUnit !== null;
  const inList = state.monthlyList.some((item) => item.id === med.id);

  if (!hasValidPrices) {
    btn.disabled = true;
    btn.setAttribute("aria-pressed", "false");
    btn.textContent = isEn ? "Price unavailable" : "വില ലഭ്യമല്ല (Price unavailable)";
    btn.className = "w-full py-2.5 px-4 rounded-xl text-sm font-bold bg-slate-200 text-slate-600 border border-slate-300 cursor-not-allowed flex items-center justify-center gap-2";
    return;
  }

  btn.disabled = false;
  btn.setAttribute("aria-pressed", String(inList));
  if (inList) {
    btn.textContent = isEn ? "✓ Added to Monthly List" : "✓ പ്രതിമാസ പട്ടികയിൽ ചേർത്തു";
    btn.className = "w-full py-2.5 px-4 rounded-xl text-sm font-bold bg-emerald-700 hover:bg-emerald-800 text-white border-2 border-emerald-700 transition flex items-center justify-center gap-2";
  } else {
    btn.textContent = isEn ? "+ Add to Monthly List" : "+ പ്രതിമാസ പട്ടികയിലേക്ക് ചേർക്കുക";
    btn.className = "w-full py-2.5 px-4 rounded-xl text-sm font-bold bg-emerald-50 hover:bg-emerald-100 text-emerald-900 border-2 border-emerald-600 transition flex items-center justify-center gap-2";
  }
}

function toggleSelectedInMonthlyList() {
  const med = getSelectedMed();
  const p = getEffectivePricing(med);
  if (p.brandUnit === null || p.genericUnit === null) return;

  const idx = state.monthlyList.findIndex((item) => item.id === med.id);
  if (idx >= 0) {
    state.monthlyList.splice(idx, 1);
    showToast(`${med.brandName} removed from Monthly List.`);
  } else {
    state.monthlyList.push({ id: med.id, qty: 30 });
    showToast(`${med.brandName} added to Monthly List (30/mo).`);
  }
  saveJson(STORAGE_KEYS.MONTHLY, state.monthlyList);
  renderPricing();
}

function setMonthlyQty(medId, qty) {
  const item = state.monthlyList.find((x) => x.id === medId);
  if (!item) return;
  const parsed = parseInt(qty, 10);
  item.qty = Number.isFinite(parsed) ? Math.max(1, Math.min(360, parsed)) : 30;
  saveJson(STORAGE_KEYS.MONTHLY, state.monthlyList);
  renderMonthlyTray();
}

function removeFromMonthlyList(medId) {
  state.monthlyList = state.monthlyList.filter((x) => x.id !== medId);
  saveJson(STORAGE_KEYS.MONTHLY, state.monthlyList);
  if (!state.monthlyList.length) closeMonthlyDrawer();
  renderPricing();
}

function openMonthlyDrawer() {
  if (!state.monthlyList.length) return;
  state.lastFocusedEl = document.activeElement;
  renderMonthlyTray();
  $("monthlyTrayDrawer").classList.remove("hidden");
  $("btnCloseMonthlyDrawer").focus();
}

function closeMonthlyDrawer() {
  const drawer = $("monthlyTrayDrawer");
  if (!drawer || drawer.classList.contains("hidden")) return;
  drawer.classList.add("hidden");
  if (state.lastFocusedEl && typeof state.lastFocusedEl.focus === "function") {
    state.lastFocusedEl.focus();
  }
}

function renderMonthlyTray() {
  const bar = $("monthlyTrayBar");
  if (!bar) return;
  const showBar = state.monthlyList.length > 0 && state.activeTab === "patient";

  if (!showBar) {
    bar.classList.add("hidden");
    document.body.classList.remove("has-monthly-bar");
    return;
  }

  let totalBranded = 0;
  let totalGeneric = 0;
  const itemsHtml = [];
  const waLines = ["MediBridge Monthly Chronic-Care Savings Estimate:"];

  state.monthlyList.forEach((entry) => {
    const med = MEDICINES.find((m) => m.id === entry.id);
    if (!med) return;
    const p = getEffectivePricing(med);
    const hasPrices = p.brandUnit !== null && p.genericUnit !== null;
    const mBrand = hasPrices ? p.brandUnit * entry.qty : 0;
    const mGeneric = hasPrices ? p.genericUnit * entry.qty : 0;
    const mSavings = Math.max(0, mBrand - mGeneric);
    totalBranded += mBrand;
    totalGeneric += mGeneric;

    const presetBtns = [15, 30, 60]
      .map((preset) => {
        const active = entry.qty === preset;
        return `<button type="button" data-action="monthly-preset" data-med-id="${escapeHtml(med.id)}" data-qty="${preset}"
          class="px-2 py-1 rounded-lg text-[11px] font-bold border transition ${
            active
              ? "bg-teal-800 text-white border-teal-800"
              : "bg-white text-slate-800 border-slate-300 hover:bg-slate-100"
          }">${preset}</button>`;
      })
      .join("");

    itemsHtml.push(`
      <div class="p-3.5 rounded-xl bg-white border border-slate-300 space-y-2.5">
        <div class="flex items-start justify-between gap-2">
          <div class="min-w-0">
            <h4 class="text-sm font-extrabold text-slate-900">${escapeHtml(med.brandName)}</h4>
            <p class="text-xs text-slate-600 break-words">${escapeHtml(med.salt)}</p>
          </div>
          <button type="button" data-action="monthly-remove" data-med-id="${escapeHtml(med.id)}"
            aria-label="Remove ${escapeHtml(med.brandName)} from monthly list"
            class="w-7 h-7 rounded-lg bg-slate-100 hover:bg-rose-100 text-slate-700 hover:text-rose-800 font-extrabold text-base flex items-center justify-center shrink-0">
            ×
          </button>
        </div>
        <div class="flex flex-wrap items-center justify-between gap-2 pt-1 border-t border-slate-200">
          <div class="flex items-center gap-1.5 flex-wrap">
            <button type="button" data-action="monthly-step" data-med-id="${escapeHtml(med.id)}" data-delta="-5" aria-label="Decrease monthly units for ${escapeHtml(med.brandName)}"
              class="w-7 h-7 rounded-lg bg-slate-200 hover:bg-slate-300 text-slate-900 font-extrabold text-sm">−</button>
            <span class="px-2 text-xs font-extrabold text-slate-900 min-w-[4.5rem] text-center">${entry.qty} / mo</span>
            <button type="button" data-action="monthly-step" data-med-id="${escapeHtml(med.id)}" data-delta="5" aria-label="Increase monthly units for ${escapeHtml(med.brandName)}"
              class="w-7 h-7 rounded-lg bg-slate-200 hover:bg-slate-300 text-slate-900 font-extrabold text-sm">+</button>
            <span class="text-slate-300 mx-0.5">|</span>
            ${presetBtns}
          </div>
          <div class="text-right">
            ${
              hasPrices
                ? `<p class="text-xs font-extrabold text-emerald-800">Save ₹${mSavings.toFixed(2)}/mo</p>
                   <p class="text-[11px] text-slate-600">₹${mBrand.toFixed(0)} → ₹${mGeneric.toFixed(0)}</p>`
                : `<p class="text-xs font-bold text-slate-500">Price unavailable</p>`
            }
          </div>
        </div>
      </div>
    `);

    if (hasPrices) {
      waLines.push(
        `• ${med.brandName} (${med.salt}) — ${entry.qty} units/mo: Brand ₹${mBrand.toFixed(0)} vs Generic ₹${mGeneric.toFixed(0)} (Save ₹${mSavings.toFixed(0)}/mo)`
      );
    } else {
      waLines.push(`• ${med.brandName} (${med.salt}) — ${entry.qty} units/mo`);
    }
  });

  const totalSavings = Math.max(0, totalBranded - totalGeneric);
  const yearlySavings = totalSavings * 12;
  const isEn = state.lang === "en";

  $("monthlyBarCount").textContent = isEn
    ? `${state.monthlyList.length} ${state.monthlyList.length === 1 ? "Med" : "Meds"}`
    : `${state.monthlyList.length} മരുന്ന്`;
  $("monthlyBarMonthlySavings").textContent = `₹${Math.round(totalSavings).toLocaleString("en-IN")}`;
  $("monthlyBarYearlySavings").textContent = `₹${Math.round(yearlySavings).toLocaleString("en-IN")}`;
  $("btnMonthlyExpand").textContent = isEn ? "Expand / View List" : "പട്ടിക കാണുക";

  $("monthlyDrawerItems").innerHTML = itemsHtml.join("");
  $("monthlyTotalBranded").textContent = `₹${totalBranded.toFixed(2)}`;
  $("monthlyTotalGeneric").textContent = `₹${totalGeneric.toFixed(2)}`;
  $("monthlyTotalSavings").textContent = `₹${totalSavings.toFixed(2)}`;
  $("monthlyYearlySavings").textContent = `₹${yearlySavings.toFixed(2)}`;

  waLines.push(`Total Est. Monthly Savings: ₹${totalSavings.toFixed(0)}`);
  waLines.push(`Total Est. Yearly Savings: ₹${yearlySavings.toFixed(0)}`);
  $("monthlyWaLink").href = `https://wa.me/?text=${encodeURIComponent(waLines.join("\n"))}`;

  bar.classList.remove("hidden");
  document.body.classList.add("has-monthly-bar");
}

// ==================== SHOW DOCTOR / PHARMACIST VERIFICATION MODAL ====================
function openDoctorVerifyModal() {
  state.lastFocusedEl = document.activeElement;
  const med = getSelectedMed();
  const rt = med.releaseType || "IR";
  const releaseText = RELEASE_LABELS[rt] || rt;
  const isApprovalRequired = med.safetyTier === "doctor_approval_required";

  $("dvBrandName").textContent = med.brandName;
  $("dvSaltName").textContent = med.salt;

  const dvRel = $("dvReleaseBadge");
  dvRel.textContent = `Release: ${releaseText}`;
  dvRel.className = `px-3 py-1 rounded-full text-xs font-extrabold ${
    rt !== "IR" ? "badge-release-mr" : "badge-release-ir"
  }`;

  const dvSafety = $("dvSafetyBadge");
  if (isApprovalRequired) {
    dvSafety.textContent = "Doctor / Pharmacist Approval Required";
    dvSafety.className = "px-3 py-1 rounded-full text-xs font-extrabold bg-amber-100 text-amber-950 border border-amber-400";
  } else {
    dvSafety.textContent = "Standard Salt-Matched Generic";
    dvSafety.className = "px-3 py-1 rounded-full text-xs font-extrabold bg-emerald-100 text-emerald-950 border border-emerald-400";
  }

  const waMessage = [
    "MediBridge Verification Request:",
    `Prescribed Brand: ${med.brandName}`,
    `Generic Salt & Strength: ${med.salt}`,
    `Release Type: ${releaseText}`,
    "Question: Can this prescription be safely filled with this salt-matched generic equivalent?"
  ].join("\n");
  $("doctorVerifyWaLink").href = `https://wa.me/?text=${encodeURIComponent(waMessage)}`;

  $("doctorVerifyModal").classList.remove("hidden");
  $("btnCloseDoctorModal").focus();
}

function closeDoctorVerifyModal() {
  $("doctorVerifyModal").classList.add("hidden");
  if (state.lastFocusedEl && typeof state.lastFocusedEl.focus === "function") {
    state.lastFocusedEl.focus();
  }
}

// ==================== RENDER: PILLAR 3 (FIND IT, RADAR, MAP) ====================
function renderHubButtons() {
  const container = $("hubButtons");
  container.innerHTML = "";
  KOTTAYAM_HUBS.forEach((hub) => {
    const btn = document.createElement("button");
    btn.type = "button";
    const active = state.userLoc.hubId === hub.id;
    btn.className = active
      ? "px-2.5 py-1 rounded-full text-xs font-bold bg-teal-800 text-white"
      : "px-2.5 py-1 rounded-full text-xs font-semibold bg-slate-100 hover:bg-slate-200 text-slate-800 border border-slate-300";
    btn.textContent = hub.name;
    btn.addEventListener("click", () => {
      state.userLoc = {
        lat: hub.lat,
        lon: hub.lon,
        label: `${hub.name} (Hub)`,
        hubId: hub.id
      };
      renderPharmacies();
      renderPortalDropdown();
    });
    container.appendChild(btn);
  });
}

function renderFilterBar(sortedWithStock) {
  const counts = {
    all: sortedWithStock.length,
    in_stock: sortedWithStock.filter((x) => x.stock.status === "in_stock").length,
    low_stock: sortedWithStock.filter((x) => x.stock.status === "low_stock").length,
    out_of_stock: sortedWithStock.filter((x) => x.stock.status === "out_of_stock").length,
    unknown: sortedWithStock.filter((x) => x.stock.status === "unknown").length
  };

  const filters = [
    { id: "all", label: "All" },
    { id: "in_stock", label: "In Stock" },
    { id: "low_stock", label: "Low Stock" },
    { id: "out_of_stock", label: "Out of Stock" },
    { id: "unknown", label: "Stock Unknown" }
  ];

  const bar = $("stockFilterBar");
  bar.innerHTML = "";
  filters.forEach((f) => {
    const btn = document.createElement("button");
    btn.type = "button";
    const active = state.stockFilter === f.id;
    btn.setAttribute("aria-pressed", String(active));
    btn.className = active
      ? "px-3 py-1.5 rounded-full text-xs font-extrabold bg-slate-900 text-white"
      : "px-3 py-1.5 rounded-full text-xs font-bold bg-slate-100 hover:bg-slate-200 text-slate-800 border border-slate-300";
    btn.textContent = `${f.label} (${counts[f.id]})`;
    btn.addEventListener("click", () => {
      state.stockFilter = f.id;
      renderPharmacies();
    });
    bar.appendChild(btn);
  });
}

function renderRadar(items) {
  const layer = $("radarDotsLayer");
  layer.innerHTML = "";
  const visible = items.slice(0, 18);

  visible.forEach((item) => {
    const radiusPx = Math.min(114, (item.distanceKm / 25) * 102);
    const angleRad = ((item.bearing - 90) * Math.PI) / 180;
    const x = 130 + radiusPx * Math.cos(angleRad);
    const y = 130 + radiusPx * Math.sin(angleRad);
    const meta = getStockLabel(item.stock.status);

    const g = document.createElementNS("http://www.w3.org/2000/svg", "g");
    const circle = document.createElementNS("http://www.w3.org/2000/svg", "circle");
    circle.setAttribute("cx", x.toFixed(1));
    circle.setAttribute("cy", y.toFixed(1));
    circle.setAttribute("r", "5.5");
    circle.setAttribute("fill", meta.color);
    circle.setAttribute("stroke", "#0f172a");
    circle.setAttribute("stroke-width", "1.4");

    const title = document.createElementNS("http://www.w3.org/2000/svg", "title");
    title.textContent = `${item.name} — ${item.distanceKm.toFixed(1)} km (${meta.text})`;

    g.appendChild(title);
    g.appendChild(circle);
    layer.appendChild(g);
  });
}

function ensureMapAndRender(items) {
  if (typeof window.L === "undefined" || isOffline()) {
    switchViewMode("radar");
    return;
  }

  if (!state.mapInstance) {
    state.mapInstance = window.L.map("pharmacyMap", {
      center: [state.userLoc.lat, state.userLoc.lon],
      zoom: 12
    });
    state.markerLayer = window.L.layerGroup().addTo(state.mapInstance);
    applyTileLayer(state.tileStyle);
  } else {
    state.mapInstance.setView([state.userLoc.lat, state.userLoc.lon], 12);
  }

  state.markerLayer.clearLayers();

  // User location dot
  window.L.circleMarker([state.userLoc.lat, state.userLoc.lon], {
    radius: 8,
    fillColor: "#0f766e",
    color: "#ffffff",
    weight: 2.5,
    fillOpacity: 1
  })
    .bindPopup(`<strong>You:</strong> ${escapeHtml(state.userLoc.label)}`)
    .addTo(state.markerLayer);

  items.forEach((item) => {
    const meta = getStockLabel(item.stock.status);
    const safeLat = Number(item.lat);
    const safeLon = Number(item.lon);
    if (!Number.isFinite(safeLat) || !Number.isFinite(safeLon)) return;

    const dirUrl = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(`${safeLat},${safeLon}`)}`;

    window.L.circleMarker([safeLat, safeLon], {
      radius: 7.5,
      fillColor: meta.color,
      color: "#0f172a",
      weight: 1.5,
      fillOpacity: 0.95
    })
      .bindPopup(
        `<div style="min-width:170px">
          <strong>${escapeHtml(item.name)}</strong><br/>
          <span style="font-size:12px">${item.distanceKm.toFixed(1)} km • ${escapeHtml(meta.text)}</span><br/>
          <a href="${dirUrl}" target="_blank" rel="noopener noreferrer" style="color:#0f766e;font-weight:700;font-size:12px">Directions ↗</a>
        </div>`
      )
      .addTo(state.markerLayer);
  });

  setTimeout(() => {
    if (state.mapInstance) state.mapInstance.invalidateSize();
  }, 150);
}

function applyTileLayer(style) {
  if (!state.mapInstance || typeof window.L === "undefined") return;
  if (state.tileLayer) {
    state.mapInstance.removeLayer(state.tileLayer);
  }
  clearTimeout(state.tileWatchdogTimer);
  state.tileLoadedOnce = false;

  const url =
    style === "carto"
      ? "https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png"
      : "https://server.arcgisonline.com/ArcGIS/rest/services/World_Street_Map/MapServer/tile/{z}/{y}/{x}";
  const attribution =
    style === "carto"
      ? "&copy; CARTO &copy; OpenStreetMap contributors"
      : "Tiles &copy; Esri";

  state.tileLayer = window.L.tileLayer(url, {
    attribution,
    maxZoom: 19
  });

  state.tileLayer.on("tileload", () => {
    state.tileLoadedOnce = true;
    clearTimeout(state.tileWatchdogTimer);
  });

  state.tileLayer.addTo(state.mapInstance);

  // Silent 3.5s watchdog: fallback to Radar without showing any error banner
  state.tileWatchdogTimer = setTimeout(() => {
    if (!state.tileLoadedOnce && state.viewMode === "map") {
      switchViewMode("radar");
    }
  }, 3500);
}

function switchViewMode(mode) {
  state.viewMode = mode;
  const isRadar = mode === "radar";
  $("radarContainer").classList.toggle("hidden", !isRadar);
  $("mapContainer").classList.toggle("hidden", isRadar);
  $("btnViewRadar").setAttribute("aria-pressed", String(isRadar));
  $("btnViewMap").setAttribute("aria-pressed", String(!isRadar));
  $("btnViewRadar").className = isRadar
    ? "px-3 py-1 rounded-md text-xs font-bold bg-slate-900 text-white"
    : "px-3 py-1 rounded-md text-xs font-bold text-slate-800 hover:bg-slate-200";
  $("btnViewMap").className = !isRadar
    ? "px-3 py-1 rounded-md text-xs font-bold bg-slate-900 text-white"
    : "px-3 py-1 rounded-md text-xs font-bold text-slate-800 hover:bg-slate-200";

  if (!isRadar) {
    const med = getSelectedMed();
    const sorted = getSortedPharmacies().map((p) => ({
      ...p,
      stock: getStockInfo(p, med.id)
    }));
    const filtered =
      state.stockFilter === "all"
        ? sorted
        : sorted.filter((x) => x.stock.status === state.stockFilter);
    ensureMapAndRender(filtered);
  }
}

function renderPharmacies() {
  const med = getSelectedMed();
  renderHubButtons();
  $("locationLabel").textContent = `Showing distances from: ${state.userLoc.label}`;

  const sortedWithStock = getSortedPharmacies().map((p) => ({
    ...p,
    stock: getStockInfo(p, med.id)
  }));

  renderFilterBar(sortedWithStock);

  const filtered =
    state.stockFilter === "all"
      ? sortedWithStock
      : sortedWithStock.filter((x) => x.stock.status === state.stockFilter);

  renderRadar(filtered);
  if (state.viewMode === "map") {
    ensureMapAndRender(filtered);
  }

  const listEl = $("pharmacyList");
  if (!filtered.length) {
    listEl.innerHTML = `<div class="md:col-span-2 p-6 text-center rounded-xl bg-slate-50 border border-slate-200 text-sm text-slate-700 font-medium">No pharmacies match the selected stock filter.</div>`;
    return;
  }

  const offlineNow = isOffline();

  listEl.innerHTML = filtered
    .map((p) => {
      const meta = getStockLabel(p.stock.status);
      const originLabel =
        p.stock.origin === "portal"
          ? isLiveFirebaseActive()
            ? "Portal updated (Firestore)"
            : "Portal updated (Local)"
          : p.stock.origin === "unknown"
          ? "No portal update yet"
          : "Demo data";

      const safeLat = Number(p.lat);
      const safeLon = Number(p.lon);
      const dirLink =
        Number.isFinite(safeLat) && Number.isFinite(safeLon)
          ? `<a href="https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(`${safeLat},${safeLon}`)}" target="_blank" rel="noopener noreferrer" class="px-3 py-1.5 rounded-lg border border-slate-300 bg-white hover:bg-slate-100 text-xs font-bold text-slate-800">Directions ↗</a>`
          : "";

      const cachedChip = offlineNow
        ? `<span class="px-2 py-0.5 rounded bg-amber-100 text-amber-950 border border-amber-300 text-[11px] font-bold">Cached — may be outdated</span>`
        : "";

      return `
        <div class="p-4 rounded-xl border border-slate-200 bg-slate-50/70 flex flex-col justify-between gap-3">
          <div>
            <div class="flex items-start justify-between gap-2">
              <div>
                <h4 class="text-sm font-extrabold text-slate-900">${escapeHtml(p.name)}</h4>
                <p class="text-xs text-slate-700 mt-0.5">${escapeHtml(p.address)}</p>
              </div>
              <span class="shrink-0 px-2.5 py-1 rounded-full text-xs font-extrabold ${meta.badgeClass}">${escapeHtml(meta.text)}</span>
            </div>

            <div class="mt-2.5 flex flex-wrap items-center gap-2 text-xs text-slate-700">
              <span class="font-extrabold text-teal-900">${p.distanceKm.toFixed(1)} km away</span>
              <span>•</span>
              <span>${escapeHtml(p.type)}</span>
              <span>•</span>
              <span class="px-2 py-0.5 rounded bg-slate-200 text-slate-800 font-semibold text-[11px]">${escapeHtml(originLabel)}</span>
              ${cachedChip}
            </div>
          </div>

          <div class="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-slate-200">
            <span class="text-xs text-slate-600">${escapeHtml(p.hours)}</span>
            <div class="flex items-center gap-2">
              ${dirLink}
              <button
                type="button"
                data-action="open-alert"
                data-town="${escapeHtml(p.town)}"
                class="px-3 py-1.5 rounded-lg bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold"
              >
                Alert
              </button>
            </div>
          </div>
        </div>
      `;
    })
    .join("");
}

// ==================== PHARMACY PORTAL ====================
function isPortalUnlocked() {
  if (state.firebaseEnabled && !isOffline()) {
    return Boolean(state.authUser && state.assignedPharmacyId);
  }
  return state.localDemoUnlocked || Boolean(state.authUser && state.assignedPharmacyId);
}

function renderPortal() {
  const unlocked = isPortalUnlocked();
  $("portalAuthCard").classList.toggle("hidden", unlocked);
  $("portalWorkspace").classList.toggle("hidden", !unlocked);

  if (!unlocked) {
    if (isLiveFirebaseActive()) {
      $("portalAuthDesc").textContent =
        "Sign in with your assigned Firebase Pharmacy account. Security rules restrict each pharmacy to editing only its own stock and viewing patient alerts.";
      $("firebaseLoginForm").classList.remove("hidden");
      $("localDemoAuthBox").classList.add("hidden");
    } else {
      $("portalAuthDesc").textContent =
        "Firebase credentials are not configured yet (or device is offline). Use the Local Demo Portal fallback below to test stock toggles and emergency alert fulfillment.";
      $("firebaseLoginForm").classList.add("hidden");
      $("localDemoAuthBox").classList.remove("hidden");
    }
    return;
  }

  // Unlocked workspace
  if (state.authUser && state.assignedPharmacyId && isLiveFirebaseActive()) {
    $("portalModePill").textContent = "Firebase Live Sync Active";
    $("portalModePill").className = "px-2.5 py-0.5 rounded-full text-xs font-extrabold bg-emerald-100 text-emerald-950";
    $("portalSignedInAs").textContent = `Signed in as ${state.authUser.email} • Locked to assigned pharmacy`;
  } else {
    $("portalModePill").textContent = "Offline / Local Demo Fallback (Not Real Security)";
    $("portalModePill").className = "px-2.5 py-0.5 rounded-full text-xs font-extrabold bg-amber-100 text-amber-950";
    $("portalSignedInAs").textContent = "Updates save in localStorage and sync across open tabs on this browser.";
  }

  renderPortalDropdown();
  renderPortalStockGrid();
  renderPortalAlerts();
  renderPortalPriceEditor();
}

function renderPortalPriceEditor() {
  const select = $("portalPriceMedSelect");
  if (!select) return;
  const prev = select.value || state.selectedMedId;
  select.innerHTML = MEDICINES.map(
    (m) => `<option value="${escapeHtml(m.id)}">${escapeHtml(m.brandName)} — ${escapeHtml(m.salt)}</option>`
  ).join("");
  if (MEDICINES.some((m) => m.id === prev)) select.value = prev;
  syncPortalPriceInputs();
}

function syncPortalPriceInputs() {
  const select = $("portalPriceMedSelect");
  if (!select || !select.value) return;
  const med = MEDICINES.find((m) => m.id === select.value);
  if (!med) return;
  const p = getEffectivePricing(med);
  $("portalBrandPackSize").value = p.brandPackSize ?? "";
  $("portalBrandPackPrice").value = p.brandPackPrice ?? "";
  $("portalGenericPackSize").value = p.genericPackSize ?? "";
  $("portalGenericPackPrice").value = p.genericPackPrice ?? "";
}

function renderPortalDropdown() {
  const select = $("portalPharmacySelect");
  if (!select) return;

  const sorted = getSortedPharmacies();
  const lockedToAssigned = Boolean(state.authUser && state.assignedPharmacyId && isLiveFirebaseActive());
  const targetId = lockedToAssigned ? resolveAssignedPharmacyId(state.assignedPharmacyId) : state.selectedPortalPharmacyId;

  // Populate options BEFORE setting selected value
  select.innerHTML = "";

  if (!lockedToAssigned) {
    const defOpt = document.createElement("option");
    defOpt.value = "";
    defOpt.textContent = "-- Select a pharmacy --";
    select.appendChild(defOpt);
  }

  sorted.forEach((p) => {
    if (lockedToAssigned && p.id !== targetId) return;
    const opt = document.createElement("option");
    opt.value = p.id;
    opt.textContent = `${p.name} (${p.distanceKm.toFixed(1)} km — ${p.town})`;
    select.appendChild(opt);
  });

  select.disabled = lockedToAssigned;

  if (targetId && [...select.options].some((o) => o.value === targetId)) {
    select.value = targetId;
    state.selectedPortalPharmacyId = targetId;
  } else if (lockedToAssigned && select.options.length) {
    select.selectedIndex = 0;
    state.selectedPortalPharmacyId = select.value;
  } else {
    select.value = "";
    state.selectedPortalPharmacyId = "";
  }
}

function renderPortalStockGrid() {
  const grid = $("portalStockGrid");
  const pharmId = state.selectedPortalPharmacyId;
  const pharmacy = state.pharmacies.find((p) => p.id === pharmId);

  if (!pharmacy) {
    grid.innerHTML = `<div class="md:col-span-2 p-5 rounded-xl bg-slate-50 border border-slate-200 text-sm text-slate-700 font-medium">Select a pharmacy above to manage its medicine stock levels.</div>`;
    return;
  }

  grid.innerHTML = MEDICINES.map((med) => {
    const stock = getStockInfo(pharmacy, med.id);
    const meta = getStockLabel(stock.status);
    return `
      <div class="p-3.5 rounded-xl border border-slate-200 bg-slate-50 flex flex-col gap-2.5">
        <div class="flex items-start justify-between gap-2">
          <div>
            <div class="text-sm font-extrabold text-slate-900">${escapeHtml(med.brandName)}</div>
            <div class="text-xs text-slate-600">${escapeHtml(med.genericName)}</div>
          </div>
          <span class="px-2 py-0.5 rounded-full text-[11px] font-extrabold ${meta.badgeClass}">${escapeHtml(meta.text)}</span>
        </div>
        <div class="flex flex-wrap gap-1.5">
          ${["in_stock", "low_stock", "out_of_stock", "unknown"]
            .map((st) => {
              const stMeta = getStockLabel(st);
              const active = stock.status === st;
              return `
                <button
                  type="button"
                  data-action="set-stock"
                  data-pharmacy-id="${escapeHtml(pharmacy.id)}"
                  data-med-id="${escapeHtml(med.id)}"
                  data-status="${st}"
                  class="px-2.5 py-1 rounded-lg text-xs font-bold border transition ${
                    active
                      ? "bg-slate-900 text-white border-slate-900"
                      : "bg-white hover:bg-slate-100 text-slate-800 border-slate-300"
                  }"
                >
                  ${escapeHtml(stMeta.text)}
                </button>
              `;
            })
            .join("")}
        </div>
      </div>
    `;
  }).join("");
}

async function setPharmacyStock(pharmacyId, medId, status) {
  if (!state.stockOverrides[pharmacyId]) {
    state.stockOverrides[pharmacyId] = {};
  }
  state.stockOverrides[pharmacyId][medId] = status;
  saveJson(STORAGE_KEYS.STOCK, state.stockOverrides);

  if (isLiveFirebaseActive() && state.authUser && state.fbDb && state.fbModules) {
    try {
      const { fsMod } = state.fbModules;
      await fsMod.setDoc(
        fsMod.doc(state.fbDb, "pharmacies", pharmacyId),
        {
          stock: state.stockOverrides[pharmacyId],
          updatedAt: fsMod.serverTimestamp(),
          updatedBy: state.authUser.uid
        },
        { merge: true }
      );
      showToast("Stock updated and synced to Firestore.");
    } catch {
      showToast("Saved locally; Firestore write denied (check rules/pharmacy assignment).");
    }
  } else {
    showToast("Stock updated locally in this browser.");
  }

  renderAll();
}

function renderPortalAlerts() {
  const container = $("portalAlertsList");
  if (!isPortalUnlocked()) {
    container.innerHTML = "";
    return;
  }

  if (!state.alerts.length) {
    container.innerHTML = `<div class="p-4 rounded-xl bg-slate-50 border border-slate-200 text-sm text-slate-600">No emergency alerts submitted yet.</div>`;
    return;
  }

  container.innerHTML = state.alerts
    .map((al) => {
      const open = al.status === "open";
      return `
        <div class="p-4 rounded-xl border ${open ? "border-rose-300 bg-rose-50/50" : "border-emerald-300 bg-emerald-50/40"} flex flex-wrap items-center justify-between gap-3">
          <div class="space-y-1 text-sm">
            <div class="flex flex-wrap items-center gap-2">
              <span class="font-extrabold text-slate-900">${escapeHtml(al.medicineName)}</span>
              <span class="px-2 py-0.5 rounded-full text-[11px] font-extrabold ${
                open ? "bg-rose-600 text-white" : "bg-emerald-700 text-white"
              }">${open ? "OPEN ALERT" : "FULFILLED"}</span>
            </div>
            <p class="text-xs text-slate-800">
              <strong>Patient:</strong> ${escapeHtml(al.patientName)} • <strong>Phone:</strong> ${escapeHtml(al.phone)} • <strong>Area:</strong> ${escapeHtml(al.town)}
            </p>
            ${
              !open && al.fulfilledByPharmacyName
                ? `<p class="text-xs font-semibold text-emerald-900">Marked available by: ${escapeHtml(al.fulfilledByPharmacyName)}</p>`
                : ""
            }
          </div>

          ${
            open
              ? `<button
                  type="button"
                  data-action="fulfill-alert"
                  data-alert-id="${escapeHtml(al.id)}"
                  class="px-3.5 py-2 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-bold"
                >
                  Mark Available &amp; Fulfill
                </button>`
              : ""
          }
        </div>
      `;
    })
    .join("");
}

function updateAlertBadge() {
  const openCount = state.alerts.filter((a) => a.status === "open").length;
  const badge = $("openAlertCountBadge");
  if (openCount > 0 && isPortalUnlocked()) {
    badge.textContent = String(openCount);
    badge.classList.remove("hidden");
  } else {
    badge.classList.add("hidden");
  }
}

// ==================== MODALS (ESCAPE + FOCUS RESTORATION) ====================
function openAlertModal(prefillTown = "") {
  state.lastFocusedEl = document.activeElement;
  const med = getSelectedMed();
  $("alertMedName").value = med.brandName;
  $("alertTown").value = prefillTown || state.userLoc.label.replace(" (Hub)", "");
  $("alertModalNotice").textContent = isLiveFirebaseActive()
    ? "Live sync active: This alert will be shared with signed-in Kottayam pharmacies. In a medical emergency, call 108."
    : "Demo notice: Saved on this device only. In a real emergency, call 108.";
  $("alertModal").classList.remove("hidden");
  $("alertPatientName").focus();
}

function closeAlertModal() {
  $("alertModal").classList.add("hidden");
  if (state.lastFocusedEl && typeof state.lastFocusedEl.focus === "function") {
    state.lastFocusedEl.focus();
  }
}

function openFulfillConfirmation(alertId) {
  const pharmId = state.selectedPortalPharmacyId;
  const pharmacy = state.pharmacies.find((p) => p.id === pharmId);
  if (!pharmacy) {
    showToast("Please select a pharmacy first before fulfilling an alert.");
    $("portalPharmacySelect").focus();
    return;
  }

  const alertObj = state.alerts.find((a) => a.id === alertId);
  if (!alertObj) return;

  state.lastFocusedEl = document.activeElement;
  state.pendingFulfillAlertId = alertId;
  $("confirmFulfillBody").textContent =
    `Mark "${alertObj.medicineName}" as In Stock at "${pharmacy.name}" and mark this emergency alert as fulfilled?`;
  $("confirmFulfillModal").classList.remove("hidden");
  $("btnConfirmFulfill").focus();
}

function closeFulfillModal() {
  $("confirmFulfillModal").classList.add("hidden");
  state.pendingFulfillAlertId = null;
  if (state.lastFocusedEl && typeof state.lastFocusedEl.focus === "function") {
    state.lastFocusedEl.focus();
  }
}

async function confirmFulfillAction() {
  const alertId = state.pendingFulfillAlertId;
  const pharmId = state.selectedPortalPharmacyId;
  const pharmacy = state.pharmacies.find((p) => p.id === pharmId);
  const alertObj = state.alerts.find((a) => a.id === alertId);

  if (!pharmacy || !alertObj) {
    closeFulfillModal();
    return;
  }

  await setPharmacyStock(pharmacy.id, alertObj.medicineId, "in_stock");

  const idx = state.alerts.findIndex((a) => a.id === alertId);
  if (idx !== -1) {
    state.alerts[idx] = {
      ...state.alerts[idx],
      status: "fulfilled",
      fulfilledByPharmacyId: pharmacy.id,
      fulfilledByPharmacyName: pharmacy.name
    };
    saveJson(STORAGE_KEYS.ALERTS, state.alerts);
  }

  if (isLiveFirebaseActive() && state.authUser && state.fbDb && state.fbModules) {
    try {
      const { fsMod } = state.fbModules;
      await fsMod.updateDoc(fsMod.doc(state.fbDb, "emergencyAlerts", alertObj.id), {
        status: "fulfilled",
        fulfilledBy: pharmacy.id,
        fulfilledAt: fsMod.serverTimestamp(),
        fulfilledByPharmacyId: pharmacy.id,
        fulfilledByPharmacyName: pharmacy.name
      });
    } catch (err) {
      console.error("[MediBridge] Failed to fulfill emergency alert in Firestore:", err);
      closeFulfillModal();
      showToast(`Firestore update failed: ${err?.message || "permission or document error"}`);
      renderAll();
      return;
    }
  }

  closeFulfillModal();
  showToast(`Marked ${alertObj.medicineName} available at ${pharmacy.name}.`);
  renderAll();
}

// ==================== SYNC / OFFLINE STATUS UI ====================
function updateSyncStatusUI() {
  const offlineNow = isOffline();
  $("offlineBanner").classList.toggle("hidden", !offlineNow);

  const badgeText = $("syncModeText");
  const dot = $("syncModeBadge").querySelector("span");

  if (offlineNow) {
    badgeText.textContent = "Offline Mode (Cached Local Data)";
    dot.className = "w-2 h-2 rounded-full bg-rose-400";
  } else if (state.firebaseEnabled) {
    badgeText.textContent = "Firebase Firestore Live Sync";
    dot.className = "w-2 h-2 rounded-full bg-emerald-400";
  } else {
    badgeText.textContent = "Local Demo Mode (Browser Sync)";
    dot.className = "w-2 h-2 rounded-full bg-amber-400";
  }
}

function renderAll() {
  renderQuickChips();
  renderMedicineInfo();
  renderPricing();
  renderPharmacies();
  if (state.activeTab === "portal") {
    renderPortal();
  }
  updateAlertBadge();
}

// ==================== EVENT LISTENERS ====================
function bindEvents() {
  // Tabs
  $("tabPatient").addEventListener("click", () => switchTab("patient"));
  $("tabPortal").addEventListener("click", () => switchTab("portal"));

  // Large Text Toggle
  const savedLarge = localStorage.getItem(STORAGE_KEYS.LARGE_TEXT) === "true";
  applyLargeText(savedLarge);
  $("btnLargeText").addEventListener("click", () => {
    const next = !document.documentElement.classList.contains("large-text");
    localStorage.setItem(STORAGE_KEYS.LARGE_TEXT, String(next));
    applyLargeText(next);
  });

  // Search Combobox & Keyboard Nav
  const searchInput = $("medicineSearch");
  searchInput.addEventListener("input", (e) => {
    const val = e.target.value;
    $("btnClearSearch").classList.toggle("hidden", !val.trim());
    state.activeComboIndex = -1;
    renderSearchDropdown(filterMedicines(val));
  });

  searchInput.addEventListener("focus", () => {
    renderSearchDropdown(filterMedicines(searchInput.value));
  });

  searchInput.addEventListener("keydown", (e) => {
    const list = $("searchListbox");
    const open = !list.classList.contains("hidden");

    if (e.key === "ArrowDown") {
      e.preventDefault();
      if (!open) renderSearchDropdown(filterMedicines(searchInput.value));
      if (state.searchMatches.length) {
        state.activeComboIndex = (state.activeComboIndex + 1) % state.searchMatches.length;
        updateComboHighlight();
      }
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      if (state.searchMatches.length) {
        state.activeComboIndex =
          (state.activeComboIndex - 1 + state.searchMatches.length) % state.searchMatches.length;
        updateComboHighlight();
      }
    } else if (e.key === "Enter") {
      if (open && state.searchMatches.length) {
        e.preventDefault();
        const pick = state.searchMatches[Math.max(0, state.activeComboIndex)];
        if (pick) selectMedicine(pick.id);
      }
    } else if (e.key === "Escape") {
      closeSearchDropdown();
    }
  });

  $("searchListbox").addEventListener("click", (e) => {
    const li = e.target.closest("li[data-med-id]");
    if (li) selectMedicine(li.dataset.medId);
  });

  document.addEventListener("click", (e) => {
    if (!e.target.closest("#medicineSearch") && !e.target.closest("#searchListbox")) {
      closeSearchDropdown();
    }
  });

  $("btnClearSearch").addEventListener("click", () => {
    searchInput.value = "";
    $("btnClearSearch").classList.add("hidden");
    renderSearchDropdown(MEDICINES);
    searchInput.focus();
  });

  // Language toggle
  $("btnLangEn").addEventListener("click", () => {
    state.lang = "en";
    renderMedicineInfo();
    renderPricing();
  });
  $("btnLangMl").addEventListener("click", () => {
    state.lang = "ml";
    renderMedicineInfo();
    renderPricing();
  });

  // Doctor / Pharmacist Verification Modal & Monthly Savings Tray
  $("btnShowDoctor").addEventListener("click", openDoctorVerifyModal);
  $("btnCloseDoctorModal").addEventListener("click", closeDoctorVerifyModal);
  $("btnCloseDoctorModalFooter").addEventListener("click", closeDoctorVerifyModal);

  $("btnMonthlyToggle").addEventListener("click", toggleSelectedInMonthlyList);
  $("btnMonthlyExpand").addEventListener("click", openMonthlyDrawer);
  $("btnCloseMonthlyDrawer").addEventListener("click", closeMonthlyDrawer);
  $("btnCloseMonthlyDrawerFooter").addEventListener("click", closeMonthlyDrawer);

  $("monthlyDrawerItems").addEventListener("click", (e) => {
    const btn = e.target.closest("button[data-action]");
    if (!btn) return;
    const action = btn.dataset.action;
    const medId = btn.dataset.medId;
    if (action === "monthly-preset") {
      setMonthlyQty(medId, parseInt(btn.dataset.qty, 10));
    } else if (action === "monthly-step") {
      const item = state.monthlyList.find((x) => x.id === medId);
      if (item) setMonthlyQty(medId, item.qty + parseInt(btn.dataset.delta, 10));
    } else if (action === "monthly-remove") {
      removeFromMonthlyList(medId);
    }
  });

  // Portal Pricing Form (only visible inside unlocked Pharmacy Portal)
  $("portalPriceMedSelect").addEventListener("change", syncPortalPriceInputs);
  $("portalPriceForm").addEventListener("submit", async (e) => {
    e.preventDefault();
    if (!isPortalUnlocked()) {
      showToast("Sign in to the Pharmacy Portal to edit prices.");
      return;
    }
    const medId = $("portalPriceMedSelect").value;
    const bSize = parseFloat($("portalBrandPackSize").value);
    const bPrice = parseFloat($("portalBrandPackPrice").value);
    const gSize = parseFloat($("portalGenericPackSize").value);
    const gPrice = parseFloat($("portalGenericPackPrice").value);

    const updated = {
      brandPackSize: Number.isFinite(bSize) && bSize > 0 ? bSize : null,
      brandPackPrice: Number.isFinite(bPrice) && bPrice > 0 ? bPrice : null,
      genericPackSize: Number.isFinite(gSize) && gSize > 0 ? gSize : null,
      genericPackPrice: Number.isFinite(gPrice) && gPrice > 0 ? gPrice : null
    };
    state.priceOverrides[medId] = updated;
    saveJson(STORAGE_KEYS.PRICES, state.priceOverrides);
    renderPricing();

    if (isLiveFirebaseActive() && state.authUser && state.fbDb && state.fbModules) {
      try {
        const { fsMod } = state.fbModules;
        await fsMod.setDoc(
          fsMod.doc(state.fbDb, "medicinePrices", medId),
          {
            ...updated,
            updatedAt: fsMod.serverTimestamp(),
            updatedBy: state.authUser.uid
          },
          { merge: true }
        );
        showToast("Verified prices synced to Firestore.");
        return;
      } catch {
        // Fallback notice below
      }
    }
    showToast("Verified prices saved in this browser.");
  });

  $("btnResetPrices").addEventListener("click", () => {
    const medId = $("portalPriceMedSelect").value || state.selectedMedId;
    delete state.priceOverrides[medId];
    saveJson(STORAGE_KEYS.PRICES, state.priceOverrides);
    syncPortalPriceInputs();
    renderPricing();
    showToast("Price overrides reset for this medicine.");
  });

  // GPS & View Mode
  $("btnUseGps").addEventListener("click", () => {
    if (!("geolocation" in navigator)) {
      showToast("GPS is not supported by this browser.");
      return;
    }
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        state.userLoc = {
          lat: pos.coords.latitude,
          lon: pos.coords.longitude,
          label: `Your GPS (${pos.coords.latitude.toFixed(3)}, ${pos.coords.longitude.toFixed(3)})`,
          hubId: null
        };
        renderPharmacies();
        renderPortalDropdown();
        showToast("Location updated using GPS.");
      },
      () => {
        showToast("Could not access GPS. Choose a Kottayam town hub instead.");
      },
      { enableHighAccuracy: true, timeout: 8000 }
    );
  });

  $("btnViewRadar").addEventListener("click", () => switchViewMode("radar"));
  $("btnViewMap").addEventListener("click", () => switchViewMode("map"));
  $("btnSwitchTile").addEventListener("click", () => {
    state.tileStyle = state.tileStyle === "esri" ? "carto" : "esri";
    applyTileLayer(state.tileStyle);
  });
  $("btnRefreshOsm").addEventListener("click", fetchOsmPharmacies);

  // Delegated click for Pharmacy Alert button (safe data-town attribute)
  $("pharmacyList").addEventListener("click", (e) => {
    const btn = e.target.closest('button[data-action="open-alert"]');
    if (btn) {
      openAlertModal(btn.dataset.town || "");
    }
  });
  $("btnQuickAlertTop").addEventListener("click", () => openAlertModal(""));

  // Alert Modal
  $("btnCloseAlertModal").addEventListener("click", closeAlertModal);
  $("btnCancelAlert").addEventListener("click", closeAlertModal);
  $("alertForm").addEventListener("submit", async (e) => {
    e.preventDefault();
    const med = getSelectedMed();
    const alertPayload = {
      id: `al-${Date.now()}`,
      medicineId: med.id,
      medicineName: med.brandName,
      patientName: $("alertPatientName").value.trim(),
      phone: $("alertPhone").value.trim(),
      town: $("alertTown").value.trim(),
      status: "open",
      createdAtMs: Date.now()
    };

    if (isLiveFirebaseActive() && state.fbDb && state.fbModules) {
      try {
        const { fsMod } = state.fbModules;
        await fsMod.addDoc(fsMod.collection(state.fbDb, "emergencyAlerts"), alertPayload);
        closeAlertModal();
        $("alertForm").reset();
        showToast("Alert sent to signed-in pharmacies via Firestore. In an emergency call 108.");
        return;
      } catch {
        // Fallback to local save below
      }
    }

    state.alerts.unshift(alertPayload);
    saveJson(STORAGE_KEYS.ALERTS, state.alerts);
    closeAlertModal();
    $("alertForm").reset();
    updateAlertBadge();
    renderPortalAlerts();
    showToast("Demo: saved on this device only. In an emergency call 108.");
  });

  // Portal Auth & Controls
  $("btnEnterLocalDemo").addEventListener("click", () => {
    state.localDemoUnlocked = true;
    renderPortal();
    updateAlertBadge();
  });

  $("firebaseLoginForm").addEventListener("submit", async (e) => {
    e.preventDefault();
    if (!state.fbAuth || !state.fbModules) return;
    const errEl = $("portalAuthError");
    errEl.classList.add("hidden");
    try {
      await state.fbModules.authMod.signInWithEmailAndPassword(
        state.fbAuth,
        $("portalEmail").value.trim(),
        $("portalPassword").value
      );
      $("firebaseLoginForm").reset();
    } catch (err) {
      errEl.textContent = err?.message || "Sign-in failed. Check email and password.";
      errEl.classList.remove("hidden");
    }
  });

  $("btnPortalSignOut").addEventListener("click", async () => {
    state.localDemoUnlocked = false;
    state.selectedPortalPharmacyId = "";
    if (state.fbAuth && state.fbModules && state.authUser) {
      await state.fbModules.authMod.signOut(state.fbAuth);
    }
    renderPortal();
    updateAlertBadge();
  });

  $("portalPharmacySelect").addEventListener("change", (e) => {
    state.selectedPortalPharmacyId = e.target.value;
    renderPortalStockGrid();
  });

  $("btnResetPharmacyStock").addEventListener("click", () => {
    const pharmId = state.selectedPortalPharmacyId;
    if (!pharmId) {
      showToast("Select a pharmacy first.");
      return;
    }
    delete state.stockOverrides[pharmId];
    saveJson(STORAGE_KEYS.STOCK, state.stockOverrides);
    renderAll();
    showToast("Cleared local stock overrides for selected pharmacy.");
  });

  $("portalStockGrid").addEventListener("click", (e) => {
    const btn = e.target.closest('button[data-action="set-stock"]');
    if (!btn) return;
    setPharmacyStock(btn.dataset.pharmacyId, btn.dataset.medId, btn.dataset.status);
  });

  $("portalAlertsList").addEventListener("click", (e) => {
    const btn = e.target.closest('button[data-action="fulfill-alert"]');
    if (!btn) return;
    openFulfillConfirmation(btn.dataset.alertId);
  });

  // Fulfill Confirmation Modal
  $("btnCloseFulfillModal").addEventListener("click", closeFulfillModal);
  $("btnCancelFulfill").addEventListener("click", closeFulfillModal);
  $("btnConfirmFulfill").addEventListener("click", confirmFulfillAction);

  // Escape Key closes active modals
  document.addEventListener("keydown", (e) => {
    if (e.key !== "Escape") return;
    if (!$("confirmFulfillModal").classList.contains("hidden")) {
      closeFulfillModal();
    } else if (!$("alertModal").classList.contains("hidden")) {
      closeAlertModal();
    } else if (!$("doctorVerifyModal").classList.contains("hidden")) {
      closeDoctorVerifyModal();
    } else if (!$("monthlyTrayDrawer").classList.contains("hidden")) {
      closeMonthlyDrawer();
    }
  });

  // Simulate Offline Button & Browser Online/Offline Events
  $("btnSimOffline").addEventListener("click", () => {
    state.simulatedOffline = !state.simulatedOffline;
    $("btnSimOffline").setAttribute("aria-pressed", String(state.simulatedOffline));
    $("btnSimOffline").textContent = state.simulatedOffline ? "Exit Simulated Offline" : "Simulate Offline";
    updateSyncStatusUI();
    if (state.simulatedOffline && state.viewMode === "map") {
      switchViewMode("radar");
    }
    renderAll();
  });

  window.addEventListener("online", () => {
    updateSyncStatusUI();
    renderAll();
  });
  window.addEventListener("offline", () => {
    updateSyncStatusUI();
    if (state.viewMode === "map") switchViewMode("radar");
    renderAll();
  });

  // Cross-tab localStorage Sync
  window.addEventListener("storage", (e) => {
    if (e.key === STORAGE_KEYS.STOCK) {
      state.stockOverrides = loadJson(STORAGE_KEYS.STOCK, {});
      renderAll();
    } else if (e.key === STORAGE_KEYS.ALERTS) {
      state.alerts = loadJson(STORAGE_KEYS.ALERTS, []);
      renderPortalAlerts();
      updateAlertBadge();
    } else if (e.key === STORAGE_KEYS.PRICES) {
      state.priceOverrides = loadJson(STORAGE_KEYS.PRICES, {});
      renderPricing();
    } else if (e.key === STORAGE_KEYS.MONTHLY) {
      state.monthlyList = sanitizeMonthlyList(loadJson(STORAGE_KEYS.MONTHLY, []));
      renderPricing();
    }
  });
}

function switchTab(tab) {
  state.activeTab = tab;
  const isPatient = tab === "patient";
  $("patientView").classList.toggle("hidden", !isPatient);
  $("portalView").classList.toggle("hidden", isPatient);

  $("tabPatient").setAttribute("aria-selected", String(isPatient));
  $("tabPortal").setAttribute("aria-selected", String(!isPatient));
  $("tabPatient").className = isPatient
    ? "px-3.5 py-1.5 rounded-md text-xs font-bold bg-white text-teal-900 shadow-sm transition"
    : "px-3.5 py-1.5 rounded-md text-xs font-bold text-teal-100 hover:text-white transition";
  $("tabPortal").className = !isPatient
    ? "px-3.5 py-1.5 rounded-md text-xs font-bold bg-white text-teal-900 shadow-sm transition flex items-center gap-1.5"
    : "px-3.5 py-1.5 rounded-md text-xs font-bold text-teal-100 hover:text-white transition flex items-center gap-1.5";

  if (!isPatient) {
    closeMonthlyDrawer();
    renderPortal();
  }
  renderMonthlyTray();
}

function applyLargeText(enabled) {
  document.documentElement.classList.toggle("large-text", enabled);
  $("btnLargeText").setAttribute("aria-pressed", String(enabled));
  $("btnLargeText").textContent = enabled ? "A- Normal Text" : "A+ Large Text";
}

function updateComboHighlight() {
  const list = $("searchListbox");
  const options = list.querySelectorAll("li[role='option']");
  options.forEach((opt, i) => {
    const active = i === state.activeComboIndex;
    opt.setAttribute("aria-selected", String(active));
    if (active) {
      $("medicineSearch").setAttribute("aria-activedescendant", opt.id);
      opt.scrollIntoView({ block: "nearest" });
    }
  });
}

// ==================== PWA SERVICE WORKER ====================
function registerServiceWorker() {
  if ("serviceWorker" in navigator && (location.protocol === "https:" || location.hostname === "localhost" || location.hostname === "127.0.0.1")) {
    navigator.serviceWorker.register("./sw.js").catch(() => {
      // Ignore registration failure on unsupported local previews
    });
  }
}

// ==================== BOOTSTRAP ====================
function init() {
  state.monthlyList = sanitizeMonthlyList(loadJson(STORAGE_KEYS.MONTHLY, []));
  bindEvents();
  $("medicineSearch").value = getSelectedMed().brandName;
  $("btnClearSearch").classList.remove("hidden");
  updateSyncStatusUI();
  renderAll();
  registerServiceWorker();
  initFirebaseIfConfigured();
  fetchOsmPharmacies();
}

init();
