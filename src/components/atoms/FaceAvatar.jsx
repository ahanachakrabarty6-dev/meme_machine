import { useEffect, useRef } from 'react';
import s from './Misc.module.css';
import { drawFace } from '../../memes/draw/face.js';

/** mood: smug | shocked | sweat | sad | happy */
export default function FaceAvatar({ mood = 'smug', size = 40 }) {
  const ref = useRef(null);
  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const dpr = window.devicePixelRatio || 1;
    canvas.width = size * dpr;
    canvas.height = size * dpr;
    const ctx = canvas.getContext('2d');
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, size, size);
    drawFace(ctx, size / 2, size / 2, size / 2 - 3, mood);
  }, [mood, size]);
  return <canvas ref={ref} className={s.face} style={{ width: size, height: size }} aria-hidden="true" />;
}
