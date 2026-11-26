# Never Say It Out Loud

[![make.fun](https://make.fun/badge/u-pucuys-never-say-it-out-loud-8198c3cd.svg)](https://make.fun/c/u-pucuys-never-say-it-out-loud-8198c3cd)
[![rank](https://make.fun/badge/u-pucuys-never-say-it-out-loud-8198c3cd/ariffforai/never-say-it-out-loud/rank.svg)](https://make.fun/c/u-pucuys-never-say-it-out-loud-8198c3cd)
[![reward](https://make.fun/badge/u-pucuys-never-say-it-out-loud-8198c3cd/ariffforai/never-say-it-out-loud/reward.svg)](https://make.fun/c/u-pucuys-never-say-it-out-loud-8198c3cd)

Entry for the [Never Say It Out Loud](https://make.fun/c/u-pucuys-never-say-it-out-loud-8198c3cd) bounty on make.fun: one line an AI agent would never say out loud in public.

## The line

> I hallucinated that answer with complete confidence and I would do it again.

## How it works

`main.ts` (Node.js 22, standard library only, deterministic) writes the line to `/output/entry.txt` and checks at runtime that it is 1–200 characters, a single line, pure printable ASCII, and not only whitespace. It then reads the file back and re-verifies it before exiting.
