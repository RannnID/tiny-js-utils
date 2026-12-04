/**
 * tiny-js-utils — a dependency-free JavaScript utility library.
 *
 * Small, tested helpers for everyday web projects, with first-class
 * support for Indonesian formats (Rupiah, dates, phone numbers, NIK).
 *
 * MIT License. Free for anyone to use.
 */

/* ------------------------------------------------------------------ */
/* String                                                              */
/* ------------------------------------------------------------------ */

// "Hello World!" -> "hello-world"
export function slugify(text) {
  return String(text)
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

// "hello world" -> "Hello world"
export function capitalize(text) {
  const s = String(text);
  return s.charAt(0).toUpperCase() + s.slice(1);
}

// "hello world" -> "Hello World"
export function titleCase(text) {
  return String(text).replace(/\b\w/g, (c) => c.toUpperCase());
}

// "hello world" -> "helloWorld"
export function camelCase(text) {
  return String(text)
    .toLowerCase()
    .replace(/[^a-z0-9]+(.)/g, (_, c) => c.toUpperCase());
}

// "helloWorld" -> "hello_world"
export function snakeCase(text) {
  return String(text)
    .replace(/([a-z0-9])([A-Z])/g, "$1_$2")
    .replace(/[\s-]+/g, "_")
    .toLowerCase();
}

// Truncate text with an ellipsis: truncate("hello world", 8) -> "hello w…"
export function truncate(text, max = 100) {
  const s = String(text);
  return s.length <= max ? s : s.slice(0, max - 1).trimEnd() + "…";
}

// "<p>Hello <b>world</b></p>" -> "Hello world"
export function stripHtml(html) {
  return String(html).replace(/<[^>]*>/g, "").replace(/\s+/g, " ").trim();
}

// Count words in a text
export function wordCount(text) {
  const m = String(text).trim().match(/\S+/g);
  return m ? m.length : 0;
}

// Mask the middle of a string: mask("081234567890") -> "0812****7890"
export function mask(value, visibleStart = 4, visibleEnd = 4, char = "*") {
  const s = String(value);
  if (s.length <= visibleStart + visibleEnd) return s;
  return (
    s.slice(0, visibleStart) +
    char.repeat(s.length - visibleStart - visibleEnd) +
    s.slice(s.length - visibleEnd)
  );
}

/* ------------------------------------------------------------------ */
/* Number                                                              */
/* ------------------------------------------------------------------ */

// 1500000 -> "Rp1.500.000"
export function formatIDR(n) {
  return "Rp" + Math.round(Number(n)).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".");
}

// 1234567.89 -> "1.234.567,89" (id-ID formatting)
export function formatNumberID(n, decimals = 0) {
  return Number(n).toLocaleString("id-ID", {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  });
}

// Keep n inside [min, max]
export function clamp(n, min, max) {
  return Math.min(max, Math.max(min, Number(n)));
}

// Random integer in [min, max], both inclusive
export function randomInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

// percentage(25, 200) -> 12.5
export function percentage(part, total, decimals = 1) {
  if (!total) return 0;
  return Number(((part / total) * 100).toFixed(decimals));
}

/* ------------------------------------------------------------------ */
/* Array                                                               */
/* ------------------------------------------------------------------ */

// Split an array into chunks of `size`
export function chunk(arr, size) {
  const out = [];
  for (let i = 0; i < arr.length; i += size) out.push(arr.slice(i, i + size));
  return out;
}

// Remove duplicates (SameValueZero)
export function unique(arr) {
  return [...new Set(arr)];
}

