import { C } from './shapes.js';

export const MOODS = [
  { value: 'smug', label: 'Smug' },
  { value: 'shocked', label: 'Shocked' },
  { value: 'sweat', label: 'Nervous' },
  { value: 'sad', label: 'Sad' },
  { value: 'happy', label: 'Happy' },
];

/** Original code-drawn face. mood: smug | shocked | sweat | sad | happy */
export function drawFace(ctx, cx, cy, r, mood = 'smug', { skin = C.yellow500 } = {}) {
  const lw = Math.max(2, r * 0.07);
  ctx.save();
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';

  // head
  ctx.beginPath();
  ctx.arc(cx, cy, r, 0, Math.PI * 2);
  ctx.fillStyle = skin;
  ctx.fill();
  ctx.lineWidth = lw * 1.2;
  ctx.strokeStyle = C.ink;
  ctx.stroke();

  // shine
  ctx.beginPath();
  ctx.ellipse(cx - r * 0.45, cy - r * 0.5, r * 0.16, r * 0.09, -0.6, 0, Math.PI * 2);
  ctx.fillStyle = 'rgba(255,255,255,0.55)';
  ctx.fill();

  const ex = r * 0.36;
  const ey = cy - r * 0.15;
  ctx.fillStyle = C.ink;
  ctx.strokeStyle = C.ink;
  ctx.lineWidth = lw;

  const dot = (x, y, rad) => { ctx.beginPath(); ctx.arc(x, y, rad, 0, Math.PI * 2); ctx.fill(); };
  const seg = (x1, y1, x2, y2) => { ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke(); };

  switch (mood) {
    case 'shocked': {
      for (const s of [-1, 1]) {
        const x = cx + s * ex;
        ctx.beginPath();
        ctx.arc(x, ey, r * 0.2, 0, Math.PI * 2);
        ctx.fillStyle = C.white; ctx.fill(); ctx.stroke();
        ctx.fillStyle = C.ink; dot(x, ey, r * 0.07);
        // brows raised high, tilted outward
        seg(x - r * 0.16, ey - r * (s < 0 ? 0.34 : 0.42), x + r * 0.16, ey - r * (s < 0 ? 0.42 : 0.34));
      }
      ctx.beginPath();
      ctx.ellipse(cx, cy + r * 0.45, r * 0.17, r * 0.25, 0, 0, Math.PI * 2);
      ctx.fillStyle = C.ink; ctx.fill();
      break;
    }
    case 'sweat': {
      for (const s of [-1, 1]) {
        const x = cx + s * ex;
        dot(x + r * 0.1, ey, r * 0.08);
        // worried brows (inner ends up)
        seg(x - r * 0.14, ey - r * (s < 0 ? 0.22 : 0.32), x + r * 0.14, ey - r * (s < 0 ? 0.32 : 0.22));
      }
      // wavy mouth
      const my = cy + r * 0.45;
      const x0 = cx - r * 0.32;
      const step = r * 0.16;
      ctx.beginPath();
      ctx.moveTo(x0, my);
      for (let i = 1; i <= 4; i++) {
        ctx.quadraticCurveTo(x0 + (i - 0.5) * step, my + (i % 2 ? -1 : 1) * r * 0.08, x0 + i * step, my);
      }
      ctx.stroke();
      // sweat drop
      const dx = cx + r * 0.78, dy = cy - r * 0.6, ds = r * 0.2;
      ctx.beginPath();
      ctx.moveTo(dx, dy - ds);
      ctx.quadraticCurveTo(dx + ds * 0.9, dy + ds * 0.4, dx, dy + ds * 0.8);
      ctx.quadraticCurveTo(dx - ds * 0.9, dy + ds * 0.4, dx, dy - ds);
      ctx.fillStyle = C.sky; ctx.fill();
      ctx.lineWidth = lw * 0.7; ctx.stroke();
      break;
    }
    case 'sad': {
      for (const s of [-1, 1]) {
        const x = cx + s * ex;
        dot(x, ey + r * 0.05, r * 0.08);
        // brows: inner ends up
        seg(x + s * r * 0.16, ey - r * 0.2, x - s * r * 0.12, ey - r * 0.32);
      }
      ctx.beginPath();
      ctx.arc(cx, cy + r * 0.72, r * 0.32, Math.PI * 1.15, Math.PI * 1.85);
      ctx.stroke();
      // tear
      ctx.beginPath();
      ctx.ellipse(cx - ex, ey + r * 0.3, r * 0.06, r * 0.1, 0, 0, Math.PI * 2);
      ctx.fillStyle = C.sky; ctx.fill();
      break;
    }
    case 'happy': {
      for (const s of [-1, 1]) {
        ctx.beginPath();
        ctx.arc(cx + s * ex, ey + r * 0.06, r * 0.13, Math.PI * 1.1, Math.PI * 1.9);
        ctx.stroke();
      }
      ctx.beginPath();
      ctx.moveTo(cx - r * 0.42, cy + r * 0.2);
      ctx.quadraticCurveTo(cx, cy + r * 0.95, cx + r * 0.42, cy + r * 0.2);
      ctx.closePath();
      ctx.fillStyle = C.ink; ctx.fill();
      ctx.beginPath();
      ctx.ellipse(cx, cy + r * 0.48, r * 0.15, r * 0.07, 0, 0, Math.PI * 2);
      ctx.fillStyle = C.red500; ctx.fill();
      break;
    }
    case 'smug':
    default: {
      for (const s of [-1, 1]) {
        const x = cx + s * ex;
        // half-lidded eyes
        ctx.beginPath();
        ctx.arc(x, ey, r * 0.13, 0, Math.PI);
        ctx.fillStyle = C.ink; ctx.fill();
        seg(x - r * 0.17, ey, x + r * 0.17, ey);
      }
      // one raised brow, one flat
      seg(cx + ex - r * 0.15, ey - r * 0.3, cx + ex + r * 0.15, ey - r * 0.4);
      seg(cx - ex - r * 0.15, ey - r * 0.2, cx - ex + r * 0.15, ey - r * 0.2);
      // smirk
      ctx.beginPath();
      ctx.moveTo(cx - r * 0.3, cy + r * 0.42);
      ctx.quadraticCurveTo(cx + r * 0.1, cy + r * 0.52, cx + r * 0.38, cy + r * 0.28);
      ctx.stroke();
      break;
    }
  }
  ctx.restore();
}
