# Guide checker

Reads every guide in `routes.js`, both directions, and lists lines that look wrong. It compares them with its own facts (`facts.js`): the 2026 toll list, a map of which places and plazas follow each other on each road, and road numbers. It changes nothing and never goes online.

    node guide-checker/check.js              list what looks wrong
    node guide-checker/check.js --returns    also list return pages still written the other way round
    node --test                              fails if a guide gains a mistake nobody has looked at yet

`WRONG` means the facts disagree with the line. `CHECK` means sources disagree or it may be on purpose. Look up every one before changing a guide: the checker can be wrong too.

## How good is it?

Tested by planting mistakes in a copy, one at a time. A separate script (`score.js`) counted what it caught.

| Test | Caught |
|---|---|
| 59 mistakes used to improve it | 56, then all 59 |
| 59 kept back, first look | 56 (95%) |
| **48 new ones, on the draft guides, first look** | **41 (85%)** |

On those 48 it caught 18 of 19 toll, plaza and distance mistakes and 23 of 29 others (order, directions, road numbers, places, times). The seven it missed were fixed afterwards, so it now catches all 166, but **85% is the fair number for mistakes it hasn't met**.

False alarms: none on the live guides or the drafts now. The first time it read the drafts it raised 36, so expect a few on a brand new guide.

The same Claude wrote the checker and the planted mistakes, so real mistakes may be harder to catch than these. The first score printed for the 59 kept back was 54: the scoring script had missed two that were caught. `rounds.txt` lists every change and its score.

A review on 26 December then found three kinds of mistake that got past it (a wrong ramp fee in a toll label, a fee typed in a sentence, a line that's only wrong on the return trip) and two right lines it blocked. They're fixed and each has a test. None of the 166 planted mistakes covered them, so treat the score as a guide.

## What it can't judge

- Whether potholes, roadworks, fuel stops, crime or traffic peaks are as the guide says.
- Speed limits, border and gate hours (apart from two borders), and closures.
- City commutes, beyond old road names, road numbers, times and the no-toll lines. It has no map of city streets.
- Anything it has no fact for. A new road or town has to be added to `facts.js` first.
- The words typed into the toll pages in `tools/build-guides.js`.
- Small distance slips. It allows about 10% where it has a second source, and more elsewhere.

## Keeping it right

- **1 March:** put SANRAL's new list in `FEES`, and move `FEES_UNTIL` on a year.
- **December's school dates** are in `FIXED` in `facts.js`. From November a test fails until the new year's are in.
- **After fixing a line:** take it out of `known.json`. For a return page, run `node guide-checker/save-returns.js`, which drops the fixed lines from `known-returns.json`.
- **New guide:** add its towns to `P` and its road to `CHAINS`, with a `VIA` stop if the guide doesn't use the shortest road.

## Scoring it again

    git show "ed4de3a:hamba-kahle-roads 2/routes.js" > /tmp/old-routes.js
    node guide-checker/score.js both /tmp/old-routes.js --misses --alarms

`planted.js` needs the guides as they were on 26 December 2026 (commit ed4de3a). `planted2.js` needs the routes.js from PR 10 with every return group switched on. Write new planted mistakes before changing the checker, or the score means nothing.
