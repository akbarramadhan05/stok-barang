/**
 * Stokbar Umatis — helper global (HARUS script pertama di setiap halaman).
 */
window.STORAGE_KEYS = window.STORAGE_KEYS || {
  users: "stokbar_users",
  session: "stokbar_session",
  inventory: "stokbar_inventory",
  transactions: "stokbar_transactions",
  suppliers: "stokbar_suppliers",
  settings: "stokbar_settings",
};

function getJSON(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function setJSON(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
}

window.getJSON = getJSON;
window.setJSON = setJSON;
var STORAGE_KEYS = window.STORAGE_KEYS;
