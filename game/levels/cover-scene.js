// Shot 1, the one-frame cover: near miss at level 164. Maud wary
// 76% and losing interest, her solid cone clipped by the shelves
// and flaring at the cat ringed in the teal shade, folio and EXIT
// in the same frame, recovery and unseen proof in the insets.
import { FLOOR } from '../world/floor-plan.js';
import { STACK_TURNS } from '../world/stack-turns.js';
import { levelAt } from './level-at.js';
import { stagedGuards } from './staged-guards.js';
import { drawRoomScene } from './room-scene.js';
import { footfallState } from '../systems/footfall-noise.js';
export function coverState() {
  const guards = stagedGuards(null, {
    maud: { remembers: true, state: 'losing interest' },
  });
  const cat = [FLOOR.x + FLOOR.w * 0.485, FLOOR.y + FLOOR.h * 0.71];
  return {
    level: levelAt(164),
    wary: 76,
    turn: STACK_TURNS[3],
    nextName: STACK_TURNS[4].name,
    turnIn: 3.4,
    guards,
    cat,
    catLabel: 'YOU · in shade',
    headline: 'SLIP IN 2.6s — or lose the $1,080 Folio',
    footfall: footfallState({ moving: true, dashing: false, onCarpet: true }),
    onCarpet: true,
    flareGuard: guards[0],
    speech: {
      x: guards[0].px - 30, y: guards[0].py - 112,
      line: "Who's by the atlases?",
    },
    strip: 'NEAR MISS → WARY 76% · Maud hunts the wrong aisle · cools to 18% in 6s',
  };
}
export function drawCoverScene(ctx) {
  drawRoomScene(ctx, coverState());
}
