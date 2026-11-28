import s from './Misc.module.css';

/** shape: square | line */
export default function Skeleton({ shape = 'line', style }) {
  return <span className={`${s.skeleton} ${s[shape]}`} style={style} aria-hidden="true" />;
}
