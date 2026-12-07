/**
 * LIGHTWEIGHT SUPABASE REST + AUTH CLIENT
 * Works cleanly with Supabase when `supabaseUrl` and `supabaseAnonKey` are set.
 * Falls back to localStorage preview mode during local development so the owner
 * can test every feature before deploying Supabase.
 */
import { DEFAULT_SITE_CONFIG } from "./config.js";
import { GALLERY_ITEMS } from "./data/media-gallery.js";

const LS_PREFIX = "cd_platform_";

export function getMergedConfig() {
  try {
    const saved = JSON.parse(localStorage.getItem(`${LS_PREFIX}config`) || "null");
    if (!saved) return structuredClone(DEFAULT_SITE_CONFIG);
    return {
      ...DEFAULT_SITE_CONFIG,
      ...saved,
      brand: { ...DEFAULT_SITE_CONFIG.brand, ...(saved.brand || {}) },
      integrations: { ...DEFAULT_SITE_CONFIG.integrations, ...(saved.integrations || {}) },
      languages: { ...DEFAULT_SITE_CONFIG.languages, ...(saved.languages || {}) },
      support: { ...DEFAULT_SITE_CONFIG.support, ...(saved.support || {}) },
      socialLinks: saved.socialLinks || DEFAULT_SITE_CONFIG.socialLinks,
      homeModules: saved.homeModules || DEFAULT_SITE_CONFIG.homeModules
    };
  } catch {
    return structuredClone(DEFAULT_SITE_CONFIG);
  }
}

export function saveLocalConfig(nextConfig) {
  localStorage.setItem(`${LS_PREFIX}config`, JSON.stringify(nextConfig));
}

function getLocalTable(name, defaultRows = []) {
  try {
    const raw = localStorage.getItem(`${LS_PREFIX}table_${name}`);
    return raw ? JSON.parse(raw) : defaultRows;
  } catch {
    return defaultRows;
  }
}

function setLocalTable(name, rows) {
  localStorage.setItem(`${LS_PREFIX}table_${name}`, JSON.stringify(rows));
}

// Seed default campaigns & categories for preview
export const DEFAULT_CAMPAIGNS = [
  {
    id: "camp-1",
    title: "Sacred Stories & Devotional Video Production",
    slug: "sacred-stories-production",
    description: "Supporting audio, lighting, research, and Bengali-English subtitle production for Devi series and Sacred Conversations.",
    goal_amount_inr: 50000,
    raised_amount_inr: 0,
    is_active: true
  },
  {
    id: "camp-2",
    title: "51 Shakti Peethas Research & Travel Archive",
    slug: "shakti-peethas-archive",
    description: "Documenting temple heritage, regional oral traditions, and respectful cultural photography across Shakti Peethas.",
    goal_amount_inr: 75000,
    raised_amount_inr: 0,
    is_active: true
  }
];

export const DEFAULT_CATEGORIES = [
  { id: "cat-1", name: "Devi & Shakti", slug: "devi-shakti", description: "Durga, Kali, Ten Mahavidyas & Shakta philosophy" },
  { id: "cat-2", name: "Sacred Conversations", slug: "sacred-conversations", description: "Rational spirituality, dignity & thoughtful dialogue" },
  { id: "cat-3", name: "Radha-Krishna Bhakti", slug: "radha-krishna-bhakti", description: "Gopi & Sakhi bhava, Padavali Kirtan & Gita" },
  { id: "cat-4", name: "Bengali Heritage & Sringar", slug: "bengali-heritage", description: "Sarees, Solah Shringar, alta, sindoor & home rituals" }
];

export function isLiveSupabase(cfg = getMergedConfig()) {
  return Boolean(cfg.integrations?.supabaseUrl && cfg.integrations?.supabaseAnonKey);
}

function headers(cfg, token) {
  return {
    "Content-Type": "application/json",
    apikey: cfg.integrations.supabaseAnonKey,
    Authorization: `Bearer ${token || cfg.integrations.supabaseAnonKey}`
  };
}

export function getAuthSession() {
  try {
    return JSON.parse(sessionStorage.getItem(`${LS_PREFIX}auth`) || "null");
  } catch {
    return null;
  }
}

