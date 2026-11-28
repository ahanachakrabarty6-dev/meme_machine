// Canvas can't read CSS variables, so the primitives are mirrored here.
export const C = {
  yellow50: '#FFF8CC', yellow300: '#FFE45C', yellow500: '#FFD400', yellow700: '#C9A600',
  red500: '#FF3B30', red700: '#D72C22', green500: '#2EC27E', green700: '#1F9E5A',
  white: '#FFFFFF', n100: '#F4EFE4', n400: '#A59C8A', n700: '#3A352E', n800: '#211E1A', n900: '#141210',
  ink: '#111111', sky: '#7FD1FF',
};

export function roundRect(ctx, x, y, w, h, r = 12) {
  const rr = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + rr, y);
  ctx.arcTo(x + w, y, x + w, y + h, rr);
  ctx.arcTo(x + w, y + h, x, y + h, rr);
  ctx.arcTo(x, y + h, x, y, rr);
  ctx.arcTo(x, y, x + w, y, rr);
  ctx.closePath();
}

export function panel(ctx, x, y, w, h, { fill = C.white, stroke = C.ink, r = 14, lw = 3 } = {}) {
  roundRect(ctx, x, y, w, h, r);
  if (fill) { ctx.fillStyle = fill; ctx.fill(); }
  if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = lw; ctx.stroke(); }
}

export function fillBg(ctx, W, H, color) {
  ctx.fillStyle = color;
  ctx.fillRect(0, 0, W, H);
}

export function halftone(ctx, x, y, w, h, color, gap = 22, radius = 3) {
  ctx.save();
  ctx.beginPath();
  ctx.rect(x, y, w, h);
  ctx.clip();
  ctx.fillStyle = color;
  for (let j = 0, row = 0; j < h + gap; j += gap, row++) {
    for (let i = row % 2 ? gap / 2 : 0; i < w + gap; i += gap) {
      ctx.beginPath();
      ctx.arc(x + i, y + j, radius, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  ctx.restore();
}

export function badge(ctx, text, x, y, { bg = C.red500, fg = C.white, size = 26 } = {}) {
  ctx.save();
  ctx.font = `${size}px Anton, Impact, sans-serif`;
  const w = ctx.measureText(text).width + size * 0.9;
  const h = size * 1.5;
  panel(ctx, x - w / 2, y - h / 2, w, h, { fill: bg, r: h / 2, lw: 3 });
  ctx.fillStyle = fg;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(text, x, y + size * 0.04);
  ctx.restore();
}

export function star(ctx, cx, cy, r, color = C.white) {
  ctx.beginPath();
  for (let i = 0; i < 8; i++) {
    const a = (Math.PI / 4) * i - Math.PI / 2;
    const rad = i % 2 ? r * 0.35 : r;
    ctx.lineTo(cx + Math.cos(a) * rad, cy + Math.sin(a) * rad);
  }
  ctx.closePath();
  ctx.fillStyle = color;
  ctx.fill();
}
