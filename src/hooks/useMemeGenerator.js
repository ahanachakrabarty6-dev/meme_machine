import { useCallback, useRef, useState } from 'react';
import { generateMemes, FallbackError } from '../lib/api.js';
import { generateLocal, switchTemplate } from '../memes/generator.js';

/** status: 'idle' | 'loading' | 'success' | 'error' */
export function useMemeGenerator() {
  const [topic, setTopic] = useState('');
  const [memes, setMemes] = useState([]);
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [status, setStatus] = useState('idle');
  const [error, setError] = useState(null);
  const requestId = useRef(0);

  const generate = useCallback(async (raw) => {
    const t = String(raw ?? '').trim();
    if (!t) {
      setError('Give the machine a topic first.');
      setStatus((s) => (s === 'loading' ? s : memes.length ? 'success' : 'idle'));
      return false;
    }
    const id = ++requestId.current;
    setTopic(t);
    setStatus('loading');
    setError(null);
    try {
      const result = await generateMemes(t);
      if (id !== requestId.current) return false;
      setMemes(result);
      setSelectedIndex(0);
      setStatus('success');
    } catch (err) {
      if (id !== requestId.current) return false;
      setMemes(err instanceof FallbackError ? err.memes : generateLocal(t));
      setSelectedIndex(0);
      setError(err.message || 'Something jammed the press.');
      setStatus('error');
    }
    return true;
  }, [memes.length]);

  const updateSelected = useCallback((patch) => {
    setMemes((list) => list.map((m, i) => (i === selectedIndex ? { ...m, ...patch, captions: { ...m.captions, ...(patch.captions || {}) } } : m)));
  }, [selectedIndex]);

  const changeTemplate = useCallback((templateId) => {
    setMemes((list) => list.map((m, i) => (i === selectedIndex ? switchTemplate(m, templateId, topic) : m)));
  }, [selectedIndex, topic]);

  return {
    topic, memes, selectedIndex, status, error,
    selected: memes[selectedIndex] || null,
    generate, select: setSelectedIndex, updateSelected, changeTemplate,
    clearError: () => setError(null),
  };
}
