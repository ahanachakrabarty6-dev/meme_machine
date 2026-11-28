import { useCallback } from 'react';
import { renderMeme, getTemplate } from '../memes/templates/index.js';
import { slug } from '../lib/slug.js';

export function captionText(meme) {
  if (!meme) return '';
  const tpl = getTemplate(meme.templateId);
  return tpl.slots.map((s) => meme.captions?.[s.key]).filter(Boolean).join(' / ');
}

export function useDownload() {
  const download = useCallback(async (meme, topic) => {
    await document.fonts?.load?.('40px Anton').catch(() => {});
    const canvas = document.createElement('canvas');
    renderMeme(canvas, meme, { scale: 2 });
    const blob = await new Promise((res) => canvas.toBlob(res, 'image/png'));
    if (!blob) throw new Error('Could not create the image');
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `meme-${slug(topic)}-${meme.templateId}.png`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }, []);

  const copyCaption = useCallback(async (meme) => {
    const text = captionText(meme);
    if (navigator.clipboard?.writeText) {
      try {
        await navigator.clipboard.writeText(text);
        return;
      } catch { /* permission denied: fall through to the legacy path */ }
    }
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    const ok = document.execCommand('copy');
    ta.remove();
    if (!ok) throw new Error('Clipboard is blocked');
  }, []);

  return { download, copyCaption };
}
