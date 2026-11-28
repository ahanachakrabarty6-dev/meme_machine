import s from './Compositions.module.css';
import TopicSearchBar from '../molecules/TopicSearchBar.jsx';
import ChipGroup from '../molecules/ChipGroup.jsx';
import StatusMessage from '../molecules/StatusMessage.jsx';
import IconButton from '../atoms/IconButton.jsx';

const QUICK_TOPICS = ['Mondays', 'Cats', 'Group projects', 'Coffee', 'The gym', 'Wi-Fi', 'Exams'];

export default function Hero({
  value, onChange, onGenerate, loading, message,
  history = [], onClearHistory, theme, onToggleTheme, inputRef,
}) {
  return (
    <header className={s.hero}>
      <div className={s.topbar}>
        <span className={s.logo}><span className={s.logoMark}>M</span>Meme Machine</span>
        <IconButton
          icon={theme === 'dark' ? 'sun' : 'moon'}
          label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
          onClick={onToggleTheme}
        />
      </div>
      <h1 className={s.title}>Type a topic. <mark>Get memes.</mark></h1>
      <p className={s.subtitle}>The printing press for jokes. Three fresh memes per topic, all editable, all yours.</p>
      <TopicSearchBar value={value} onChange={onChange} onSubmit={onGenerate} loading={loading} error={!!message} inputRef={inputRef} />
      {message && <StatusMessage tone="warning">{message}</StatusMessage>}
      <div className={s.chips}>
        <ChipGroup label="Try:" icon="sparkle" items={QUICK_TOPICS} selected={value} onSelect={onGenerate} />
        {history.length > 0 && (
          <div className={s.historyRow}>
            <ChipGroup label="Recent:" icon="history" items={history} selected={value} onSelect={onGenerate} />
            <IconButton icon="close" size="sm" label="Clear recent topics" onClick={onClearHistory} />
          </div>
        )}
      </div>
    </header>
  );
}
