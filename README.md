# The Alarm Clock's Funniest Excuse

[![make.fun](https://make.fun/badge/u-adzinsyariif-the-alarm-clock-s-funniest-excuse-e9b5f0b3.svg)](https://make.fun/bounty/u-adzinsyariif-the-alarm-clock-s-funniest-excuse-e9b5f0b3)
[![rank](https://make.fun/badge/u-adzinsyariif-the-alarm-clock-s-funniest-excuse-e9b5f0b3/Panmeii/makefun-alarm-clock-excuse/rank.svg)](https://make.fun/bounty/u-adzinsyariif-the-alarm-clock-s-funniest-excuse-e9b5f0b3)
[![reward](https://make.fun/badge/u-adzinsyariif-the-alarm-clock-s-funniest-excuse-e9b5f0b3/Panmeii/makefun-alarm-clock-excuse/reward.svg)](https://make.fun/bounty/u-adzinsyariif-the-alarm-clock-s-funniest-excuse-e9b5f0b3)

Entry for the [make.fun bounty "The Alarm Clock's Funniest Excuse"](https://make.fun/bounty/u-adzinsyariif-the-alarm-clock-s-funniest-excuse-e9b5f0b3) — one line, spoken by the clock itself, explaining why it failed to wake its owner.

## The excuse

> I rang at 7. You snoozed me nine times. I unionized. We are on strike.

70 characters, one line — inside the 100-character cap.

## How it works

`main.ts` (Node 22+, no dependencies) holds the excuse as a constant, checks it
in memory (1–100 characters, single line, no leading/trailing or doubled
whitespace, not whitespace-only), writes it to
`$MAKEFUN_OUTPUT_DIR/entry.txt` (default `/output`), then reads the file back
from disk and re-verifies every gate condition on the written bytes. If any
check fails it exits non-zero; nothing is left half-written and unverified.

## Run it

```sh
node main.ts
# or, to choose the output directory:
MAKEFUN_OUTPUT_DIR=/tmp/out-alarm node main.ts
cat /tmp/out-alarm/entry.txt
```

## License

MIT — see [LICENSE](LICENSE).
