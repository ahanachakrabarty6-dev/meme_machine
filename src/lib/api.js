import { generateLocal } from '../memes/generator.js';

/**
 * generateMemes(topic) -> Promise<Meme[]>
 *
 * v1 uses the local joke-pattern generator. To plug in an AI provider later,
 * set VITE_MEME_API_URL to an endpoint that accepts POST { topic } and returns
 * { memes: [{ templateId, captions, mood }] }. If that request fails or the
 * browser is offline, this throws a FallbackError carrying local memes, so the
 * UI can show an error banner without hitting a dead end.
 */
export class FallbackError extends Error {
  constructor(message, memes) {
    super(message);
    this.name = 'FallbackError';
    this.memes = memes;
  }
}

const API_URL = import.meta.env.VITE_MEME_API_URL;
const wait = (ms) => new Promise((r) => setTimeout(r, ms));

export async function generateMemes(topic) {
  const started = Date.now();
  const minDelay = 900; // let the printing press show off a little

  if (!API_URL) {
    const memes = generateLocal(topic);
    await wait(Math.max(0, minDelay - (Date.now() - started)));
    return memes;
  }

  try {
    if (typeof navigator !== 'undefined' && navigator.onLine === false) throw new Error('You are offline');
    const res = await fetch(API_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ topic }),
    });
    if (!res.ok) throw new Error(`Server said ${res.status}`);
    const data = await res.json();
    const memes = (data.memes || []).slice(0, 3).map((m, i) => ({ id: `api${Date.now()}${i}`, ...m }));
    if (memes.length === 0) throw new Error('No memes came back');
    return memes;
  } catch (err) {
    throw new FallbackError(err.message || 'Generation failed', generateLocal(topic));
  }
}
