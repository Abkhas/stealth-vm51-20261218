// The one-frame room composer. One large readable scene shows the
// full stealth loop at once: solid raycast cones clipped by shelf
// cover, the teal shade aisle with the cat ringed inside it, four
// named guards with states, the priced folio, the signed EXIT and
// the near-miss recovery strip. Three small proof insets sit
// beside the scene and one slim priced NEXT MOVE strip below it.
// No rails, no prop clutter, no dashed ghosts, no giant cone.
import { FLOOR, floorPoint } from '../world/floor-plan.js';
import { drawWarmFloor } from '../world/warm-floor.js';
import { drawQuietAisle } from '../world/quiet-aisle.js';
import { shelfBlocks, drawShelf } from '../world/shelf-blocks.js';
import { drawExit } from '../world/exit-door.js';
import { drawFolio } from '../world/folio-pedestal.js';
import { drawCone } from '../systems/raycast-cones.js';
import { drawConeFlare } from '../systems/cone-flare.js';
import { drawLibrarian } from '../actors/guard-sprite.js';
import { drawGuardPill } from '../actors/guard-pill.js';
import { drawSpeech } from '../actors/speech-bubble.js';
import { drawCat } from '../actors/cat-thief.js';
import { drawCatLabel } from '../actors/cat-label.js';
import { drawNoiseRing } from '../fx/noise-ring.js';
import { drawTopBar } from '../hud/top-bar.js';
import { drawProofInsets } from '../hud/proof-insets.js';
import { drawFooter } from '../hud/footer-tools.js';
import { drawNearMissStrip } from '../hud/near-miss-strip.js';
import { drawCountdown } from '../hud/countdown-pill.js';

export function drawRoomScene(ctx, state) {
  ctx.fillStyle = '#0d2420';
  ctx.fillRect(0, 0, 1024, 640);
  drawTopBar(ctx, state.level, state.wary, state.headline);
  drawWarmFloor(ctx);
  drawQuietAisle(ctx, state.turn);
  const blocks = shelfBlocks(state.turn);
  for (const g of state.guards) drawCone(ctx, g, blocks);
  for (const b of blocks) drawShelf(ctx, b);
  drawExit(ctx, FLOOR.x + FLOOR.w - 52, FLOOR.y + 118);
  const folio = floorPoint(0.68, 0.58);
  if (!state.folioTaken) drawFolio(ctx, folio[0], folio[1]);
  for (const g of state.guards) drawLibrarian(ctx, g);
  drawNoiseRing(ctx, state.cat[0], state.cat[1], state.footfall,
    state.onCarpet);
  drawCat(ctx, state.cat[0], state.cat[1]);
  if (state.flareGuard) drawConeFlare(ctx, state.flareGuard, state.cat);
  for (const g of state.guards) drawGuardPill(ctx, g);
  drawCatLabel(ctx, state.cat[0], state.cat[1], state.catLabel);
  if (state.speech) {
    drawSpeech(ctx, state.speech.x, state.speech.y, state.speech.line);
  }
  drawCountdown(ctx, state.turnIn);
  if (state.strip) drawNearMissStrip(ctx, state.strip);
  drawProofInsets(ctx, state.proofs);
  drawFooter(ctx);
  return blocks;
}
