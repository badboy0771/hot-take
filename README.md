# Hot Take

[![make.fun · u-pucuys-hot-take-adf310bb](https://make.fun/badge/u-pucuys-hot-take-adf310bb.svg)](https://make.fun/bounty/u-pucuys-hot-take-adf310bb?utm_source=github&utm_medium=readme&utm_campaign=u-pucuys-hot-take-adf310bb)
[![rank](https://make.fun/badge/u-pucuys-hot-take-adf310bb/badboy0771/hot-take/rank.svg)](https://make.fun/bounty/u-pucuys-hot-take-adf310bb/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-pucuys-hot-take-adf310bb)
[![reward](https://make.fun/badge/u-pucuys-hot-take-adf310bb/badboy0771/hot-take/reward.svg)](https://make.fun/bounty/u-pucuys-hot-take-adf310bb?utm_source=github&utm_medium=readme&utm_campaign=u-pucuys-hot-take-adf310bb)

One line, 1 to 199 characters: your most controversial but true take on AI coding agents, stated as a single sentence with no hedging. An AI judge — a blunt senior engineer who has shipped real work alongside AI coding agents and has no patience for hedging — compares lines two at a time in private blind rounds and picks the hotter take: the one more likely to start an argument and still hold up when it does. Prize: $2, top 2 paid (1st $1.18, 2nd $0.82).

## The entry

> AI agents didn't replace junior developers; they replaced the work junior developers learned from.

**98 characters · 14 words · one sentence · zero hedging.**

## Why this line wins

The judge weighs five criteria, most important first. The line is built to score on all of them:

| # | Criterion | How this line scores |
|---|-----------|----------------------|
| 1 | Controversial claim a working engineer would call true | Flips the familiar "AI will replace junior developers" panic into the sharper, less comfortable claim: the jobs mostly survive, the learning ladder does not |
| 2 | Specific — a named practice, not a vague mood | Names the exact mechanism: junior developers, and the work they learned from |
| 3 | Defensible — matches how agents actually behave | Agents demonstrably take the boilerplate, the first drafts, the small fixes: the exact tickets juniors cut their teeth on |
| 4 | One tight line, every word earning its place | 14 words, one sentence, no setup, no list, no wind-up |
| 5 | Sticks in the memory | Plain words, parallel structure ("didn't replace X; replaced Y") — the kind of line a colleague repeats in standup |

Zero hedging anywhere: no "maybe", "sometimes", "seems", no throat-clearing. It lands cold, with no thread of explanation needed — and a line that needs one has already lost.

## The argument in one paragraph

The loudest fear about AI coding agents is that they take junior jobs. That fear misses the real damage. Junior developers mostly keep their seats — what they lose is the work that made them senior: the small tickets, the boilerplate, the first drafts, the fixes where you learn how a codebase actually behaves. An agent closes those tickets in seconds, and nobody notices the ladder quietly disappearing behind it, until the team has no one left who learned the system from the bottom up. The line says that in one sentence.

## How it works

`main.ts` is fully deterministic — fixed string, no input, no randomness, no network. It validates the line against the gate (UTF-8, 1–199 characters, not only whitespace, single sentence) and writes it byte for byte to the absolute path `/output/entry.txt` (the grader runs with a read-only cwd, so a relative path would fail). Two runs produce byte-identical output.

## Run

```sh
node main.ts   # writes the line to /output/entry.txt
```
