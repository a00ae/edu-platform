import type { NavItem } from "@/types/navigation";
import styles from "./MobileMenu.module.scss";
import { NavMenu } from "../NavMenu/NavMenu";
import {  RiComputerLine, RiMoonLine, RiSunLine } from "@remixicon/react";

interface MobileMenuProps {
  isOpen: boolean;
  items: NavItem[];
  isDark: boolean;
  onToggleTheme: () => void;
  onClose: () => void;
}

const MobileMenu = ({
  isOpen,
  items,
  onClose,
}: MobileMenuProps) => {
  return (
    <aside className={`${styles["mobile-menu"]} ${isOpen ? styles["active"] : ""}`} role="dialog" aria-modal="true" >
        <NavMenu  items={items} className={styles["mobile-menu__nav"]} onItemClick={onClose}/>
        <div className={styles["mobile-list-btn"]}>
        <button type="button" >
          تلقائي
           <RiComputerLine />
        </button>
        <button type="button" >
          نهاري
           <RiSunLine />
        </button>
        <button type="button" >
          ليلي
           <RiMoonLine />
        </button>


        </div>
    </aside>
  );
};

export default MobileMenu;
