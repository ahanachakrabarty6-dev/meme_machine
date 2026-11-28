import s from './IconButton.module.css';
import Icon from './Icon.jsx';

export default function IconButton({ icon, label, size = 'md', className = '', ...rest }) {
  return (
    <button type="button" className={`${s.iconButton} ${s[size]} ${className}`} aria-label={label} title={label} {...rest}>
      <Icon icon={icon} size={size === 'sm' ? 16 : 20} />
    </button>
  );
}
