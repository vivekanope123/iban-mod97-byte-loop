// Bulk IBAN checksum validator: one pass over the raw bytes.
//
// Spaces are skipped and a-z upper-cased as they come; only the first
// 34 normalized characters of a line are stored, because anything
// longer is INVALID whatever it holds. Non-ASCII bytes never match
// A-Z or 0-9, so byte-wise checks give the same answers as character
// checks for accented/Greek/Cyrillic letters. The mod-97 remainder is
// reduced in chunks instead of per digit: digits accumulate into a
// small number that is folded in before it can overflow.

import { readdirSync, readFileSync, writeFileSync } from "node:fs";

const inDir = process.env.MAKEFUN_INPUT_DIR || "/input";
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const name = readdirSync(inDir).find((f) => f.endsWith(".in"));
const buf = readFileSync(inDir + "/" + name);

const POW10 = [1, 10, 100, 1000, 10000, 100000, 1000000, 10000000, 100000000];
// Every possible answer line, built once: pushing a cached string per
// line beats concatenating CC + verdict 100,000 times.
const VALID = [];
const INVALID = [];
for (let i = 0; i < 26; i++) {
  for (let j = 0; j < 26; j++) {
    const cc = String.fromCharCode(65 + i, 65 + j);
    VALID.push(cc + " VALID\n");
    INVALID.push(cc + " INVALID\n");
  }
}
const line = new Uint8Array(34);
const answers = [];

let n = 0; // normalized length of the current line (may pass 34)

function flush() {
  const a = line[0];
  const b = line[1];
  if (n < 2 || a < 65 || a > 90 || b < 65 || b > 90) {
    answers.push("XX INVALID\n");
    n = 0;
    return;
  }
  let ok = n >= 15 && n <= 34;
  if (ok) {
    // check digits, then account part must be A-Z0-9
    ok =
      line[2] >= 48 && line[2] <= 57 && line[3] >= 48 && line[3] <= 57;
    for (let i = 4; ok && i < n; i++) {
      const c = line[i];
      ok = (c >= 48 && c <= 57) || (c >= 65 && c <= 90);
    }
  }
  if (ok) {
    // rearranged: account part first, then the first four characters
    let rem = 0;
    let acc = 0;
    let digits = 0;
    for (let k = 0; k < n; k++) {
      const c = line[k < n - 4 ? k + 4 : k - (n - 4)];
      if (c >= 65) {
        // letter = two digits, 10..35
        acc = acc * 100 + (c - 55);
        digits += 2;
      } else {
        acc = acc * 10 + (c - 48);
        digits += 1;
      }
      if (digits >= 7) {
        rem = (rem * POW10[digits] + acc) % 97;
        acc = 0;
        digits = 0;
      }
    }
    if (digits > 0) rem = (rem * POW10[digits] + acc) % 97;
    ok = rem === 1;
  }
  answers.push((ok ? VALID : INVALID)[(a - 65) * 26 + (b - 65)]);
  n = 0;
}

for (let i = 0; i < buf.length; i++) {
  let c = buf[i];
  if (c === 10) {
    flush();
  } else if (c !== 32) {
    if (c >= 97 && c <= 122) c -= 32;
    if (n < 34) line[n] = c;
    n++;
  }
}
// Spec: every line ends with LF, so nothing is pending here. If a
// final line somehow lacks its LF, it still gets its answer.
if (buf.length > 0 && buf[buf.length - 1] !== 10) flush();

writeFileSync(outDir + "/" + name.slice(0, -3) + ".out", answers.join(""));
