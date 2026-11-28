import s from './Chip.module.css';

export default function Chip({ selected = false, children, ...rest }) {
  return (
    <button type="button" className={`${s.chip} ${selected ? s.selected : ''}`} aria-pressed={selected} {...rest}>
      {children}
    </button>
  );
}
