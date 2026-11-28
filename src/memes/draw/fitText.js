const FONT = 'Anton, Impact, sans-serif';

function wrap(ctx, text, maxW) {
  const words = text.split(/\s+/).filter(Boolean);
  const lines = [];
  let line = '';
  for (let word of words) {
    // Break single words that are wider than the box.
    while (ctx.measureText(word).width > maxW && word.length > 1) {
      let cut = word.length - 1;
      while (cut > 1 && ctx.measureText(word.slice(0, cut)).width > maxW) cut--;
      if (line) { lines.push(line); line = ''; }
      lines.push(word.slice(0, cut));
      word = word.slice(cut);
    }
    const test = line ? `${line} ${word}` : word;
    if (ctx.measureText(test).width <= maxW) line = test;
    else { if (line) lines.push(line); line = word; }
  }
  if (line) lines.push(line);
  return lines;
}

/**
 * Draws text auto-fitted into a box (meme/caption: Anton, uppercase, white + black stroke).
 * box: { x, y, w, h }
 */
export function fitText(ctx, text, box, opts = {}) {
  const {
    min = 14, max = 66, align = 'center', valign = 'middle',
    fill = '#FFFFFF', stroke = '#111111', strokeRatio = 0.14,
    uppercase = true, lineHeight = 1.1,
  } = opts;
  const str = (uppercase ? String(text || '').toUpperCase() : String(text || '')).trim();
  if (!str) return;

  let size = max;
  let lines = [];
  for (; size >= min; size -= 2) {
    ctx.font = `${size}px ${FONT}`;
    lines = wrap(ctx, str, box.w);
    if (lines.length * size * lineHeight <= box.h) break;
  }
  if (size < min) {
    size = min;
    ctx.font = `${size}px ${FONT}`;
    lines = wrap(ctx, str, box.w);
  }

  const lh = size * lineHeight;
  const total = lines.length * lh;
  let y = valign === 'top' ? box.y : valign === 'bottom' ? box.y + box.h - total : box.y + (box.h - total) / 2;
  const x = align === 'left' ? box.x : align === 'right' ? box.x + box.w : box.x + box.w / 2;

  ctx.save();
  ctx.textAlign = align;
  ctx.textBaseline = 'top';
  ctx.lineJoin = 'round';
  ctx.miterLimit = 2;
  for (const line of lines) {
    const ly = y + (lh - size) / 2;
    if (stroke) {
      ctx.strokeStyle = stroke;
      ctx.lineWidth = Math.max(2, size * strokeRatio);
      ctx.strokeText(line, x, ly);
    }
    ctx.fillStyle = fill;
    ctx.fillText(line, x, ly);
    y += lh;
  }
  ctx.restore();
}

/** Ink text on a light panel (no stroke). */
export function inkText(ctx, text, box, opts = {}) {
  fitText(ctx, text, box, { fill: '#111111', stroke: null, ...opts });
}
