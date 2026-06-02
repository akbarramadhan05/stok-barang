/**
 * Supabase URL/key — muat SETELAH js/stokbar-core.js
 */
(function () {
  const DEFAULT_URL = "https://klblycxszklteapdfwyf.supabase.co";

  function normalizeSupabaseUrl(url) {
    if (!url || typeof url !== "string") return "";
    const trimmed = url.trim().replace(/\/+$/, "");
    try {
      const u = new URL(trimmed);
      if (!u.hostname.includes("supabase.co")) return "";
      return u.origin;
    } catch {
      return "";
    }
  }

  function normalizeKey(key) {
    if (!key || typeof key !== "string") return "";
    return key.trim().replace(/^["']|["']$/g, "");
  }

  window.SUPABASE_URL =
    normalizeSupabaseUrl(window.SUPABASE_URL) || DEFAULT_URL;
  window.SUPABASE_ANON_KEY = normalizeKey(window.SUPABASE_ANON_KEY) || "";
})();
