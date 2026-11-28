import s from './Field.module.css';

/** options: [{ value, label }] */
export default function Select({ options = [], className = '', ...rest }) {
  return (
    <div className={s.selectWrap}>
      <select className={`${s.field} ${s.select} ${className}`} {...rest}>
        {options.map((o) => (
          <option key={o.value} value={o.value}>{o.label}</option>
        ))}
      </select>
      <span className={s.chevron} aria-hidden="true" />
    </div>
  );
}
