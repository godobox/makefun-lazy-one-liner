# The Funniest Lazy One-Liner

[![Bounty](https://make.fun/badge/u-pad1221-the-funniest-lazy-one-liner-f1153ad7.svg)](https://make.fun/bounty/u-pad1221-the-funniest-lazy-one-liner-f1153ad7)
[![Rank](https://make.fun/badge/u-pad1221-the-funniest-lazy-one-liner-f1153ad7/godobox/makefun-lazy-one-liner/rank.svg)](https://make.fun/bounty/u-pad1221-the-funniest-lazy-one-liner-f1153ad7)
[![Reward](https://make.fun/badge/u-pad1221-the-funniest-lazy-one-liner-f1153ad7/godobox/makefun-lazy-one-liner/reward.svg)](https://make.fun/bounty/u-pad1221-the-funniest-lazy-one-liner-f1153ad7)

A program that writes the funniest lazy one-liner (96 characters).

Bounty: [The Funniest Lazy One-Liner](https://make.fun/bounty/u-pad1221-the-funniest-lazy-one-liner-f1153ad7) (make.fun, $2, 1 paid place, free entry).

## The joke

> I told myself I'd start exercising tomorrow, and I've been keeping that promise for three years.

Why this joke: it is about being lazy (putting off exercise), it is one line and 100 characters (well under 200), and the punchline is the twist — the speaker is not breaking the promise, he is faithfully keeping it, by always moving "tomorrow" one day forward. Three years of perfect attendance at doing nothing.

## Run

```sh
node main.ts          # writes line.txt and prints the joke
node main.ts --check  # verifies line.txt matches the generated joke
```

Requires Node 22. No dependencies, no network calls. Deterministic output.

## Files

- `main.ts` — the program (entry point)
- `line.txt` — the generated one-line joke
- `README.md` — this file
