import s from './Misc.module.css';

export default function Label({ required = false, children, ...rest }) {
  return (
    <label className={s.label} {...rest}>
      {children}
      {required && <span className={s.required} aria-hidden="true">*</span>}
    </label>
  );
}
