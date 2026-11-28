import s from './Compositions.module.css';
import ThumbnailCard from '../molecules/ThumbnailCard.jsx';
import Button from '../atoms/Button.jsx';

export default function ResultsStrip({ memes, selectedIndex, onSelect, onRegenerate, loading }) {
  return (
    <section className={s.strip} aria-labelledby="strip-title">
      <div className={s.stripHead}>
        <h2 id="strip-title" className={s.stripTitle}>Fresh off the press</h2>
        <Button variant="secondary" icon="refresh" onClick={onRegenerate} loading={loading}>Print 3 more</Button>
      </div>
      <div className={s.thumbs}>
        {memes.map((m, i) => (
          <ThumbnailCard key={m.id} meme={m} index={i} state={i === selectedIndex ? 'selected' : 'default'} onClick={() => onSelect(i)} />
        ))}
      </div>
    </section>
  );
}
