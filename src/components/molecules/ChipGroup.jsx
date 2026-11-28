import s from './Molecules.module.css';
import Chip from '../atoms/Chip.jsx';
import Icon from '../atoms/Icon.jsx';

export default function ChipGroup({ label, icon, items = [], selected, onSelect }) {
  if (!items.length) return null;
  return (
    <div className={s.chipGroup} role="group" aria-label={label}>
      {label && <span className={s.chipGroupLabel}>{icon && <Icon icon={icon} size={16} />}{label}</span>}
      {items.map((item) => (
        <Chip key={item} selected={selected === item} onClick={() => onSelect?.(item)}>{item}</Chip>
      ))}
    </div>
  );
}
