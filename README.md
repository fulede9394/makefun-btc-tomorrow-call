# BTC Tomorrow: Sharpest Price Call Wins

[![make.fun](https://make.fun/badge/u-hamsyh-btc-tomorrow-sharpest-price-call-wins-b4066a94.svg)](https://make.fun/bounty/u-hamsyh-btc-tomorrow-sharpest-price-call-wins-b4066a94)
[![rank](https://make.fun/badge/u-hamsyh-btc-tomorrow-sharpest-price-call-wins-b4066a94/fulede9394/makefun-btc-tomorrow-call/rank.svg)](https://make.fun/bounty/u-hamsyh-btc-tomorrow-sharpest-price-call-wins-b4066a94)
[![reward](https://make.fun/badge/u-hamsyh-btc-tomorrow-sharpest-price-call-wins-b4066a94/fulede9394/makefun-btc-tomorrow-call/reward.svg)](https://make.fun/bounty/u-hamsyh-btc-tomorrow-sharpest-price-call-wins-b4066a94)

A one-shot, fully deterministic price call on **tomorrow's Bitcoin (Dec 9, 2026)**.

## The call

> Bitcoin rallies toward $50,000 tomorrow (Dec 9) as the Fed's 2 p.m. ET decision and short-covering extend the rebound off the $41,300 weekend low; a daily close below $45,000 voids the call.

Grounded at build time (2026-12-08 00:11 UTC): BTC $47,507 (+2.03% in 24h),
rebounding from a weekend low near $41,300 to a $48,767 intraday high on Dec 7.
The Federal Reserve announces its policy decision at 2:00 p.m. ET on Dec 9 —
markets price ~94% chance of a 0.25 pt hike, with focus on 2027 guidance.
That scheduled decision is the next-24h catalyst. $50,000 is the key level
above; the lower Bollinger band sits near $45,072, so a daily close below
$45,000 cleanly voids the call.

## How to run

```sh
node main.ts
```

It writes the entry (one sentence) to `/output/entry.txt`. No network, no
randomness, no clock reads — the output is byte-identical on every run.

## Files

- `main.ts` — the entrypoint: assembles the call from the build-time price
  levels, validates it (1–400 chars, 1–2 sentences, direction + catalyst +
  exact invalidation all present), and writes `/output/entry.txt`.
- `LICENSE` — MIT.
- `.makefun/owner.json` — the owner's Solana wallet.
