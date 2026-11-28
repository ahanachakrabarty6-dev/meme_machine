import s from './Misc.module.css';

/** tone: yes | no */
export default function Badge({ tone = 'yes', children }) {
  return <span className={`${s.badge} ${s[tone]}`}>{children}</span>;
}
