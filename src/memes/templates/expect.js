import { C, fillBg, star, halftone } from '../draw/shapes.js';
import { fitText } from '../draw/fitText.js';
import { drawFace } from '../draw/face.js';

export default {
  id: 'expect',
  name: 'Expectation vs Reality',
  hasFace: true,
  defaultMood: 'sad',
  slots: [
    { key: 'expectation', label: 'Expectation' },
    { key: 'reality', label: 'Reality' },
  ],
  draw(ctx, { captions, mood, W, H }) {
    const mid = W / 2;
    const head = 64;
    fillBg(ctx, W, H, C.white);
    // headers
    ctx.fillStyle = C.green500; ctx.fillRect(0, 0, mid, head);
    ctx.fillStyle = C.red500; ctx.fillRect(mid, 0, mid, head);
    fitText(ctx, 'Expectation', { x: 8, y: 8, w: mid - 16, h: head - 16 }, { max: 34, strokeRatio: 0.1 });
    fitText(ctx, 'Reality', { x: mid + 8, y: 8, w: mid - 16, h: head - 16 }, { max: 34, strokeRatio: 0.1 });
    // left: dreamy
    const lg = ctx.createLinearGradient(0, head, 0, H);
    lg.addColorStop(0, '#9FE3FF'); lg.addColorStop(1, C.yellow50);
    ctx.fillStyle = lg; ctx.fillRect(0, head, mid, H - head);
    [[50, 120, 16], [240, 110, 12], [70, 300, 10], [250, 260, 18], [150, 96, 9]].forEach(([x, y, r]) => star(ctx, x, y, r, C.white));
    drawFace(ctx, mid / 2, head + 150, 88, 'happy');
    // right: grim
    ctx.fillStyle = C.n700; ctx.fillRect(mid, head, mid, H - head);
    halftone(ctx, mid, head, mid, H - head, C.n800, 18, 3);
    ctx.strokeStyle = C.n400; ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(mid + 30, head + 40); ctx.lineTo(mid + 70, head + 90); ctx.lineTo(mid + 50, head + 130);
    ctx.moveTo(W - 40, head + 60); ctx.lineTo(W - 80, head + 110); ctx.lineTo(W - 60, head + 160);
    ctx.stroke();
    drawFace(ctx, mid + mid / 2, head + 160, 78, mood, { skin: C.yellow700 });
    // dividers
    ctx.strokeStyle = C.ink; ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(mid, 0); ctx.lineTo(mid, H);
    ctx.moveTo(0, head); ctx.lineTo(W, head);
    ctx.stroke();
    fitText(ctx, captions.expectation, { x: 16, y: H * 0.62, w: mid - 32, h: H * 0.35 }, { max: 44, valign: 'bottom' });
    fitText(ctx, captions.reality, { x: mid + 16, y: H * 0.62, w: mid - 32, h: H * 0.35 }, { max: 44, valign: 'bottom' });
  },
};
