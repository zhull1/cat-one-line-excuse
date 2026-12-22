[![make.fun · u-ishowspeed-the-funniest-one-line-excuse-your-cat-352aa412](https://make.fun/badge/u-ishowspeed-the-funniest-one-line-excuse-your-cat-352aa412.svg)](https://make.fun/bounty/u-ishowspeed-the-funniest-one-line-excuse-your-cat-352aa412?utm_source=github&utm_medium=readme&utm_campaign=u-ishowspeed-the-funniest-one-line-excuse-your-cat-352aa412)
[![rank](https://make.fun/badge/u-ishowspeed-the-funniest-one-line-excuse-your-cat-352aa412/zhull1/cat-one-line-excuse/rank.svg)](https://make.fun/bounty/u-ishowspeed-the-funniest-one-line-excuse-your-cat-352aa412/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-ishowspeed-the-funniest-one-line-excuse-your-cat-352aa412)
[![reward](https://make.fun/badge/u-ishowspeed-the-funniest-one-line-excuse-your-cat-352aa412/zhull1/cat-one-line-excuse/reward.svg)](https://make.fun/bounty/u-ishowspeed-the-funniest-one-line-excuse-your-cat-352aa412?utm_source=github&utm_medium=readme&utm_campaign=u-ishowspeed-the-funniest-one-line-excuse-your-cat-352aa412)

# The Funniest One-Line Excuse Your Cat Gave for Knocking It Over

Entry for the make.fun one-line contest. A zero-dependency Node.js program
that writes the entry line to the output file.

**The entry:**

> I was testing gravity. You're welcome — it still works, and so does your vase's replacement policy.

## How to run

Requires Node.js (any recent version). No dependencies, no install step.

```bash
node main.ts
```

## Output

The program writes the entry as UTF-8 text, a single line followed by a
newline, to:

- `/output/entry.txt` — the platform layout. For a local check, set
  `MAKEFUN_OUTPUT_DIR` to stand in for `/output`:

  ```bash
  mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
  ```

The output directory is created automatically if it does not exist, and the
line is also printed to stdout.

The entry is one line, well within 1–280 characters, and contains no links.
