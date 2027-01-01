# Trade cards

Real MintScript cards for trades that have **closed**, win, loss or breakeven. A sync job adds new ones every hour (the trade closes, its cards appear here within about 1–2 hours). Open trades and pending setups are never here.

## What's in each folder

`trade-cards/<close date>_<COIN>_<side>_<id>/`, for example `2026-12-31_VVV_short_59842142/`:

- `call.png`: the setup card members got when the trade was called (entry, stop, targets, grade).
- `outcome.png`: the result card when it closed (open and close price, % move, R, USDT).
- `trade.json`: the numbers printed on both cards, plus `result` (win / loss / breakeven) and `exit` in plain words.

`INDEX.md` lists every trade, newest first. To find "the SOL cards", look for SOL in `INDEX.md`; if there are several, take the latest unless Sumant names a date.

## Rules for using them

- Use these cards only when Sumant asks for a trade's cards. The scheduled morning and evening sets don't use them on their own.
- Any post with a card is a result post: save it to Buffer as drafts for Sumant's OK, as the results rule in `claude/change-log.md` says.
- Quote numbers exactly as in `trade.json` and on the cards. Don't round up, recompute or combine them. If you show several trades, include the losses from the same period.
- USDT figure: keep it on `outcome.png` (Sumant, 1 Jan). It's the MintScript desk's paper account at 1% risk per trade, not a member's real money, so a caption that mentions it says so. When `usdt_calculated` is true, the figure is calculated rather than booked; say that too (`usdt_note` has the wording).
- The big % on `outcome.png` includes the card's leverage (shown on the card, e.g. 20×). The plain price move is `price_move_pct`.
- No grade on the card means none was recorded. Don't add one.
- Don't describe how the trade was found (no setups, indicators, timeframes or strategy names), per the brand rules.
- Don't edit or delete files in `trade-cards/`; the sync job owns this folder.
