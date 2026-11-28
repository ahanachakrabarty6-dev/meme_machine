import { useCallback, useEffect, useRef, useState } from 'react';
import s from './App.module.css';
import Hero from './components/compositions/Hero.jsx';
import LoadingDeck from './components/compositions/LoadingDeck.jsx';
import LandingScene from './components/scenes/LandingScene.jsx';
import ResultsScene from './components/scenes/ResultsScene.jsx';
import Toast from './components/molecules/Toast.jsx';
import { useMemeGenerator } from './hooks/useMemeGenerator.js';
import { useHistory } from './hooks/useHistory.js';
import { useDownload } from './hooks/useDownload.js';

const THEME_KEY = 'meme-machine:theme';

function initialTheme() {
  try {
    const saved = localStorage.getItem(THEME_KEY);
    if (saved === 'light' || saved === 'dark') return saved;
  } catch { /* storage unavailable */ }
  return window.matchMedia?.('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

export default function App() {
  const gen = useMemeGenerator();
  const { history, add: addHistory, clear: clearHistory } = useHistory();
  const { download, copyCaption } = useDownload();
  const [input, setInput] = useState('');
  const [message, setMessage] = useState(null);
  const [toast, setToast] = useState(null);
  const [downloading, setDownloading] = useState(false);
  const [theme, setTheme] = useState(initialTheme);
  const inputRef = useRef(null);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    try { localStorage.setItem(THEME_KEY, theme); } catch { /* storage unavailable */ }
  }, [theme]);

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(null), 2400);
    return () => clearTimeout(t);
  }, [toast]);

  const handleGenerate = useCallback(async (raw) => {
    const t = String(raw ?? '').trim();
    setInput(t);
    if (!t) {
      setMessage('Give the machine a topic first. Anything works. Even "socks".');
      inputRef.current?.focus();
      return;
    }
    setMessage(null);
    addHistory(t);
    await gen.generate(t);
  }, [gen, addHistory]);

  const handleDownload = async () => {
    if (!gen.selected) return;
    setDownloading(true);
    try {
      await download(gen.selected, gen.topic);
      setToast({ tone: 'success', text: 'Downloaded! Go cause some chaos.' });
    } catch (err) {
      setToast({ tone: 'error', text: `Download failed: ${err.message}` });
    } finally {
      setDownloading(false);
    }
  };

  const handleCopy = async () => {
    if (!gen.selected) return;
    try {
      await copyCaption(gen.selected);
      setToast({ tone: 'success', text: 'Caption copied.' });
    } catch (err) {
      setToast({ tone: 'error', text: `Couldn't copy: ${err.message}` });
    }
  };

  const loading = gen.status === 'loading';

  return (
    <div className={s.app}>
      <Hero
        value={input}
        onChange={(v) => { setInput(v); if (message) setMessage(null); }}
        onGenerate={handleGenerate}
        loading={loading}
        message={message}
        history={history}
        onClearHistory={clearHistory}
        theme={theme}
        onToggleTheme={() => setTheme((t) => (t === 'dark' ? 'light' : 'dark'))}
        inputRef={inputRef}
      />
      <main className={s.main}>
        {loading ? (
          <LoadingDeck topic={gen.topic} />
        ) : gen.memes.length ? (
          <ResultsScene
            gen={gen}
            onRegenerate={() => handleGenerate(gen.topic)}
            onDownload={handleDownload}
            onCopy={handleCopy}
            downloading={downloading}
          />
        ) : (
          <LandingScene />
        )}
      </main>
      <footer className={s.footer}>All templates are original and drawn in code. No copyrighted images harmed.</footer>
      {toast && <Toast tone={toast.tone}>{toast.text}</Toast>}
    </div>
  );
}
