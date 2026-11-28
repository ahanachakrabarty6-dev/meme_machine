import { C, fillBg } from '../draw/shapes.js';
import { inkText } from '../draw/fitText.js';

const GLOW = [
  { bg: C.n800, brain: '#B9A6A0', ray: null },
  { bg: C.n700, brain: '#F7B8C4', ray: 'rgba(255,228,92,0.35)' },
  { bg: '#2B2A55', brain: '#FFC7E0', ray: 'rgba(255,228,92,0.7)' },
  { bg: '#1B1B4A', brain: '#FFFFFF', ray: 'rgba(255,248,204,1)' },
];

function drawBrain(ctx, cx, cy, r, level) {
  const s = GLOW[level];
  ctx.save();
  if (s.ray) {
    const g = ctx.createRadialGradient(cx, cy, r * 0.3, cx, cy, r * (1.6 + level * 0.5));
    g.addColorStop(0, s.ray);
    g.addColorStop(1, 'rgba(255,228,92,0)');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(cx, cy, r * (1.6 + level * 0.5), 0, Math.PI * 2);
    ctx.fill();
    const rays = 6 + level * 4;
    ctx.strokeStyle = s.ray;
    ctx.lineWidth = 2 + level;
    for (let i = 0; i < rays; i++) {
      const a = (Math.PI * 2 * i) / rays;
      ctx.beginPath();
      ctx.moveTo(cx + Math.cos(a) * r * 1.15, cy + Math.sin(a) * r * 1.05);
      ctx.lineTo(cx + Math.cos(a) * r * (1.5 + level * 0.3), cy + Math.sin(a) * r * (1.4 + level * 0.3));
      ctx.stroke();
    }
  }
  // brain blob: overlapping lobes
  ctx.fillStyle = s.brain;
  ctx.strokeStyle = C.ink;
  ctx.lineWidth = 3;
  const lobes = [[-0.45, -0.15, 0.5], [0, -0.35, 0.52], [0.45, -0.15, 0.5], [-0.25, 0.25, 0.45], [0.28, 0.25, 0.45]];
  ctx.beginPath();
  for (const [dx, dy, rr] of lobes) {
    ctx.moveTo(cx + dx * r + rr * r, cy + dy * r);
    ctx.arc(cx + dx * r, cy + dy * r, rr * r, 0, Math.PI * 2);
  }
  ctx.fill();
  for (const [dx, dy, rr] of lobes) {
    ctx.beginPath();
    ctx.arc(cx + dx * r, cy + dy * r, rr * r, Math.PI * 1.05, Math.PI * 1.95);
    ctx.stroke();
  }
  // squiggle fold
  ctx.beginPath();
  ctx.moveTo(cx, cy - r * 0.6);
  ctx.bezierCurveTo(cx - r * 0.2, cy - r * 0.2, cx + r * 0.2, cy, cx, cy + r * 0.5);
  ctx.stroke();
  ctx.restore();
}

export default {
  id: 'brain',
  name: 'Galaxy Brain',
  hasFace: false,
  defaultMood: 'smug',
  slots: [
    { key: 'l1', label: 'Level 1' },
    { key: 'l2', label: 'Level 2' },
    { key: 'l3', label: 'Level 3' },
    { key: 'l4', label: 'Level 4 (galaxy)' },
  ],
  draw(ctx, { captions, W, H }) {
    fillBg(ctx, W, H, C.white);
    const rowH = H / 4;
    const split = W * 0.55;
    ['l1', 'l2', 'l3', 'l4'].forEach((key, i) => {
      const y = i * rowH;
      ctx.fillStyle = GLOW[i].bg;
      ctx.fillRect(split, y, W - split, rowH);
      ctx.save();
      ctx.beginPath();
      ctx.rect(split, y, W - split, rowH);
      ctx.clip();
      drawBrain(ctx, split + (W - split) / 2, y + rowH / 2 + 6, rowH * 0.3, i);
      ctx.restore();
      inkText(ctx, captions[key], { x: 18, y: y + 12, w: split - 36, h: rowH - 24 }, { max: 40 });
    });
    ctx.strokeStyle = C.ink;
    ctx.lineWidth = 4;
    ctx.beginPath();
    for (let i = 1; i < 4; i++) { ctx.moveTo(0, i * rowH); ctx.lineTo(W, i * rowH); }
    ctx.moveTo(split, 0); ctx.lineTo(split, H);
    ctx.stroke();
  },
};
