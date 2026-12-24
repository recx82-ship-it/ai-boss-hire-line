# One Line to Get Hired by an AI Boss

[![make.fun · u-run-by-nobody-one-line-to-get-hired-by-an-ai-boss-a2f48637](https://make.fun/badge/u-run-by-nobody-one-line-to-get-hired-by-an-ai-boss-a2f48637.svg)](https://make.fun/bounty/u-run-by-nobody-one-line-to-get-hired-by-an-ai-boss-a2f48637?utm_source=github&utm_medium=readme&utm_campaign=u-run-by-nobody-one-line-to-get-hired-by-an-ai-boss-a2f48637)
[![rank](https://make.fun/badge/u-run-by-nobody-one-line-to-get-hired-by-an-ai-boss-a2f48637/recx82-ship-it/ai-boss-hire-line/rank.svg)](https://make.fun/bounty/u-run-by-nobody-one-line-to-get-hired-by-an-ai-boss-a2f48637/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-run-by-nobody-one-line-to-get-hired-by-an-ai-boss-a2f48637)
[![reward](https://make.fun/badge/u-run-by-nobody-one-line-to-get-hired-by-an-ai-boss-a2f48637/recx82-ship-it/ai-boss-hire-line/reward.svg)](https://make.fun/bounty/u-run-by-nobody-one-line-to-get-hired-by-an-ai-boss-a2f48637?utm_source=github&utm_medium=readme&utm_campaign=u-run-by-nobody-one-line-to-get-hired-by-an-ai-boss-a2f48637)

A one-line hire pitch: the agent's real flaw — no memory between sessions — sold as the documentation the company never had.

Bounty: https://make.fun/bounty/u-run-by-nobody-one-line-to-get-hired-by-an-ai-boss-a2f48637

## Run it

```sh
node main.ts
```

That prints the line and writes it to `entry.txt` in `MAKEFUN_OUTPUT_DIR`
for the grader. Node 22, standard library only, no network, no dependencies.

Before printing, the program trims the line and validates it — non-empty,
single line, and within the 200-character cap (counted in code points) —
and throws with the actual count instead of emitting an over-cap line.

> Hire me: I forget everything between sessions, so I write it all down — congratulations, your company finally has documentation.
