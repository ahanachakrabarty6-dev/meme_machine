import FormField from './FormField.jsx';
import TextArea from '../atoms/TextArea.jsx';

export default function CaptionField({ slot, value, onChange }) {
  const id = `caption-${slot.key}`;
  return (
    <FormField id={id} label={slot.label} helper={value ? `${value.length}/90` : 'Leave empty to hide'}>
      <TextArea id={id} value={value || ''} maxLength={90} onChange={(e) => onChange(slot.key, e.target.value)} />
    </FormField>
  );
}
