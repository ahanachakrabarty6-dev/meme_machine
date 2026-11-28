import s from './Molecules.module.css';
import TextInput from '../atoms/TextInput.jsx';
import Button from '../atoms/Button.jsx';

export default function TopicSearchBar({ value, onChange, onSubmit, loading = false, error = false, inputRef }) {
  return (
    <form
      className={s.searchBar}
      role="search"
      onSubmit={(e) => { e.preventDefault(); onSubmit?.(value); }}
    >
      <label htmlFor="topic" className="visually-hidden">Meme topic</label>
      <TextInput
        id="topic"
        ref={inputRef}
        size="lg"
        value={value}
        error={error}
        maxLength={60}
        autoComplete="off"
        placeholder="Mondays, cats, group projects…"
        onChange={(e) => onChange(e.target.value)}
      />
      <Button type="submit" size="lg" variant="primary" icon="sparkle" loading={loading}>
        {loading ? 'Printing…' : 'Generate'}
      </Button>
    </form>
  );
}
