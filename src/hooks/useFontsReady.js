import { useEffect, useState } from 'react';

/** Flips to true once Anton has loaded, so canvases can redraw with the right font. */
export function useFontsReady() {
  const [ready, setReady] = useState(() => !!document.fonts?.check?.('40px Anton'));
  useEffect(() => {
    if (ready || !document.fonts) return;
    let alive = true;
    document.fonts.load('40px Anton').finally(() => alive && setReady(true));
    return () => { alive = false; };
  }, [ready]);
  return ready;
}
