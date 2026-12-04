# tiny-js-utils

A small collection of **dependency-free** JavaScript utility functions for
everyday web projects — with first-class support for **Indonesian formats**
(Rupiah currency, Indonesian dates, mobile numbers, NIK).

No build step, no dependencies. Plain ES modules that run in Node.js 18+
and modern browsers.

## Install

```bash
# clone and use directly
git clone https://github.com/RannnID/tiny-js-utils.git
```

```js
import { formatIDR, slugify, isPhoneID } from "./utils.js";
```

## Quick examples

```js
formatIDR(1500000);            // "Rp1.500.000"
slugify("Harga Promo 50%!");   // "harga-promo-50"
formatDateID(new Date());      // "4 Desember 2026"
isPhoneID("0812-3456-7890");   // true
normalizePhoneID("0812...");   // "+62812..."
timeAgoID(Date.now() - 5 * 60_000); // "5 menit yang lalu"
```

## API

### String
| Function | Example |
|---|---|
| `slugify(text)` | `"Hello World!" → "hello-world"` |
| `capitalize(text)` | `"hello" → "Hello"` |
| `titleCase(text)` | `"hello world" → "Hello World"` |
| `camelCase(text)` | `"hello world" → "helloWorld"` |
| `snakeCase(text)` | `"helloWorld" → "hello_world"` |
| `truncate(text, max)` | `"hello world", 8 → "hello w…"` |
| `stripHtml(html)` | `"<p>Hi</p>" → "Hi"` |
| `wordCount(text)` | `"satu dua" → 2` |
| `mask(value, start, end)` | `"081234567890" → "0812****7890"` |

### Number
| Function | Example |
|---|---|
| `formatIDR(n)` | `1500000 → "Rp1.500.000"` |
| `formatNumberID(n, decimals)` | `1234567 → "1.234.567"` |
| `clamp(n, min, max)` | `clamp(15, 0, 10) → 10` |
| `randomInt(min, max)` | inclusive random integer |
| `percentage(part, total)` | `percentage(25, 200) → 12.5` |

### Array
`chunk`, `unique`, `shuffle`, `sample`, `groupBy`, `flatten`, `sumBy`

### Object
`pick`, `omit`, `deepClone`, `isEmpty`

### Date (Indonesian)
| Function | Example |
|---|---|
| `formatDateID(date)` | `"4 Desember 2026"` |
| `timeAgoID(date, now?)` | `"5 menit yang lalu"` |
| `addDays(date, days)` | returns a new `Date` |

### Validation (Indonesian formats)
| Function | Notes |
|---|---|
| `isEmail(value)` | pragmatic email check |
| `isPhoneID(value)` | `08xx`, `628xx`, `+628xx` mobile numbers |
| `normalizePhoneID(value)` | normalizes to `+62` form |
| `isNIK(value)` | structural check: 16 digits + plausible birth date (incl. the +40 day rule for women). Does **not** verify against any registry. |

### Async & timing
`debounce`, `throttle`, `sleep`, `retry`

## Tests

```bash
npm test   # node --test, no dev dependencies needed
```

## License

MIT © Septian Aldera Ansa