export async function signInAdmin(email, password) {
  const cfg = getMergedConfig();
  if (isLiveSupabase(cfg)) {
    const res = await fetch(`${cfg.integrations.supabaseUrl.replace(/\/$/, "")}/auth/v1/token?grant_type=password`, {
      method: "POST",
      headers: headers(cfg),
      body: JSON.stringify({ email, password })
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error_description || data.msg || "Authentication failed");
    sessionStorage.setItem(`${LS_PREFIX}auth`, JSON.stringify(data));
    return data;
  }

  // Local preview demo sign-in (only when Supabase is NOT configured yet)
  const localPin = localStorage.getItem(`${LS_PREFIX}demo_admin_pass`) || "chandramukhi-preview";
  if (password === localPin) {
    const mock = { access_token: "local-preview-token", user: { email: email || "owner@preview.local" }, preview: true };
    sessionStorage.setItem(`${LS_PREFIX}auth`, JSON.stringify(mock));
    return mock;
  }
  throw new Error("Invalid preview password. Default preview passphrase is documented in the Admin Login card.");
}

export function signOutAdmin() {
  sessionStorage.removeItem(`${LS_PREFIX}auth`);
}

export async function fetchTable(table, query = "select=*&order=created_at.desc", defaultRows = []) {
  const cfg = getMergedConfig();
  if (isLiveSupabase(cfg)) {
    const session = getAuthSession();
    const res = await fetch(`${cfg.integrations.supabaseUrl.replace(/\/$/, "")}/rest/v1/${table}?${query}`, {
      headers: headers(cfg, session?.access_token)
    });
    if (!res.ok) throw new Error(`Failed reading ${table}`);
    return res.json();
  }
  return getLocalTable(table, defaultRows);
}

export async function insertRow(table, payload, defaultRows = []) {
  const cfg = getMergedConfig();
  const row = {
    id: crypto.randomUUID ? crypto.randomUUID() : `id-${Date.now()}-${Math.random().toString(16).slice(2)}`,
    created_at: new Date().toISOString(),
    ...payload
  };

  if (isLiveSupabase(cfg)) {
    const session = getAuthSession();
    const res = await fetch(`${cfg.integrations.supabaseUrl.replace(/\/$/, "")}/rest/v1/${table}`, {
      method: "POST",
      headers: { ...headers(cfg, session?.access_token), Prefer: "return=representation" },
      body: JSON.stringify(payload)
    });
    if (!res.ok) {
      const err = await res.json().catch(() => ({}));
      throw new Error(err.message || `Could not save to ${table}`);
    }
    return res.json();
  }

  const existing = getLocalTable(table, defaultRows);
  existing.unshift(row);
  setLocalTable(table, existing);
  return [row];
}

export async function updateRow(table, id, patch, defaultRows = []) {
  const cfg = getMergedConfig();
  if (isLiveSupabase(cfg)) {
    const session = getAuthSession();
    const res = await fetch(`${cfg.integrations.supabaseUrl.replace(/\/$/, "")}/rest/v1/${table}?id=eq.${encodeURIComponent(id)}`, {
      method: "PATCH",
      headers: { ...headers(cfg, session?.access_token), Prefer: "return=representation" },
      body: JSON.stringify(patch)
    });
    if (!res.ok) throw new Error(`Could not update ${table}`);
    return res.json();
  }

  const rows = getLocalTable(table, defaultRows).map((r) => (r.id === id ? { ...r, ...patch } : r));
  setLocalTable(table, rows);
  return rows.filter((r) => r.id === id);
}

export async function deleteRow(table, id, defaultRows = []) {
  const cfg = getMergedConfig();
  if (isLiveSupabase(cfg)) {
    const session = getAuthSession();
    const res = await fetch(`${cfg.integrations.supabaseUrl.replace(/\/$/, "")}/rest/v1/${table}?id=eq.${encodeURIComponent(id)}`, {
      method: "DELETE",
      headers: headers(cfg, session?.access_token)
    });
    if (!res.ok) throw new Error(`Could not delete from ${table}`);
    return true;
  }

  const rows = getLocalTable(table, defaultRows).filter((r) => r.id !== id);
  setLocalTable(table, rows);
  return true;
}

export function getCombinedGallery() {
  const saved = getLocalTable("media_gallery", []);
  return saved.length ? [...saved, ...GALLERY_ITEMS] : GALLERY_ITEMS;
}
