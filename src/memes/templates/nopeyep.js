import { C, fillBg, badge } from '../draw/shapes.js';
import { inkText } from '../draw/fitText.js';
import { drawFace } from '../draw/face.js';

export default {
  id: 'nopeyep',
  name: 'Nope / Yep',
  hasFace: true,
  defaultMood: 'happy',
  slots: [
    { key: 'nope', label: 'Nope' },
    { key: 'yep', label: 'Yep' },
  ],
  draw(ctx, { captions, mood, W, H }) {
    fillBg(ctx, W, H, C.white);
    const half = H / 2;
    const left = W * 0.4;
    // left column
    ctx.fillStyle = C.yellow300;
    ctx.fillRect(0, 0, left, half);
    ctx.fillStyle = C.yellow500;
    ctx.fillRect(0, half, left, half);
    drawFace(ctx, left / 2, half / 2 + 6, left * 0.3, 'sad');
    drawFace(ctx, left / 2, half + half / 2 + 6, left * 0.3, mood);
    badge(ctx, 'NOPE', left / 2, half - 34, { bg: C.red500, size: 22 });
    badge(ctx, 'YEP', left / 2, H - 34, { bg: C.green500, size: 22 });
    // grid lines
    ctx.strokeStyle = C.ink;
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(0, half); ctx.lineTo(W, half);
    ctx.moveTo(left, 0); ctx.lineTo(left, H);
    ctx.stroke();
    inkText(ctx, captions.nope, { x: left + 22, y: 22, w: W - left - 44, h: half - 44 }, { max: 54 });
    inkText(ctx, captions.yep, { x: left + 22, y: half + 22, w: W - left - 44, h: half - 44 }, { max: 54 });
  },
};