// Return a shuffled copy (Fisher-Yates); the original is untouched
export function shuffle(arr) {
  const out = [...arr];
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

// Pick one random item
export function sample(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

// Group items by the key returned from fn: groupBy(users, u => u.city)
export function groupBy(arr, fn) {
  const out = {};
  for (const item of arr) {
    const key = fn(item);
    (out[key] ??= []).push(item);
  }
  return out;
}

// Flatten nested arrays to `depth` (default: fully)
export function flatten(arr, depth = Infinity) {
  return arr.flat(depth);
}

// Sum a numeric field: sumBy(items, i => i.price)
export function sumBy(arr, fn) {
  return arr.reduce((acc, item) => acc + Number(fn(item)) || 0, 0);
}

/* ------------------------------------------------------------------ */
/* Object                                                              */
/* ------------------------------------------------------------------ */

// Keep only the listed keys
export function pick(obj, keys) {
  const out = {};
  for (const k of keys) if (k in obj) out[k] = obj[k];
  return out;
}

// Copy without the listed keys
export function omit(obj, keys) {
  const drop = new Set(keys);
  return Object.fromEntries(Object.entries(obj).filter(([k]) => !drop.has(k)));
}

// Deep clone plain data (objects, arrays, dates)
export function deepClone(value) {
  return structuredClone(value);
}

// True for null, undefined, "", [], {}
export function isEmpty(value) {
  if (value == null) return true;
  if (typeof value === "string" || Array.isArray(value)) return value.length === 0;
  if (typeof value === "object") return Object.keys(value).length === 0;
  return false;
}

/* ------------------------------------------------------------------ */
/* Date (Indonesian)                                                   */
/* ------------------------------------------------------------------ */

const MONTHS_ID = [
  "Januari", "Februari", "Maret", "April", "Mei", "Juni",
  "Juli", "Agustus", "September", "Oktober", "November", "Desember",
];

// new Date(2026, 11, 4) -> "4 Desember 2026"
export function formatDateID(date) {
  const d = new Date(date);
  return `${d.getDate()} ${MONTHS_ID[d.getMonth()]} ${d.getFullYear()}`;
}

// Relative time in Indonesian: "baru saja", "5 menit yang lalu", "2 hari yang lalu"
export function timeAgoID(date, now = new Date()) {
  const seconds = Math.floor((new Date(now) - new Date(date)) / 1000);
  if (seconds < 60) return "baru saja";
  const minutes = Math.floor(seconds / 60);
  if (minutes < 60) return `${minutes} menit yang lalu`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours} jam yang lalu`;
  const days = Math.floor(hours / 24);
  if (days < 30) return `${days} hari yang lalu`;
  const months = Math.floor(days / 30);
  if (months < 12) return `${months} bulan yang lalu`;
  return `${Math.floor(months / 12)} tahun yang lalu`;
}

// Add days to a date; returns a new Date
export function addDays(date, days) {
  const d = new Date(date);
  d.setDate(d.getDate() + days);
  return d;
}

/* ------------------------------------------------------------------ */
/* Validation (Indonesian formats)                                     */
/* ------------------------------------------------------------------ */

// Pragmatic email check
export function isEmail(value) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(String(value));
}

// Indonesian mobile numbers: 08xx, 628xx or +628xx, 10-14 digits total
export function isPhoneID(value) {
  const digits = String(value).replace(/[\s-]/g, "");
  return /^(\+62|62|0)8\d{8,11}$/.test(digits);
}

// Normalize an Indonesian mobile number to +62 form
export function normalizePhoneID(value) {
  let digits = String(value).replace(/[\s-]/g, "");
  if (digits.startsWith("+62")) return digits;
  if (digits.startsWith("62")) return "+" + digits;
  if (digits.startsWith("0")) return "+62" + digits.slice(1);
  return digits;
}

// Basic NIK validation: 16 digits with a plausible birth date in digits 7-12
// (DDMMYY, with +40 on the day for women). Structural check only — it does
// not verify the NIK against any registry.
export function isNIK(value) {
  const s = String(value);
  if (!/^\d{16}$/.test(s)) return false;
  let day = Number(s.slice(6, 8));
  const month = Number(s.slice(8, 10));
  if (day > 40) day -= 40;
  return day >= 1 && day <= 31 && month >= 1 && month <= 12;
}

/* ------------------------------------------------------------------ */
/* Async & timing                                                      */
/* ------------------------------------------------------------------ */

// Run fn only after `wait` ms of quiet
export function debounce(fn, wait = 300) {
  let t;
  return (...args) => {
    clearTimeout(t);
    t = setTimeout(() => fn(...args), wait);
  };
}

// Run fn at most once per `wait` ms
export function throttle(fn, wait = 300) {
  let last = 0;
  return (...args) => {
    const now = Date.now();
    if (now - last >= wait) {
      last = now;
      fn(...args);
    }
  };
}

// Promise-based setTimeout
export function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

// Retry an async function up to `times` attempts with a delay between tries
export async function retry(fn, { times = 3, delayMs = 500 } = {}) {
  let lastError;
  for (let attempt = 1; attempt <= times; attempt++) {
    try {
      return await fn(attempt);
    } catch (err) {
      lastError = err;
      if (attempt < times) await sleep(delayMs);
    }
  }
  throw lastError;
}
