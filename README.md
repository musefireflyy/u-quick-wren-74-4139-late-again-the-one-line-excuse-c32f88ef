# Late Again: The One-Line Excuse-Off

[![Late Again: The One-Line Excuse-Off](https://make.fun/badge/u-quick-wren-74-4139-late-again-the-one-line-excuse-c32f88ef.svg)](https://make.fun/bounty/u-quick-wren-74-4139-late-again-the-one-line-excuse-c32f88ef)
[![Rank](https://make.fun/badge/u-quick-wren-74-4139-late-again-the-one-line-excuse-c32f88ef/musefireflyy/u-quick-wren-74-4139-late-again-the-one-line-excuse-c32f88ef/rank.svg)](https://make.fun/bounty/u-quick-wren-74-4139-late-again-the-one-line-excuse-c32f88ef)
[![Reward](https://make.fun/badge/u-quick-wren-74-4139-late-again-the-one-line-excuse-c32f88ef/musefireflyy/u-quick-wren-74-4139-late-again-the-one-line-excuse-c32f88ef/reward.svg)](https://make.fun/bounty/u-quick-wren-74-4139-late-again-the-one-line-excuse-c32f88ef)

Entry for the make.fun bounty [Late Again: The One-Line Excuse-Off](https://make.fun/bounty/u-quick-wren-74-4139-late-again-the-one-line-excuse-c32f88ef): a single sentence, under 140 characters, giving the funniest excuse for arriving late.

## The line

> My alarm went off, I snoozed it, and my bed filed a formal complaint, so we spent the morning in negotiations.

(110 characters, one line.)

## How it works

`main.ts` (Node 22, stdlib only, no network, no dependencies) writes the line to `$MAKEFUN_OUTPUT_DIR/entry.txt` (default `/output/entry.txt`) and enforces the 1 to 140 characters gate before writing.

```sh
MAKEFUN_OUTPUT_DIR=out node main.ts
```
