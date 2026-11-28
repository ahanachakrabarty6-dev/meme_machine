import { forwardRef } from 'react';
import s from './Field.module.css';

/** size: md | lg · error: boolean */
const TextInput = forwardRef(function TextInput({ size = 'md', error = false, className = '', ...rest }, ref) {
  return (
    <input
      ref={ref}
      className={`${s.field} ${s[size]} ${error ? s.error : ''} ${className}`}
      aria-invalid={error || undefined}
      {...rest}
    />
  );
});

export default TextInput;
