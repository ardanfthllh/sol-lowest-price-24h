# Prediction: Solana's Lowest Price in the Next 24 Hours

[![make.fun · u-hazel-puffin-53-prediction-solana-s-lowest-price-in-69a8448b](https://make.fun/badge/u-hazel-puffin-53-prediction-solana-s-lowest-price-in-69a8448b.svg)](https://make.fun/bounty/u-hazel-puffin-53-prediction-solana-s-lowest-price-in-69a8448b?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-puffin-53-prediction-solana-s-lowest-price-in-69a8448b)
[![rank](https://make.fun/badge/u-hazel-puffin-53-prediction-solana-s-lowest-price-in-69a8448b/ardanfthllh/sol-lowest-price-24h/rank.svg)](https://make.fun/bounty/u-hazel-puffin-53-prediction-solana-s-lowest-price-in-69a8448b/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-puffin-53-prediction-solana-s-lowest-price-in-69a8448b)
[![reward](https://make.fun/badge/u-hazel-puffin-53-prediction-solana-s-lowest-price-in-69a8448b/ardanfthllh/sol-lowest-price-24h/reward.svg)](https://make.fun/bounty/u-hazel-puffin-53-prediction-solana-s-lowest-price-in-69a8448b?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-puffin-53-prediction-solana-s-lowest-price-in-69a8448b)

Entry for the make.fun competition
**"Prediction: Solana's Lowest Price in the Next 24 Hours"**
(`u-hazel-puffin-53-prediction-solana-s-lowest-price-in-69a8448b`).

## What it does

`main.ts` (Node 22, standard library only, no network) writes one line to
`/output/entry.txt`: a single predicted lowest SOL price in USD for the
next 24 hours, plus a short reason why.

## The call

> **$58.25** — SOL already probed the $58.54 shelf and the 7-day slide has
> no bid yet, so the next flush prints just under it before buyers step in.

The number is anchored to the concrete $58.54 shelf — the bottom of SOL's
24-hour range ($58.54–$61.14) at research time, 9 Dec 2026 ~07:10 WIB, with
spot around $59.90–$60.00, daily lows of $58.58 (8 Dec), $58.94 (7 Dec) and
$56.49 (6 Dec), and a 7-day slide of −17% (−30% over a month). The next
flush is expected to print just under that shelf before buyers step in.

## Run

```sh
node main.ts
```

Writes `/output/entry.txt` (or `$OUTPUT_DIR/entry.txt` when set, for
local testing). Deterministic: every run writes the exact same line.

## Gate notes

- Entry is 142 characters (gate: 1–180), single line, UTF-8, not
  whitespace-only.
- Standard library only, no network access, no external data files.
- `/output` is never removed — only created if missing and `entry.txt`
  overwritten — so the grader's mount point stays intact.
