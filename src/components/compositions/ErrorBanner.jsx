import s from './Compositions.module.css';
import StatusMessage from '../molecules/StatusMessage.jsx';
import Button from '../atoms/Button.jsx';

export default function ErrorBanner({ message, onRetry }) {
  return (
    <div className={s.errorBanner}>
      <StatusMessage tone="error">
        The meme server didn&apos;t answer ({message}). Here are some house-made memes so you&apos;re not empty-handed.
      </StatusMessage>
      <Button variant="primary" icon="refresh" onClick={onRetry}>Try again</Button>
    </div>
  );
}
