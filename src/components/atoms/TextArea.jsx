import s from './Field.module.css';

export default function TextArea({ rows = 2, className = '', ...rest }) {
  return <textarea rows={rows} className={`${s.field} ${s.textarea} ${className}`} {...rest} />;
}
