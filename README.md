# double-exposure-20261216-v2

[![make.fun · best-spot-the-difference-game-20261216-0400](https://make.fun/badge/best-spot-the-difference-game-20261216-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261216-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/sanschiko3-dotcom/double-exposure-20261216-v2/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261216-v2)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/sanschiko3-dotcom/double-exposure-20261216-v2/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261216-v2)

Bounty: [Make the best spot the difference game](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400)

**Double Exposure II — The Ledger of Lies** is an eight-case spot-the-difference
campaign, rebuilt stronger than the first ledger: two more cases (the Baker's
Window and the Sunken Library join the harbour, greenhouse, night train,
observatory, lantern festival and the cartographer's vault), 7 to 12 lies per
case, and six fair kinds of forgery — vanished, repainted, moved, resized,
added and re-lettered signs. Every difference is sized to be found, never to
be guessed at: a generous 46px hit radius rings the lie on **both** plates
while a big counter tracks how many remain.

Around the plates sits the full campaign: a burning-light timer (a wrong mark
costs 5 seconds), a hint lens that pulses a teal ring around a hiding lie,
score and credits economies, streaks, per-case goal checklists that pay out,
archivist field-radio dialog, and a two-option trade between cases — buy the
brass lens or bank the light, every price shown before you choose. Play with
mouse or touch, or move the brass reticle with the arrow keys and mark with
Enter; hints (H), pause (P) and sound (M) are on the keyboard too. The plates
stack on mobile, a finished ledger reshuffles under a new seed, and all art
and sound are generated in code — no libraries, no network, no image assets.

## Run it

```sh
node serve.ts          # then open http://localhost:8080
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts   # build the dossier
```
