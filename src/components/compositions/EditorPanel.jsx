import s from './Compositions.module.css';
import Select from '../atoms/Select.jsx';
import FormField from '../molecules/FormField.jsx';
import CaptionField from '../molecules/CaptionField.jsx';
import MoodPicker from '../molecules/MoodPicker.jsx';
import ActionBar from '../molecules/ActionBar.jsx';
import Divider from '../atoms/Divider.jsx';
import { TEMPLATES, getTemplate } from '../../memes/templates/index.js';

const TEMPLATE_OPTIONS = TEMPLATES.map((t) => ({ value: t.id, label: t.name }));

export default function EditorPanel({ meme, onCaption, onMood, onTemplate, onDownload, onCopy, downloading }) {
  if (!meme) return null;
  const tpl = getTemplate(meme.templateId);
  return (
    <section className={s.panel} aria-labelledby="editor-heading">
      <h2 id="editor-heading" className={s.heading}>Edit this meme</h2>
      <FormField id="template" label="Template" helper="Switching refills the captions">
        <Select id="template" value={meme.templateId} options={TEMPLATE_OPTIONS} onChange={(e) => onTemplate(e.target.value)} />
      </FormField>
      {tpl.hasFace && <MoodPicker value={meme.mood} onChange={onMood} />}
      <Divider />
      <div className={s.fields}>
        {tpl.slots.map((slot) => (
          <CaptionField key={`${meme.id}-${slot.key}`} slot={slot} value={meme.captions[slot.key]} onChange={onCaption} />
        ))}
      </div>
      <ActionBar onDownload={onDownload} onCopy={onCopy} busy={downloading} />
    </section>
  );
}
