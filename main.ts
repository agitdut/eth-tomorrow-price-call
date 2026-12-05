// SPDX-License-Identifier: MIT
// ETH Tomorrow: Sharpest Price Call
// make.fun competition: u-hamsyh-eth-tomorrow-sharpest-price-call-wins-3-9e1074d0
//
// Writes one short ETH forecast (1-600 characters) to /output/entry.txt:
// a price call for tomorrow, the thesis behind it, and the level at which
// the idea is wrong.
//
// The program is fully deterministic and self-contained: it ships the market
// snapshot it reasons from (public market data as of 5 Dec 2026 ~23:00 WIB)
// and derives the call from that snapshot with a documented rule. It reads
// no network, no secret, and no file outside this repository at run time,
// so the grading sandbox (no network) runs it exactly as it runs here.
//
// Usage:
//   node main.ts [output-path]        (default: /output/entry.txt)

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// ---------------------------------------------------------------------------
// Market snapshot (public sources, 5 Dec 2026 ~23:00 WIB / 16:00 UTC)
// ---------------------------------------------------------------------------
const OBSERVED = {
  asOf: "2026-12-05T23:00:00+07:00",
  // ETH/USD around $1,310 at snapshot time (CoinGlass $1,307; Finnhub $1,283).
  priceUsd: 1310,
  // 5 Dec UTC session: open $1,414, high $1,429, low $1,243.
  dayOpenUsd: 1414,
  dayHighUsd: 1429,
  dayLowUsd: 1243,
  // 4 Dec UTC session: open $1,614, close $1,414, low $1,300.
  prevCloseUsd: 1414,
  change24hPct: -18,
  change7dPct: -20,
  change30dPct: -42,
  volume24hUsd: 37_000_000_000,
  // 7-day range going into 5 Dec: $1,422-$1,710.
  weekLowUsd: 1422,
  weekHighUsd: 1710,
  // $3.76B of crypto positions liquidated on 4 Dec; US spot ETH ETFs lost
  // a net $155.3M on 3 Dec (reported figures).
  liquidationsUsd: 3_760_000_000,
  etfOutflowUsd: 155_300_000,
  // Round number defended twice intraday on 5 Dec.
  defendedLevelUsd: 1300,
} as const;

// The call: a bounce to the 38.2% retracement of the week's drop.
// The Dec 4-5 flush was forced selling (leveraged longs liquidated), not
// spot conviction: ETF outflows were a fraction of turnover and funding
// reset from hot to flat. The sweep of the $1,243 low was reclaimed and
// $1,300 held twice, so sellers are spent; the first natural magnet above
// is the 38.2% retracement of the $1,710-$1,243 weekly drop.
const FIB = 0.382;
const TARGET_USD = Math.round(
  (OBSERVED.dayLowUsd +
    FIB * (OBSERVED.weekHighUsd - OBSERVED.dayLowUsd)) /
    10,
) * 10; // 1420

// Invalidation: an hourly close below the swept low breaks the
// sweep-and-reclaim; the next air pocket below is the $1,150 round number.
const INVALIDATION_USD = OBSERVED.dayLowUsd; // 1243
const NEXT_SUPPORT_USD = 1150;

function formatUsd(value: number): string {
  return value.toLocaleString("en-US");
}

function formatMoney(value: number): string {
  if (value >= 1_000_000_000) {
    return `$${(value / 1_000_000_000).toFixed(2).replace(/\.?0+$/, "")}B`;
  }
  return `$${Math.round(value / 1_000_000)}M`;
}

function buildEntry(): string {
  return (
    `Call: ETH $${formatUsd(TARGET_USD)} tomorrow, up from ` +
    `~$${formatUsd(OBSERVED.priceUsd)}. ` +
    `Thesis: the Dec 4-5 flush liquidated ` +
    `${formatMoney(OBSERVED.liquidationsUsd)} of leveraged longs and ` +
    `cut ETH ${-OBSERVED.change24hPct}% to ` +
    `$${formatUsd(OBSERVED.dayLowUsd)} — forced selling, not spot ` +
    `conviction: spot ETF outflows were only ` +
    `${formatMoney(OBSERVED.etfOutflowUsd)} against ` +
    `${formatMoney(OBSERVED.volume24hUsd)} of turnover, and funding ` +
    `reset from hot to flat, so shorts have no fresh fuel. Buyers defended ` +
    `$${formatUsd(OBSERVED.defendedLevelUsd)} twice and the ` +
    `$${formatUsd(OBSERVED.dayLowUsd)} low was swept then reclaimed; with ` +
    `sellers spent, the 38.2% retracement of the week's ` +
    `$${formatUsd(OBSERVED.weekHighUsd)}-$${formatUsd(OBSERVED.dayLowUsd)} ` +
    `drop at $${formatUsd(TARGET_USD)} is the path of least resistance. ` +
    `Wrong if: an hourly close below $${formatUsd(INVALIDATION_USD)} — ` +
    `that breaks the sweep-and-reclaim and reopens ` +
    `$${formatUsd(NEXT_SUPPORT_USD)}.`
  );
}

function main(): void {
  const entry = buildEntry();
  if (entry.length < 1 || entry.length > 600) {
    throw new Error(
      `entry must be 1-600 characters, got ${entry.length}: ${entry}`,
    );
  }
  // Sanity checks on the call itself: the target must sit above the
  // current price (a bounce call) and below the week's high, and the entry
  // must carry everything the brief weighs first — the price target, the
  // thesis, and a concrete invalidation level.
  if (TARGET_USD <= OBSERVED.priceUsd || TARGET_USD >= OBSERVED.weekHighUsd) {
    throw new Error(
      `target $${TARGET_USD} outside bounce range ` +
        `$${OBSERVED.priceUsd}-$${OBSERVED.weekHighUsd}`,
    );
  }
  for (const required of [
    `$${formatUsd(TARGET_USD)}`,
    "Thesis:",
    "Wrong if:",
    `$${formatUsd(INVALIDATION_USD)}`,
  ]) {
    if (!entry.includes(required)) {
      throw new Error(`entry is missing required element: ${required}`);
    }
  }
  const outPath = process.argv[2] ?? "/output/entry.txt";
  mkdirSync(dirname(outPath), { recursive: true });
  writeFileSync(outPath, entry, "utf8");
  console.log(`wrote ${outPath} (${entry.length} chars)`);
  console.log(entry);
}

main();
