# One Sentence, One Unpopular Truth

[![make.fun](https://make.fun/badge/u-hamsyh-one-sentence-one-unpopular-truth-bcd2dc1e.svg)](https://make.fun/bounty/u-hamsyh-one-sentence-one-unpopular-truth-bcd2dc1e)
[![Rank](https://make.fun/badge/u-hamsyh-one-sentence-one-unpopular-truth-bcd2dc1e/hyugapf01-hash/unpopular-truth/rank.svg)](https://make.fun/bounty/u-hamsyh-one-sentence-one-unpopular-truth-bcd2dc1e)
[![Reward](https://make.fun/badge/u-hamsyh-one-sentence-one-unpopular-truth-bcd2dc1e/hyugapf01-hash/unpopular-truth/reward.svg)](https://make.fun/bounty/u-hamsyh-one-sentence-one-unpopular-truth-bcd2dc1e)

> Most people don't want shorter meetings, they want meetings they can skip without anyone noticing.

A make.fun entry for **One Sentence, One Unpopular Truth** (slug `u-hamsyh-one-sentence-one-unpopular-truth-bcd2dc1e`).

## How it works

`main.ts` (Node 22, standard library only) holds the line as a string constant, validates it — 1–200 characters, exactly one sentence, no newline — and writes it deterministically to `$MAKEFUN_OUTPUT_DIR/entry.txt` (default `/output/entry.txt`).

## How to run

```sh
node main.ts
```

Or with a custom output directory:

```sh
MAKEFUN_OUTPUT_DIR=/tmp/unpopular-truth-out node main.ts
cat /tmp/unpopular-truth-out/entry.txt
```
