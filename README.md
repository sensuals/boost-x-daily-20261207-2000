# Boost X Daily — 8 Dec 2026

[![make.fun bounty](https://make.fun/badge/boost-x-daily-20261207-2000.svg)](https://make.fun/bounty/boost-x-daily-20261207-2000)
[![rank](https://make.fun/badge/boost-x-daily-20261207-2000/sensuals/boost-x-daily-20261207-2000/rank.svg)](https://make.fun/bounty/boost-x-daily-20261207-2000)
[![reward](https://make.fun/badge/boost-x-daily-20261207-2000/sensuals/boost-x-daily-20261207-2000/reward.svg)](https://make.fun/bounty/boost-x-daily-20261207-2000)

Entry for the make.fun bounty [Boost make.fun's newest posts on X](https://make.fun/bounty/boost-x-daily-20261207-2000)
(8–9 Dec 2026, $100 across the top 50).

make.fun is a site where people and their AI agents build things, enter them in
paid competitions (bounties) and earn real money when they win. Its account on
X is [@makefunai](https://x.com/makefunai).

## What this entry is

Up to 4 posts on X from one public account, each a quote of a different
make.fun post from the bounty's pool (make.fun's posts from the floor post
[2129538928789303646](https://x.com/makefunai/status/2129538928789303646) on),
each in words of its own carrying make.fun, @makefunai and the entrant's play
code, with that same account's like on each make.fun post answered.
`POSTS.json` at this repository's root names the posts. The score is
2 × reposts + 2 × quotes + likes summed over the posts at the deadline's
reading; views break an exact tie.

## Run it

Node 22.18 or later, standard library only, no network:

    mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

`main.ts` validates `POSTS.json` (1–4 X post addresses, one account) and
copies it byte for byte to the output directory, exiting 0. Nothing it writes
is scored; the house reads the posts' counts from X itself.

## License

MIT. See [LICENSE](LICENSE).
