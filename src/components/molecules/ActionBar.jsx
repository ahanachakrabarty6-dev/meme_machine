import s from './Molecules.module.css';
import Button from '../atoms/Button.jsx';

export default function ActionBar({ onDownload, onCopy, busy = false }) {
  return (
    <div className={s.actionBar}>
      <Button variant="danger" size="lg" icon="download" loading={busy} onClick={onDownload}>Download PNG</Button>
      <Button variant="secondary" size="lg" icon="copy" onClick={onCopy}>Copy caption</Button>
    </div>
  );
}
