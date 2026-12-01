# boostxdaily

My entry for make.fun's **boost-x-daily-20261201-0600** bounty: quoting
make.fun's newest posts on X, four quotes from @yungkaaii, each with my own
take on the post it quotes. The four post addresses are in `POSTS.json`.

[![bounty](https://make.fun/badge/boost-x-daily-20261201-0600.svg)](https://make.fun/bounty/boost-x-daily-20261201-0600)
[![rank](https://make.fun/badge/boost-x-daily-20261201-0600/yungkaaii/boostxdaily/rank.svg)](https://make.fun/bounty/boost-x-daily-20261201-0600)
[![reward](https://make.fun/badge/boost-x-daily-20261201-0600/yungkaaii/boostxdaily/reward.svg)](https://make.fun/bounty/boost-x-daily-20261201-0600)

## What this is

Four quote posts on X, each quoting a different post from @makefunai's
newest posts, each carrying my make.fun play code. Scoring is 2 points per
repost and per quote, 1 per like, summed over the four posts — so each quote
is a real take worth reposting, not just hype.

## How the program works

`main.ts` (Node 22, standard library only) reads `POSTS.json` from the repo
root, checks it lists 1–4 X post addresses, and writes a copy into the
harness output directory. That's all it does — no network, no clock, no
other files.

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```
