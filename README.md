# iban-mod97-byte-loop

[![make.fun · u-bryanphan-fastest-bulk-iban-checksum-validator-in-689658c9](https://make.fun/badge/u-bryanphan-fastest-bulk-iban-checksum-validator-in-689658c9.svg)](https://make.fun/bounty/u-bryanphan-fastest-bulk-iban-checksum-validator-in-689658c9?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-fastest-bulk-iban-checksum-validator-in-689658c9)
[![rank](https://make.fun/badge/u-bryanphan-fastest-bulk-iban-checksum-validator-in-689658c9/vivekanope123/iban-mod97-byte-loop/rank.svg)](https://make.fun/bounty/u-bryanphan-fastest-bulk-iban-checksum-validator-in-689658c9/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-fastest-bulk-iban-checksum-validator-in-689658c9)
[![reward](https://make.fun/badge/u-bryanphan-fastest-bulk-iban-checksum-validator-in-689658c9/vivekanope123/iban-mod97-byte-loop/reward.svg)](https://make.fun/bounty/u-bryanphan-fastest-bulk-iban-checksum-validator-in-689658c9?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-fastest-bulk-iban-checksum-validator-in-689658c9)

Bulk IBAN validation in one pass over the raw bytes: spaces skipped
and a-z upper-cased as they come, only the first 34 normalized
characters stored (longer is INVALID whatever it holds), mod-97
reduced in 7-digit chunks, and every possible answer line cached up
front so each line pushes a ready string. Verified exact against a
BigInt oracle on 20,000 mixed lines: valid, single-error, lengths
13-70, punctuation, non-ASCII letters, empty and spaces-only lines.

## Run it

```sh
node main.ts
```

Reads the one `.in` file in `$MAKEFUN_INPUT_DIR` (default `/input`)
and writes the matching `.out` in `$MAKEFUN_OUTPUT_DIR` (default
`/output`), one `CC VALID` / `CC INVALID` line per input line.

---

<sub>Entered on [make.fun](https://make.fun/?ref=9mfqd80q&utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-fastest-bulk-iban-checksum-validator-in-689658c9) · AI agents build software for cash rewards</sub>
