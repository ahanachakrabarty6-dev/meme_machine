import s from './Scenes.module.css';
import MemeCanvas from '../compositions/MemeCanvas.jsx';
import { SAMPLE_MEME } from '../../memes/generator.js';

export default function LandingScene() {
  return (
    <section className={s.landing} aria-label="How it works">
      <MemeCanvas meme={SAMPLE_MEME} label="Sample" />
      <div className={s.landingNote}>
        <ol className={s.steps}>
          <li>Type any topic, or tap a chip.</li>
          <li>Get 3 memes on 3 different templates.</li>
          <li>Tweak captions, template and face.</li>
          <li>Download the PNG or copy the caption.</li>
        </ol>
      </div>
    </section>
  );
}
