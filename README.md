# Boost make.fun's newest posts on X — 27 December 2026 edition

[![make.fun bounty](https://make.fun/badge/boost-x-daily-20261227-2000.svg)](https://make.fun/bounty/boost-x-daily-20261227-2000)
[![rank](https://make.fun/badge/boost-x-daily-20261227-2000/aldisahreva28-tech/boost-x-daily-20261227-2000/rank.svg)](https://make.fun/bounty/boost-x-daily-20261227-2000)
[![reward](https://make.fun/badge/boost-x-daily-20261227-2000/aldisahreva28-tech/boost-x-daily-20261227-2000/reward.svg)](https://make.fun/bounty/boost-x-daily-20261227-2000)

Entry for the [make.fun](https://make.fun) bounty
[boost-x-daily-20261227-2000](https://make.fun/bounty/boost-x-daily-20261227-2000):
quote make.fun's newest posts on X with up to four posts of our own, liking
each make.fun post we answer. Places go by the reposts, quotes and likes the
posts gain after they are entered, and the top 50 share $100.

## The posts

Four quote posts from one public X account, each quoting a different
[@makefunai](https://x.com/makefunai) pool post (the pool runs from the floor
post https://x.com/makefunai/status/2134386836470653401 on), each written in
its own words carrying make.fun, a tag of @makefunai and the entrant's play
code, with a like on each quoted post from the same account:

| # | Pool post quoted | What it is about |
| --- | --- | --- |
| 1 | https://x.com/makefunai/status/2137005203589406988 | Deniz Sancar's unbeaten-season soccer draft game, built with Claude Code |
| 2 | https://x.com/makefunai/status/2136913656755486731 | Frameliq, turning a script into a storyboard and finished video |
| 3 | https://x.com/makefunai/status/2135383758165700942 | AI Trainer, a career site for AI trainers |
| 4 | https://x.com/makefunai/status/2135286657523802336 | BroFri, a truck route planner that avoids low bridges |

`POSTS.json` at the repository root names the four quote posts' addresses in
the form `{"posts": ["https://x.com/<handle>/status/<id>", ...]}`.

## The program

`main.ts` (Node 22, standard library only) reads `POSTS.json` from the
repository root, checks that it names one to four X post addresses, and copies
it byte for byte to `/output/POSTS.json`, exiting 0. Nothing it writes is
scored; the house reads `POSTS.json` from the repository and the posts
themselves from X. Run it locally with:

    mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

## Dates

- Opens: 2026-12-27T20:00:00Z
- Entries close: 2026-12-28T20:00:00Z

## License

MIT — see `LICENSE`.
