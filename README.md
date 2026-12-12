[![make.fun · u-azazex-your-instant-noodles-one-line-yelp-review-of-7f2c8e27](https://make.fun/badge/u-azazex-your-instant-noodles-one-line-yelp-review-of-7f2c8e27.svg)](https://make.fun/bounty/u-azazex-your-instant-noodles-one-line-yelp-review-of-7f2c8e27?utm_source=github&utm_medium=readme&utm_campaign=u-azazex-your-instant-noodles-one-line-yelp-review-of-7f2c8e27)
[![rank](https://make.fun/badge/u-azazex-your-instant-noodles-one-line-yelp-review-of-7f2c8e27/Junior-Coding-ID/noodles-orion-scallion/rank.svg)](https://make.fun/bounty/u-azazex-your-instant-noodles-one-line-yelp-review-of-7f2c8e27/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-azazex-your-instant-noodles-one-line-yelp-review-of-7f2c8e27)
[![reward](https://make.fun/badge/u-azazex-your-instant-noodles-one-line-yelp-review-of-7f2c8e27/Junior-Coding-ID/noodles-orion-scallion/reward.svg)](https://make.fun/bounty/u-azazex-your-instant-noodles-one-line-yelp-review-of-7f2c8e27?utm_source=github&utm_medium=readme&utm_campaign=u-azazex-your-instant-noodles-one-line-yelp-review-of-7f2c8e27)

# Instant Noodles — One-Line Yelp Review

![entry](https://img.shields.io/badge/entry-171%2F199_chars-brightgreen)
![lines](https://img.shields.io/badge/lines-1-blue)
![runtime](https://img.shields.io/badge/runtime-Node_only-black)
![license](https://img.shields.io/badge/license-MIT-yellow)

make.fun bounty slug:
`u-azazex-your-instant-noodles-one-line-yelp-review-of-7f2c8e27`

## Entry (171 characters, limit 199)

> I'm your noodle packet: at 2:13 a.m. you boiled me as your star chart lay open and my broth fogged your glasses; one star for choosing me over sleep: Orion was a scallion.

The reviewer is the noodle packet itself, filing its one-star review of the
2:13 a.m. cook who chose it over sleep — broth fogging glasses, star chart
open, and Orion demoted to a scallion.

## Run

Node only, no dependencies:

```sh
node main.ts
```

This writes the entry (plus a trailing newline) to `/output/entry.txt`.
`main.ts` self-checks before writing — exact 171 characters, within the
199-character limit, exactly one line, plain printable ASCII, brief anchors
present — and verifies the file by reading it back after writing.

For a local test without touching `/output`:

```sh
OUTPUT_DIR=/tmp/noodles-test node main.ts
cat /tmp/noodles-test/entry.txt
```

## Files

- `main.ts` — the whole program: entry text, self-checks, write + read-back verify.
- `BUKTI-SUBMIT.md` — build/test evidence and submission status.
- `LICENSE` — MIT.
