import s from './Misc.module.css';

export default function Spinner({ size = 'md', label }) {
  return (
    <span className={`${s.spinner} ${s[size]}`} role={label ? 'status' : undefined} aria-label={label} aria-hidden={label ? undefined : true} />
  );
}
