import { test } from "node:test";
import assert from "node:assert/strict";
import {
  slugify, capitalize, titleCase, camelCase, snakeCase, truncate, stripHtml,
  wordCount, mask, formatIDR, formatNumberID, clamp, randomInt, percentage,
  chunk, unique, shuffle, sample, groupBy, flatten, sumBy, pick, omit,
  deepClone, isEmpty, formatDateID, timeAgoID, addDays, isEmail, isPhoneID,
  normalizePhoneID, isNIK,
} from "./utils.js";

test("slugify", () => {
  assert.equal(slugify("Hello World!"), "hello-world");
  assert.equal(slugify("  Harga Promo 50%  "), "harga-promo-50");
});

test("case helpers", () => {
  assert.equal(capitalize("hello"), "Hello");
  assert.equal(titleCase("hello world"), "Hello World");
  assert.equal(camelCase("hello world"), "helloWorld");
  assert.equal(snakeCase("helloWorld"), "hello_world");
});

test("truncate & stripHtml & wordCount & mask", () => {
  assert.equal(truncate("hello world", 8), "hello w…");
  assert.equal(truncate("short", 10), "short");
  assert.equal(stripHtml("<p>Hello <b>world</b></p>"), "Hello world");
  assert.equal(wordCount("satu dua tiga"), 3);
  assert.equal(wordCount("   "), 0);
  assert.equal(mask("081234567890"), "0812****7890");
});

test("formatIDR & formatNumberID", () => {
  assert.equal(formatIDR(1500000), "Rp1.500.000");
  assert.equal(formatIDR(0), "Rp0");
  assert.equal(formatNumberID(1234567), "1.234.567");
});

test("clamp, randomInt, percentage", () => {
  assert.equal(clamp(15, 0, 10), 10);
  assert.equal(clamp(-5, 0, 10), 0);
  const r = randomInt(1, 6);
  assert.ok(r >= 1 && r <= 6);
  assert.equal(percentage(25, 200), 12.5);
  assert.equal(percentage(1, 0), 0);
});

test("array helpers", () => {
  assert.deepEqual(chunk([1, 2, 3, 4, 5], 2), [[1, 2], [3, 4], [5]]);
  assert.deepEqual(unique([1, 1, 2, 3, 3]), [1, 2, 3]);
  assert.deepEqual(flatten([1, [2, [3]]]), [1, 2, 3]);
  assert.equal(sumBy([{ p: 2 }, { p: 3 }], (i) => i.p), 5);
  const g = groupBy([{ c: "a" }, { c: "b" }, { c: "a" }], (x) => x.c);
  assert.equal(g.a.length, 2);
  assert.equal(g.b.length, 1);
  const original = [1, 2, 3];
  const shuffled = shuffle(original);
  assert.deepEqual([...shuffled].sort(), [1, 2, 3]);
  assert.deepEqual(original, [1, 2, 3]);
  assert.ok([1, 2, 3].includes(sample([1, 2, 3])));
});

test("object helpers", () => {
  assert.deepEqual(pick({ a: 1, b: 2, c: 3 }, ["a", "c"]), { a: 1, c: 3 });
  assert.deepEqual(omit({ a: 1, b: 2 }, ["b"]), { a: 1 });
  const src = { x: [1, { y: 2 }] };
  const copy = deepClone(src);
  copy.x[1].y = 99;
  assert.equal(src.x[1].y, 2);
  assert.ok(isEmpty(""));
  assert.ok(isEmpty([]));
  assert.ok(isEmpty({}));
  assert.ok(isEmpty(null));
  assert.ok(!isEmpty("a"));
});

test("dates (Indonesian)", () => {
  assert.equal(formatDateID(new Date(2026, 11, 4)), "4 Desember 2026");
  const now = new Date(2026, 11, 4, 12, 0, 0);
  assert.equal(timeAgoID(new Date(2026, 11, 4, 11, 55, 0), now), "5 menit yang lalu");
  assert.equal(timeAgoID(new Date(2026, 11, 2, 12, 0, 0), now), "2 hari yang lalu");
  assert.equal(timeAgoID(now, now), "baru saja");
  assert.equal(formatDateID(addDays(new Date(2026, 11, 4), 3)), "7 Desember 2026");
});

test("validation (Indonesian formats)", () => {
  assert.ok(isEmail("septian@example.com"));
  assert.ok(!isEmail("bukan-email"));
  assert.ok(isPhoneID("0812-3456-7890"));
  assert.ok(isPhoneID("+6281234567890"));
  assert.ok(!isPhoneID("0215551234"));
  assert.equal(normalizePhoneID("081234567890"), "+6281234567890");
  assert.equal(normalizePhoneID("6281234567890"), "+6281234567890");
  assert.ok(isNIK("3201231205800001"));
  assert.ok(isNIK("3201235205800001")); // female: day 12 + 40
  assert.ok(!isNIK("3201231213800001")); // month 13
  assert.ok(!isNIK("123"));
});
