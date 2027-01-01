# MintScript change log (for the scheduled post tasks)

The scheduled morning and evening post tasks read this file. Newest entry first.

## 2027-01-01: trade cards folder (no change to scheduled sets)
`trade-cards/` now holds the real setup card and result card for each closed MintScript trade, added automatically by an hourly sync job. Read `trade-cards/README.md` before using them. They're for when Sumant asks for a specific trade's cards. The scheduled morning and evening sets don't change and don't use them on their own. When Sumant asks for a trade's cards, the numbers on those cards and in their `trade.json` count as cleared for that post alongside `claude/promo-facts.md` (Sumant, 1 Jan: share the actual setup card with the results when he asks). Dollar figures on the result cards may be shown (Sumant, 1 Jan: "keep it"); they're the MintScript desk's paper account (calculated for some trades, see `usdt_calculated` in trade.json), so captions call them that and never present them as real money made. Everything else in the 29 Dec rules below still applies: Buffer drafts for Sumant's OK, numbers quoted exactly, risk lines.

## 2026-12-29: live trade results cleared (Sumant)
The bug that was cutting winning trades short is fixed, and Sumant has cleared live numbers for posting.

What this allows, from today:
- Posts may use trade results (P&L in R, win rate, number of trades, average R, a specific closed trade), but ONLY results written in the "Trade results" section of `claude/promo-facts.md`, quoted exactly as written there: never rounded up, extended, recomputed or combined into a new number. The tasks never query the bot's database themselves.
- Every result in promo-facts.md carries its date range. A post that uses one states that range (e.g. "since Dec 1") and never implies a longer period.
- Losses are part of the record: if promo-facts.md lists a win rate or a run of trades, the post must not present only the winners from it.
- Posts with a result also carry "Past results don't guarantee future results." (X: may shorten to "Past results aren't a promise."), plus "Crypto trading carries risk." on Instagram and TikTok.
- Still never: income or "easy money" claims, "guaranteed", fake urgency, results from before the fix, or anything that reveals the method (entries, setups, timeframes, indicators, settings).

- APPROVAL: any post with a trade result, testimonial, member quote or other performance claim is saved to Buffer as a draft and waits for Sumant's OK. It is never scheduled or published automatically.

Trades before the fix don't reflect the strategy and are never posted.
