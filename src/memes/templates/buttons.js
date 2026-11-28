import { C, fillBg, panel, halftone } from '../draw/shapes.js';
import { inkText, fitText } from '../draw/fitText.js';
import { drawFace } from '../draw/face.js';

function bigButton(ctx, cx, cy, r) {
  // base
  ctx.beginPath();
  ctx.ellipse(cx, cy + r * 0.32, r * 1.15, r * 0.5, 0, 0, Math.PI * 2);
  ctx.fillStyle = C.n400; ctx.fill();
  ctx.strokeStyle = C.ink; ctx.lineWidth = 3; ctx.stroke();
  // side
  ctx.beginPath();
  ctx.ellipse(cx, cy + r * 0.15, r, r * 0.42, 0, 0, Math.PI);
  ctx.lineTo(cx - r, cy);
  ctx.ellipse(cx, cy, r, r * 0.42, 0, Math.PI, 0, true);
  ctx.closePath();
  ctx.fillStyle = C.red700; ctx.fill(); ctx.stroke();
  // top
  ctx.beginPath();
  ctx.ellipse(cx, cy, r, r * 0.42, 0, 0, Math.PI * 2);
  ctx.fillStyle = C.red500; ctx.fill(); ctx.stroke();
  ctx.beginPath();
  ctx.ellipse(cx - r * 0.35, cy - r * 0.1, r * 0.25, r * 0.08, -0.2, 0, Math.PI * 2);
  ctx.fillStyle = 'rgba(255,255,255,0.6)'; ctx.fill();
}

export default {
  id: 'buttons',
  name: 'Two Buttons',
  hasFace: true,
  defaultMood: 'sweat',
  slots: [
    { key: 'left', label: 'Left button' },
    { key: 'right', label: 'Right button' },
    { key: 'person', label: 'Who is sweating' },
  ],
  draw(ctx, { captions, mood, W, H }) {
    const top = H * 0.6;
    fillBg(ctx, W, H, C.n100);
    halftone(ctx, 0, 0, W, top, '#E6DFCF', 20, 3);
    panel(ctx, 30, top - 90, W - 60, 80, { fill: C.n700, r: 18 });
    bigButton(ctx, W * 0.29, top - 70, 58);
    bigButton(ctx, W * 0.71, top - 70, 58);
    // paper labels
    ctx.save();
    ctx.translate(W * 0.27, 96); ctx.rotate(-0.06);
    panel(ctx, -125, -64, 250, 128, { fill: C.white, r: 10 });
    inkText(ctx, captions.left, { x: -112, y: -54, w: 224, h: 108 }, { max: 38 });
    ctx.restore();
    ctx.save();
    ctx.translate(W * 0.73, 100); ctx.rotate(0.05);
    panel(ctx, -125, -64, 250, 128, { fill: C.white, r: 10 });
    inkText(ctx, captions.right, { x: -112, y: -54, w: 224, h: 108 }, { max: 38 });
    ctx.restore();
    // bottom: the sweating one
    ctx.fillStyle = C.n800;
    ctx.fillRect(0, top, W, H - top);
    ctx.strokeStyle = C.ink; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.moveTo(0, top); ctx.lineTo(W, top); ctx.stroke();
    const fr = (H - top) * 0.36;
    drawFace(ctx, W * 0.2, top + (H - top) / 2, fr, mood);
    fitText(ctx, captions.person, { x: W * 0.38, y: top + 20, w: W * 0.58, h: H - top - 40 }, { max: 48 });
  },
};
