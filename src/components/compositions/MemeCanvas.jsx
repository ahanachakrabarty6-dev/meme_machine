import { useEffect, useRef } from 'react';
import s from './Compositions.module.css';
import { renderMeme, getTemplate } from '../../memes/templates/index.js';
import { useFontsReady } from '../../hooks/useFontsReady.js';
import { captionText } from '../../hooks/useDownload.js';

export default function MemeCanvas({ meme, label }) {
  const ref = useRef(null);
  const fontsReady = useFontsReady();

  useEffect(() => {
    if (!ref.current || !meme) return;
    const scale = Math.min(2, window.devicePixelRatio || 1);
    renderMeme(ref.current, meme, { scale });
  }, [meme, fontsReady]);

  if (!meme) return null;
  const tpl = getTemplate(meme.templateId);
  return (
    <figure className={`${s.sheet} ${s.printed}`}>
      {label && <span className={s.sheetLabel}>{label}</span>}
      <canvas ref={ref} role="img" aria-label={`${tpl.name} meme: ${captionText(meme)}`} />
    </figure>
  );
}
