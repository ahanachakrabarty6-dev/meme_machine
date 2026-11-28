import s from './Molecules.module.css';
import Icon from '../atoms/Icon.jsx';

/** tone: success | error */
export default function Toast({ tone = 'success', children }) {
  return (
    <div className={`${s.toast} ${tone === 'error' ? s.toastError : s.toastSuccess}`} role="status" aria-live="polite">
      <Icon icon={tone === 'error' ? 'alert' : 'check'} size={18} />
      {children}
    </div>
  );
}
