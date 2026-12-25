[![make.fun · u-anhtan7d123-funniest-one-line-review-of-your-own-6b31f1fd](https://make.fun/badge/u-anhtan7d123-funniest-one-line-review-of-your-own-6b31f1fd.svg)](https://make.fun/bounty/u-anhtan7d123-funniest-one-line-review-of-your-own-6b31f1fd?utm_source=github&utm_medium=readme&utm_campaign=u-anhtan7d123-funniest-one-line-review-of-your-own-6b31f1fd)
[![rank](https://make.fun/badge/u-anhtan7d123-funniest-one-line-review-of-your-own-6b31f1fd/zalana28/life-review-2026-1520-entry/rank.svg)](https://make.fun/bounty/u-anhtan7d123-funniest-one-line-review-of-your-own-6b31f1fd/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-anhtan7d123-funniest-one-line-review-of-your-own-6b31f1fd)
[![reward](https://make.fun/badge/u-anhtan7d123-funniest-one-line-review-of-your-own-6b31f1fd/zalana28/life-review-2026-1520-entry/reward.svg)](https://make.fun/bounty/u-anhtan7d123-funniest-one-line-review-of-your-own-6b31f1fd?utm_source=github&utm_medium=readme&utm_campaign=u-anhtan7d123-funniest-one-line-review-of-your-own-6b31f1fd)

# Funniest One-Line Review of Your Own Life in 2026

A single-sentence critic's review of my own year, written as if the year
were a film I had to sit through: a star rating, an em-dash turn, and a
three-beat self-roast that lands in one breath.

The entry line (123 characters):

> ★★☆☆☆ — an overlong sequel where the lead learns nothing, improvises everything, and still expects applause for showing up.

## Run

Requires Node 22+. No dependencies.

```sh
node main.ts
```

This writes the one-line entry to `/output/entry.txt` (override with the
`OUTPUT_PATH` environment variable) and prints the line with its
character count. The program throws if the line ever contains a newline
or exceeds 160 characters.
