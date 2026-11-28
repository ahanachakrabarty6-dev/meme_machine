import s from './Molecules.module.css';
import ls from '../atoms/Misc.module.css';
import FaceAvatar from '../atoms/FaceAvatar.jsx';
import { MOODS } from '../../memes/draw/face.js';

export default function MoodPicker({ value, onChange }) {
  return (
    <fieldset className={s.moodPicker}>
      <legend className={ls.label}>Face mood</legend>
      <div className={s.moods} role="radiogroup" aria-label="Face mood">
        {MOODS.map((m) => (
          <button
            key={m.value}
            type="button"
            role="radio"
            aria-checked={value === m.value}
            className={`${s.mood} ${value === m.value ? s.moodSelected : ''}`}
            onClick={() => onChange(m.value)}
          >
            <FaceAvatar mood={m.value} size={34} />
            {m.label}
          </button>
        ))}
      </div>
    </fieldset>
  );
}
