/* Token edits made on /design-system. They are a preview, saved in this browser only.
   The real values are in src/styles/tokens.css. */

export type TokenEdits = Record<string, string>;

export const COLOUR_ROLES = [
  { token: "--brand", label: "Brand", use: "The loud surface. Hero, story, calls to action, and type on dark." },
  { token: "--brand-ink", label: "Brand ink", use: "Headlines and marks that sit on Brand." },
  { token: "--canvas", label: "Canvas", use: "The quiet dark surface behind the page and the footer." },
  { token: "--canvas-deep", label: "Canvas deep", use: "Small print chips that sit on Canvas." },
  { token: "--paper", label: "Paper", use: "The menu sheet and its tab." },
  { token: "--craft-ink", label: "Craft ink", use: "Type printed on cardboard." },
  { token: "--stage-bg", label: "Stage", use: "The default accent surface." },
];

const NO_EDITS: TokenEdits = {};
const KEY = "savvr-token-edits";
const CHANGED = "savvr:token-edits";

/* Runs before first paint, so saved edits never flash and the preloader holds the home page. */
export const BOOT_SCRIPT = `(function(){var h=document.documentElement;
var n=performance.getEntriesByType("navigation")[0];history.scrollRestoration="manual";
if(location.hash&&n&&n.type==="reload")history.replaceState(history.state,"",location.pathname+location.search);
if(location.pathname==="/"&&!matchMedia("(prefers-reduced-motion: reduce)").matches)h.dataset.loading="";
try{var t=JSON.parse(localStorage.getItem("${KEY}")||"null");for(var k in t)h.style.setProperty(k,t[k])}catch(e){}})()`;

/** The saved edits as a string, so React can compare snapshots cheaply. */
export function editsSnapshot() {
  try {
    return localStorage.getItem(KEY) ?? "";
  } catch {
    return "";
  }
}

export const parseEdits = (raw: string): TokenEdits => {
  try {
    return raw ? { ...JSON.parse(raw) } : NO_EDITS;
  } catch {
    return NO_EDITS;
  }
};

function apply(next: TokenEdits) {
  const html = document.documentElement;
  for (const name of Array.from(html.style)) if (name.startsWith("--")) html.style.removeProperty(name);
  for (const [token, value] of Object.entries(next)) html.style.setProperty(token, value);
}

export function saveEdits(next: TokenEdits) {
  apply(next);
  try {
    if (Object.keys(next).length) localStorage.setItem(KEY, JSON.stringify(next));
    else localStorage.removeItem(KEY);
  } catch {
    // Storage is blocked. The edits still apply to this page.
  }
  window.dispatchEvent(new Event(CHANGED));
}

/** Fires on edits here and in other tabs. */
export function onTokenEdit(cb: () => void) {
  const other = (e: StorageEvent) => {
    if (e.key !== KEY) return;
    apply(parseEdits(editsSnapshot()));
    cb();
  };
  window.addEventListener(CHANGED, cb);
  window.addEventListener("storage", other);
  return () => {
    window.removeEventListener(CHANGED, cb);
    window.removeEventListener("storage", other);
  };
}

/** WCAG contrast ratio of two hex colours, or null if either is not hex. */
export function contrast(a: string, b: string) {
  const luminance = (hex: string) => {
    const h = hex.trim().replace(/^#/, "");
    const full = h.length === 3 ? h.replace(/./g, "$&$&") : h;
    if (!/^[0-9a-f]{6}$/i.test(full)) return NaN;
    const [r, g, b] = [0, 2, 4].map((i) => {
      const v = parseInt(full.slice(i, i + 2), 16) / 255;
      return v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
    });
    return 0.2126 * r + 0.7152 * g + 0.0722 * b;
  };
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  const ratio = (hi + 0.05) / (lo + 0.05);
  return Number.isNaN(ratio) ? null : ratio;
}
