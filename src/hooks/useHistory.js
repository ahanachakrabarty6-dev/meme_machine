import { useCallback, useState } from 'react';

const KEY = 'meme-machine:history';
const MAX = 8;

function read() {
  try {
    const v = JSON.parse(localStorage.getItem(KEY) || '[]');
    return Array.isArray(v) ? v.filter((x) => typeof x === 'string') : [];
  } catch {
    return [];
  }
}

export function useHistory() {
  const [history, setHistory] = useState(read);

  const add = useCallback((topic) => {
    const t = String(topic || '').trim();
    if (!t) return;
    setHistory((list) => {
      const next = [t, ...list.filter((x) => x.toLowerCase() !== t.toLowerCase())].slice(0, MAX);
      try { localStorage.setItem(KEY, JSON.stringify(next)); } catch { /* storage unavailable */ }
      return next;
    });
  }, []);

  const clear = useCallback(() => {
    setHistory([]);
    try { localStorage.removeItem(KEY); } catch { /* storage unavailable */ }
  }, []);

  return { history, add, clear };
}
