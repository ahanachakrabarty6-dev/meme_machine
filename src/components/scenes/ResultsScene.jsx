import s from './Scenes.module.css';
import MemeCanvas from '../compositions/MemeCanvas.jsx';
import EditorPanel from '../compositions/EditorPanel.jsx';
import ResultsStrip from '../compositions/ResultsStrip.jsx';
import ErrorBanner from '../compositions/ErrorBanner.jsx';

export default function ResultsScene({ gen, onRegenerate, onDownload, onCopy, downloading }) {
  const { memes, selected, selectedIndex, status, error } = gen;
  return (
    <section className={s.results} aria-label="Results">
      {status === 'error' && <ErrorBanner message={error} onRetry={onRegenerate} />}
      <div className={s.workbench}>
        <MemeCanvas key={selected?.id} meme={selected} label={`Meme ${selectedIndex + 1} of ${memes.length}`} />
        <EditorPanel
          meme={selected}
          onCaption={(key, value) => gen.updateSelected({ captions: { [key]: value } })}
          onMood={(mood) => gen.updateSelected({ mood })}
          onTemplate={gen.changeTemplate}
          onDownload={onDownload}
          onCopy={onCopy}
          downloading={downloading}
        />
      </div>
      <ResultsStrip memes={memes} selectedIndex={selectedIndex} onSelect={gen.select} onRegenerate={onRegenerate} />
    </section>
  );
}
