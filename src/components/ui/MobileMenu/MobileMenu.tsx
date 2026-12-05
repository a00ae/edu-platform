import type { NavItem } from "@/types/navigation";
import type { ThemeMode } from "@/hooks/useTheme";
import { THEME_OPTIONS } from "@/constants/theme";
import { NavMenu } from "../NavMenu/NavMenu";
import styles from "./MobileMenu.module.scss";

interface MobileMenuProps {
  isOpen: boolean;
  theme: ThemeMode;
  items: NavItem[];
  onSelectTheme: (mode: ThemeMode) => void;
  onClose: () => void;
  // onActionClick?: () => void;
}

const MobileMenu = ({
  isOpen,
  items,
  onClose,
  onSelectTheme,
  theme,
}: MobileMenuProps) => {
  return (
    <aside
      className={`${styles["mobile-menu"]} ${isOpen ? styles["active"] : ""}`}
      role="dialog"
      aria-modal="true">
      <NavMenu
        items={items}
        className={styles["mobile-menu__nav"]}
        onItemClick={onClose}
      />
      <div className={styles["container_login_mode"]}>
        <div className={styles["mode"]}>
          <span data-appearance>المظهر</span>

          <div className={styles["mobile-list-btn"]}>
            {THEME_OPTIONS.map(({ value, label, Icon }) => {
            const isActive = theme === value;
            return (
              <button
                key={value}
                type="button"
                aria-pressed={isActive}
                className={isActive ? styles["active"] : ""}
                onClick={() => onSelectTheme(value)}
              >
                <span>{label}</span>
                <Icon />
              </button>
            );
          })}
          </div>
        </div>

        <div className={styles["login"]}></div>
      </div>
    </aside>
  );
};

export default MobileMenu;
