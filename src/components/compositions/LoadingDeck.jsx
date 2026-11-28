import { useEffect, useState } from 'react';
import s from './Compositions.module.css';
import Skeleton from '../atoms/Skeleton.jsx';
import Spinner from '../atoms/Spinner.jsx';

const LINES = [
  'Inking the rollers…',
  'Consulting the group chat…',
  'Teaching the press sarcasm…',
  'Bribing the punchline…',
  'Making it 12% funnier…',
];

export default function LoadingDeck({ topic }) {
  const [i, setI] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setI((n) => (n + 1) % LINES.length), 700);
    return () => clearInterval(t);
  }, []);
  return (
    <section className={s.deck} aria-busy="true" aria-label={`Generating memes about ${topic}`}>
      <div className={s.sheet}><Skeleton shape="square" /></div>
      <div className={s.deckMain}>
        <p className={s.loadingLine} role="status"><Spinner size="md" />{LINES[i]}</p>
        <div className={s.deckLines}>
          <Skeleton shape="line" style={{ width: '40%' }} />
          <Skeleton shape="line" style={{ height: 44 }} />
          <Skeleton shape="line" style={{ width: '55%' }} />
          <Skeleton shape="line" style={{ height: 64 }} />
          <Skeleton shape="line" style={{ height: 64 }} />
        </div>
        <div className={s.thumbs}>
          <Skeleton shape="square" /><Skeleton shape="square" /><Skeleton shape="square" />
        </div>
      </div>
    </section>
  );
}
