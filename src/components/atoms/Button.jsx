import s from './Button.module.css';
import Icon from './Icon.jsx';
import Spinner from './Spinner.jsx';

/** variant: primary | secondary | danger | ghost · size: md | lg */
export default function Button({
  variant = 'primary', size = 'md', loading = false, disabled = false,
  icon, children, className = '', type = 'button', ...rest
}) {
  return (
    <button
      type={type}
      className={`${s.button} ${s[variant]} ${s[size]} ${className}`}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      {...rest}
    >
      {loading ? <Spinner size="sm" /> : icon && <Icon icon={icon} size={size === 'lg' ? 22 : 18} />}
      <span>{children}</span>
    </button>
  );
}
