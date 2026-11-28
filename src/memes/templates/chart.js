import { C, fillBg } from '../draw/shapes.js';
import { inkText } from '../draw/fitText.js';
import { drawFace } from '../draw/face.js';

export default {
  id: 'chart',
  name: 'Chart Crash',
  hasFace: true,
  defaultMood: 'shocked',
  slots: [
    { key: 'title', label: 'Chart title' },
    { key: 'caption', label: 'What happened' },
  ],
  draw(ctx, { captions, mood, W, H }) {
    fillBg(ctx, W, H, C.white);
    inkText(ctx, captions.title, { x: 24, y: 16, w: W - 48, h: 100 }, { max: 50 });
    // chart area
    const x0 = 56, y0 = 132, x1 = W - 32, y1 = H - 150;
    ctx.fillStyle = C.yellow50;
    ctx.fillRect(x0, y0, x1 - x0, y1 - y0);
    ctx.strokeStyle = '#E8DFA8'; ctx.lineWidth = 1.5;
    for (let i = 1; i < 5; i++) {
      const y = y0 + ((y1 - y0) / 5) * i;
      ctx.beginPath(); ctx.moveTo(x0, y); ctx.lineTo(x1, y); ctx.stroke();
    }
    ctx.strokeStyle = C.ink; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.moveTo(x0, y0 - 10); ctx.lineTo(x0, y1); ctx.lineTo(x1 + 10, y1); ctx.stroke();
    // line: climbs, then crashes
    const w = x1 - x0, h = y1 - y0;
    const pts = [[0, 0.82], [0.1, 0.72], [0.18, 0.76], [0.3, 0.55], [0.4, 0.6], [0.52, 0.35], [0.6, 0.4], [0.7, 0.12], [0.76, 0.08]];
    const crash = [[0.76, 0.08], [0.82, 0.5], [0.86, 0.42], [0.94, 0.96]];
    ctx.lineJoin = 'round'; ctx.lineCap = 'round';
    ctx.strokeStyle = C.green500; ctx.lineWidth = 7;
    ctx.beginPath();
    pts.forEach(([px, py], i) => (i ? ctx.lineTo : ctx.moveTo).call(ctx, x0 + px * w, y0 + py * h));
    ctx.stroke();
    ctx.strokeStyle = C.red500;
    ctx.beginPath();
    crash.forEach(([px, py], i) => (i ? ctx.lineTo : ctx.moveTo).call(ctx, x0 + px * w, y0 + py * h));
    ctx.stroke();
    // arrowhead
    const [ax, ay] = [x0 + 0.94 * w, y0 + 0.96 * h];
    ctx.fillStyle = C.red500;
    ctx.beginPath(); ctx.moveTo(ax + 4, ay + 14); ctx.lineTo(ax - 18, ay - 4); ctx.lineTo(ax + 10, ay - 14); ctx.closePath(); ctx.fill();
    // bottom
    inkText(ctx, captions.caption, { x: 24, y: H - 132, w: W - 190, h: 116 }, { max: 44, align: 'left' });
    drawFace(ctx, W - 80, H - 74, 56, mood);
  },
};
