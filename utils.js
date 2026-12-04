/**
 * tiny-js-utils — dependency-free JavaScript utilities.
 * MIT License. Free for anyone to use.
 */

// Format a number as Indonesian Rupiah, e.g. 1500000 -> "Rp1.500.000"
export function formatIDR(n) {
  return "Rp" + Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".");
}

// Turn a title into a URL slug, e.g. "Hello World!" -> "hello-world"
export function slugify(text) {
  return text.toLowerCase().trim().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
}

// Debounce: run fn only after `wait` ms of quiet
export function debounce(fn, wait = 300) {
  let t;
  return (...args) => {
    clearTimeout(t);
    t = setTimeout(() => fn(...args), wait);
  };
}

// Truncate text with an ellipsis
export function truncate(text, max = 100) {
  return text.length <= max ? text : text.slice(0, max - 1).trimEnd() + "…";
}

// Pick a random item from an array
export function sample(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}
