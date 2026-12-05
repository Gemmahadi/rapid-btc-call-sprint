# Rapid BTC Call Sprint — one-line Bitcoin call

Entry for make.fun "Rapid BTC Call Sprint" ($2, closes 5 Dec 2026 20:50 WIB).

The program writes one committed Bitcoin price call to `/output/entry.txt`:

> Bitcoin bleeds to $40,000 before $50,000: forced selling broke the $46,000 floor, and every bounce is meeting sellers, not buyers.

Built 5 Dec 2026, right after Bitcoin crashed below $46,000 (day low $42,000, about $44,400 at build time, down ~15% in a day and ~27% in a week).

Run locally:

```
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```
