// Shot 3, another distinct moment: level 237, stacks mid-turn,
// cat caught on marble where footfall clatters and Silas hears.
// Different room, aisle, wary numbers and danger than the cover.
import { FLOOR } from '../world/floor-plan.js';
import { STACK_TURNS } from '../world/stack-turns.js';
import { levelAt } from './level-at.js';
import { stagedGuards } from './staged-guards.js';
import { drawRoomScene } from './room-scene.js';
import { footfallState } from '../systems/footfall-noise.js';
export function drawSecondLevelScene(ctx) {
  const guards = stagedGuards([1.2, 0.3, -2.4, 2.9], {
    maud: { wary: 22, state: 'patrols', timer: 4.1 },
    otto: { wary: 58, state: 'wakes', timer: 0.8 },
    priya: { wary: 9, state: 'shelves', timer: 3.3 },
    silas: { wary: 64, state: 'remembers', timer: 1.9, remembers: true },
  });
  drawRoomScene(ctx, {
    level: levelAt(237),
    wary: 64,
    turn: STACK_TURNS[6],
    nextName: STACK_TURNS[7].name,
    turnIn: 1.8,
    guards,
    cat: [FLOOR.x + FLOOR.w * 0.45, FLOOR.y + FLOOR.h * 0.66],
    catLabel: 'YOU · heard!',
    headline: 'STACKS TURN — cross in 1.8s or pay $44',
    footfall: footfallState({ moving: true, dashing: false, onCarpet: false }),
    onCarpet: false,
    flareGuard: guards[3],
    speech: {
      x: guards[3].px - 226, y: guards[3].py - 152,
      line: 'Paws on marble!',
    },
    strip: 'LEVEL 237 · Silas remembers · route changed · WARY 64%',
    proofs: [
      { kind: 'hide', top: 'MARBLE FEET', big: 'HEARD 18', sub: 'carpet hushes', bg: '#7a1f2b' },
      { kind: 'toss', top: 'WAIT TOLL', big: '-$44', sub: 'or cross now', bg: '#8a5a10' },
      { kind: 'exit', top: '384 LEVELS', big: '1,152', sub: 'medals · 20 cover', bg: '#0f5132' },
    ],
  });
}
