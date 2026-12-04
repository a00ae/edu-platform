import { NavLink } from 'react-router-dom';
import type { NavItem } from '../../../types/navigation';
import styles from './NavMenu.module.scss';

interface NavMenuProps {
  items: NavItem[];
  className?: string;
  onItemClick?: () => void; // مفيد لإغلاق قائمة الهاتف عند الضغط على رابط
}

export function NavMenu({ items,className = "", onItemClick }: NavMenuProps) {
  return (
    <ul className={`${styles["nav-menu"]} ${className}`.trim()}>
      {items.map((item) => (
        <li key={item.id}>
          <NavLink to={item.path} onClick={onItemClick}>
            {item.label}
          </NavLink>
        </li>
      ))}
    </ul>
  );
}