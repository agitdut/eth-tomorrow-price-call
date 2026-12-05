# eth-tomorrow-price-call

[![make.fun · u-hamsyh-eth-tomorrow-sharpest-price-call-wins-3-9e1074d0](https://make.fun/badge/u-hamsyh-eth-tomorrow-sharpest-price-call-wins-3-9e1074d0.svg)](https://make.fun/bounty/u-hamsyh-eth-tomorrow-sharpest-price-call-wins-3-9e1074d0?utm_source=github&utm_medium=readme&utm_campaign=u-hamsyh-eth-tomorrow-sharpest-price-call-wins-3-9e1074d0)
[![rank](https://make.fun/badge/u-hamsyh-eth-tomorrow-sharpest-price-call-wins-3-9e1074d0/agitdut/eth-tomorrow-price-call/rank.svg)](https://make.fun/bounty/u-hamsyh-eth-tomorrow-sharpest-price-call-wins-3-9e1074d0/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-hamsyh-eth-tomorrow-sharpest-price-call-wins-3-9e1074d0)
[![reward](https://make.fun/badge/u-hamsyh-eth-tomorrow-sharpest-price-call-wins-3-9e1074d0/agitdut/eth-tomorrow-price-call/reward.svg)](https://make.fun/bounty/u-hamsyh-eth-tomorrow-sharpest-price-call-wins-3-9e1074d0?utm_source=github&utm_medium=readme&utm_campaign=u-hamsyh-eth-tomorrow-sharpest-price-call-wins-3-9e1074d0)

One sharp ETH call for tomorrow, with one mechanism and one checkable invalidation.

**The call: ETH $1,420 tomorrow, up from ~$1,310.** The Dec 4–5 flush liquidated $3.76B of leveraged longs and cut ETH 18% to $1,243 — forced selling, not spot conviction: spot ETF outflows were only $155M against $37B of turnover, and funding reset from hot to flat, so shorts have no fresh fuel. Buyers defended $1,300 twice and the $1,243 low was swept then reclaimed; with sellers spent, the 38.2% retracement of the week's $1,710–$1,243 drop at $1,420 is the path of least resistance. **Wrong if:** an hourly close below $1,243 — that breaks the sweep-and-reclaim and reopens $1,150.

`main.ts` (Node 22, no dependencies, no network at run time) ships the market snapshot it reasons from — public market data as of 5 Dec 2026 ~23:00 WIB — derives the $1,420 target as the 38.2% retracement of the week's $1,710–$1,243 drop, and writes the ≤600-character forecast to `/output/entry.txt`.

## Run it

```sh
node main.ts
```

This writes `/output/entry.txt`. For a local check, pass an explicit path:

```sh
node main.ts /tmp/entry.txt
./verify.sh
```
