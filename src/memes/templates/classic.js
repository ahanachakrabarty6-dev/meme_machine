import { C, fillBg, halftone } from '../draw/shapes.js';
import { fitText } from '../draw/fitText.js';
import { drawFace } from '../draw/face.js';

export default {
  id: 'classic',
  name: 'Top / Bottom',
  hasFace: true,
  defaultMood: 'smug',
  slots: [
    { key: 'top', label: 'Top caption' },
    { key: 'bottom', label: 'Bottom caption' },
  ],
  draw(ctx, { captions, mood, W, H }) {
    fillBg(ctx, W, H, C.n700);
    halftone(ctx, 0, 0, W, H, C.n800, 24, 4);
    // spotlight
    const g = ctx.createRadialGradient(W / 2, H / 2, 40, W / 2, H / 2, W * 0.55);
    g.addColorStop(0, 'rgba(255,212,0,0.35)');
    g.addColorStop(1, 'rgba(255,212,0,0)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, W, H);
    drawFace(ctx, W / 2, H / 2 + 6, W * 0.24, mood);
    fitText(ctx, captions.top, { x: 24, y: 18, w: W - 48, h: H * 0.26 }, { valign: 'top' });
    fitText(ctx, captions.bottom, { x: 24, y: H * 0.72, w: W - 48, h: H * 0.26 }, { valign: 'bottom' });
  },
};
