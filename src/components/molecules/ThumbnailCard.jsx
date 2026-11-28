import { useEffect, useRef } from 'react';
import s from './Molecules.module.css';
import Skeleton from '../atoms/Skeleton.jsx';
import { renderMeme, getTemplate } from '../../memes/templates/index.js';
import { useFontsReady } from '../../hooks/useFontsReady.js';

/** state: default | selected | loading */
export default function ThumbnailCard({ meme, state = 'default', onClick, index }) {
  const ref = useRef(null);
  const fontsReady = useFontsReady();

  useEffect(() => {
    if (ref.current && meme) renderMeme(ref.current, meme, { scale: 0.5 });
  }, [meme, fontsReady]);

  if (state === 'loading' || !meme) return <Skeleton shape="square" />;
  const tpl = getTemplate(meme.templateId);
  return (
    <button
      type="button"
      className={`${s.thumb} ${state === 'selected' ? s.thumbSelected : ''}`}
      aria-pressed={state === 'selected'}
      aria-label={`Meme ${index + 1}: ${tpl.name}`}
      onClick={onClick}
    >
      <canvas ref={ref} />
      <span className={s.thumbTag}>{tpl.name}</span>
    </button>
  );
}
