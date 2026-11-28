import s from './Molecules.module.css';
import Icon from '../atoms/Icon.jsx';

const ICONS = { info: 'sparkle', success: 'check', warning: 'alert', error: 'alert' };

/** tone: info | success | warning | error */
export default function StatusMessage({ tone = 'info', children }) {
  return (
    <div className={`${s.status} ${s[tone]}`} role={tone === 'error' ? 'alert' : 'status'}>
      <Icon icon={ICONS[tone]} size={18} />
      <span>{children}</span>
    </div>
  );
}
