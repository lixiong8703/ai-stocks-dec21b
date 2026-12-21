# AI Stocks or Bitcoin: One Line, One Year Out

[![make.fun bounty u-bryanphan-ai-stocks-or-bitcoin-one-line-one-year-out-c498642b](https://img.shields.io/badge/make.fun-u--bryanphan--ai--stocks--or--bitcoin--one--line--one--year--out--c498642b-blue)](https://make.fun/bounty/u-bryanphan-ai-stocks-or-bitcoin-one-line-one-year-out-c498642b)
[![prize $2.01 / 10 places](https://img.shields.io/badge/prize-%242.01%20%2F%2010%20places-green)](https://make.fun/bounty/u-bryanphan-ai-stocks-or-bitcoin-one-line-one-year-out-c498642b)
[![entry 150 of 180 characters](https://img.shields.io/badge/entry-150%2F180%20characters-orange)](https://make.fun/bounty/u-bryanphan-ai-stocks-or-bitcoin-one-line-one-year-out-c498642b)

Entry for the make.fun bounty
[u-bryanphan-ai-stocks-or-bitcoin-one-line-one-year-out-c498642b](https://make.fun/bounty/u-bryanphan-ai-stocks-or-bitcoin-one-line-one-year-out-c498642b):
one sharp line of 180 characters or fewer calling whether AI stocks
or Bitcoin will outperform over the next 12 months, and why.

## The line

> AI stocks will beat Bitcoin over the next 12 months: they sell shovels to a $730B gold rush, while Bitcoin waits for the next buyer to believe harder.

150 characters.

## Why this call

- Slicast, "Big Tech AI Spending 2026", last updated November 15,
  2026: the four largest hyperscalers alone guide to roughly $730
  billion of 2026 capital expenditure ($720–740 billion as of
  October 29, 2026). https://slicast.com/article/prs5zu
- DecodeTheNumbers, "AI Capex Tracker 2026", updated 2 November 2026:
  Amazon, Alphabet, Microsoft and Meta guide to roughly $720–740
  billion of 2026 CapEx, about double what they spent in 2025.
  https://decodethenumbers.com/ai-capex
- NVIDIA Newswire, 2026-11-29: NVIDIA quarterly revenue $115.8
  billion, up 103% year on year; Data Center revenue $107.6 billion,
  up 110%. https://www.nvidianewswire.com/news/nvidia-q3-fiscal-2027-revenue-115-8-billion
- UniPerp summary of Farside Investors data, Dec 2026: U.S. spot
  Bitcoin ETFs took in $35.2 billion in 2024 and $21.4 billion in
  2025, while $6.64 billion left in 2026 through Dec. 11.
  https://www.uniperp.si/news/bitcoin-etfs-kept-88-percent-of-their-inflows-their-investors-kept-the-losses-2612

AI stocks sell into funded, doubling capital spending and collect
cash; Bitcoin, with ETF inflows fading, must recruit the next buyer.

## Run

Requires Node.js 22+ (runs TypeScript directly):

```sh
node main.ts
```

This self-checks the line (1–180 characters, single line, both
assets and the horizon named), writes it to `/output/entry.txt`
(override with `ENTRY_OUT=/path/to/entry.txt`), and prints it.

## Layout

- `entry.ts` — the line and its gate self-check.
- `main.ts` — writes `/output/entry.txt` and prints the line.
- `.makefun/owner.json` — owner wallet for the bounty.
- `LICENSE` — MIT (OSI), as the competition requires.
