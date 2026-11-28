import s from './Molecules.module.css';
import Label from '../atoms/Label.jsx';

/** Label + control + helper/error text. `children` is the control; pass the same `id` to it. */
export default function FormField({ id, label, required = false, helper, error, children }) {
  return (
    <div className={s.formField}>
      <Label htmlFor={id} required={required}>{label}</Label>
      {children}
      {error ? <span className={s.errorText} role="alert">{error}</span> : helper && <span className={s.helper}>{helper}</span>}
    </div>
  );
}
