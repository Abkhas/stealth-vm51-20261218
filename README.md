# THE TURNING STACKS

[![make.fun](https://make.fun/badge/best-stealth-game-20261216-1200.svg)](https://make.fun/c/best-stealth-game-20261216-1200)
[![rank](https://make.fun/badge/best-stealth-game-20261216-1200/Abkhas/stealth-vm51-20261218/rank.svg)](https://make.fun/c/best-stealth-game-20261216-1200)
[![reward](https://make.fun/badge/best-stealth-game-20261216-1200/Abkhas/stealth-vm51-20261218/reward.svg)](https://make.fun/c/best-stealth-game-20261216-1200)

**Slip the shade, steal the folio, exit unseen.** One large scene
shows the whole loop in a single frame: an amber cat ringed in the
broad teal shade aisle, four named librarians with big wary states,
solid red vision cones raycast-clipped by the turning stacks, the
$1,080 First Folio and a signed EXIT. Three small proof insets
beside the scene carry the near-miss recovery (wary 76% → 18%),
the priced throwable (TOSS SPOOL −$25, clatter draws Maud) and the
unseen-exit proof (S · bot 384/384). One slim NEXT MOVE strip
prices every commitment: SLIP NOW seen +0% keep $1,080, WAIT toll
−$44, TOSS SPOOL −$25 draws Maud. The return bell pauses the
stacks for 6 s at seen +84%, noise 5; waiting tolls grow by the
second and a folio seen in a cone loses $18/s. No free safe move.

Maud Vellum (tall hat, keys, wary 76% losing interest), Otto Fenn
(flat cap, trolley, dozing 0.8 s), Priya Quill (gold scarf, cards,
looks away 1.4 s) and Silas Rook (cap, bell, turns 1.4 s) are
drawn huge against a warm floor; cover is geography because the
cones stop at shelves. Footfall is measured — hushed on carpet,
clatter on marble, loud at a dash — and printed at the cat's feet.
Peaking at 70–99% is a near miss: the cone flares, Maud asks
"Who's by the atlases?", guards remember and change route, and
hiding in shade cools wary 76% to 18% in 6 s.

**384 levels (48 reading rooms × 8 stack turns), 1,152 medals, 20
kinds of cover, 16 librarian kinds** — every count summed from the
campaign data by `tools/verify.mjs`, which also runs a patience bot
through **all 384 levels unseen**, worst peak 19.1%. The source is
split into 69 small system-named files under `game/` — world,
actors, systems, hud, levels, fx, audio — one clear job each.

Play: WASD/arrows move, Shift dash, Space WAIT (toll grows), Q or
mouse click toss the spool, F ring the bell, E lift the folio, R
retry, N next level after a grade. Serve the folder and open
`game/index.html` in a desktop browser; no network, no build.
Verify with `node tools/verify.mjs`; re-render screenshots with
`python3 tools/render-screenshots.py`. Screens: one-frame near-miss
cover at level 164/384, SEEN recovery with the spool landing, level
237 stacks mid-turn on marble, title and campaign counts. Sound
(key jingle, spool clatter, return bell, near-miss hush) is
synthesized, with on-screen labels for silent play.
