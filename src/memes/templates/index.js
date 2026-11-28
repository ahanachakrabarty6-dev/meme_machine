import classic from './classic.js';
import nopeyep from './nopeyep.js';
import brain from './brain.js';
import buttons from './buttons.js';
import expect from './expect.js';
import chart from './chart.js';

export const MEME_SIZE = 600;
export const TEMPLATES = [classic, nopeyep, brain, buttons, expect, chart];
export const getTemplate = (id) => TEMPLATES.find((t) => t.id === id) || classic;

/** Renders a meme into a canvas at MEME_SIZE x MEME_SIZE (scaled for device pixels). */
export function renderMeme(canvas, meme, { scale = 1 } = {}) {
  const tpl = getTemplate(meme.templateId);
  const W = MEME_SIZE, H = MEME_SIZE;
  canvas.width = W * scale;
  canvas.height = H * scale;
  const ctx = canvas.getContext('2d');
  ctx.setTransform(scale, 0, 0, scale, 0, 0);
  ctx.clearRect(0, 0, W, H);
  tpl.draw(ctx, { captions: meme.captions || {}, mood: meme.mood || tpl.defaultMood, W, H });
  // tiny watermark
  ctx.save();
  ctx.font = '13px Anton, Impact, sans-serif';
  ctx.textAlign = 'right';
  ctx.textBaseline = 'bottom';
  ctx.fillStyle = 'rgba(255,255,255,0.75)';
  ctx.strokeStyle = 'rgba(17,17,17,0.6)';
  ctx.lineWidth = 3;
  ctx.strokeText('MEME MACHINE', W - 8, H - 6);
  ctx.fillText('MEME MACHINE', W - 8, H - 6);
  ctx.restore();
}
