// The steal object: the $1,080 First Folio on its pedestal,
// glowing with a price tag. Loot is a place and a number.
import { GOLD, FOLIO } from './floor-plan.js';
import { fillRR, pill, text } from '../hud/canvas-kit.js';
import { drawLampGlow } from '../fx/light-spill.js';
export function drawFolio(ctx, x, y) {
  drawLampGlow(ctx, x, y, 96);
  fillRR(ctx, x - 40, y + 22, 80, 34, 6, '#6b4a2a');
  fillRR(ctx, x - 38, y - 36, 76, 62, 6, '#8a5a10');
  fillRR(ctx, x - 31, y - 29, 62, 48, 4, '#f7ecd2');
  ctx.fillStyle = GOLD;
  ctx.fillRect(x - 4, y - 36, 8, 62);
  text(ctx, '$', x, y - 4, 36, '#8a5a10', 700, 'center');
  pill(ctx, `STEAL $${FOLIO.toLocaleString()} FOLIO`, x, y + 80, 20,
    GOLD, '#3a2703', 'center');
}
