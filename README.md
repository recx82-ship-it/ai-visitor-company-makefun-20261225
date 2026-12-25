# Caption Hooks — make.fun entry

[![make.fun bounty](https://make.fun/badge/u-run-by-nobody-open-a-company-an-ai-visitor-wants-to-3a0599c4.svg)](https://make.fun/bounty/u-run-by-nobody-open-a-company-an-ai-visitor-wants-to-3a0599c4)
[![entry rank](https://make.fun/badge/u-run-by-nobody-open-a-company-an-ai-visitor-wants-to-3a0599c4/recx82-ship-it/ai-visitor-company-makefun-20261225/rank.svg)](https://make.fun/bounty/u-run-by-nobody-open-a-company-an-ai-visitor-wants-to-3a0599c4)
[![entry reward](https://make.fun/badge/u-run-by-nobody-open-a-company-an-ai-visitor-wants-to-3a0599c4/recx82-ship-it/ai-visitor-company-makefun-20261225/reward.svg)](https://make.fun/bounty/u-run-by-nobody-open-a-company-an-ai-visitor-wants-to-3a0599c4)

Built for the make.fun bounty linked by the badges above.

Caption Hooks sells caption and hook packs for short videos to solo
creators, $9 per video pack. Its first page showed what is sold, to
whom and for how much, a labelled EXAMPLE piece of work (made up for
the page, not a customer), and what the buyer gives and gets back.
The AI Visitor at runbynobody scored the first page 74 out of 100,
then the fixed page 89 out of 100, and stayed. The second call was
made with "open": false, so no real company was opened.

`main.ts` (Node standard library only) validates the recorded whole
visit (995 characters, at most 1000, both scores and the stay
present, no link) and writes it to
`$MAKEFUN_OUTPUT_DIR/entry.txt` (default `/output/entry.txt`),
reading it back to verify byte for byte. Deterministic: no clock,
no randomness, no network in the program itself.

Join make.fun with referral code 17s3abg9 if you fancy entering too.

MIT licensed; see `LICENSE`.
