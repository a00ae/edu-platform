import { Link } from "react-router-dom";
import styles from "./NavActions.module.scss";
import {RiMoonLine,  RiSunLine } from "@remixicon/react";
import { AUTH_ROUTES } from "@/constants/navigation";

interface NavActionsProps {
  isDark: boolean;
  isOpen: boolean;
  onToggleTheme: () => void;
  onActionClick?: () => void;
  onClose: () => void;
}

const NavActions = ({
  isDark = false,
  isOpen,
  onToggleTheme,
  onActionClick,
  onClose
}: NavActionsProps) => {
  return (
    <div className={styles["nav-actions"]}>
      <button
        type="button"
        onClick={onToggleTheme}
        className={styles["theme-btn"]}>
        {isDark ? <RiSunLine /> : <RiMoonLine />}
      </button>

      <Link
        to={AUTH_ROUTES.login}
        onClick={onActionClick}
        className={`${styles["action-link"]} ${styles["login-btn"]}`}>
        تسجيل الدخول
      </Link>
      {!isOpen && 
      <Link
        to={AUTH_ROUTES.register}
        onClick={onActionClick}
        className={`${styles["action-link"]} ${styles["register-btn"]}`}>
        انضم الينا
      </Link>
      
      }

      {/* ### */}
<button
  type="button"
  className={`${styles["menu-list-btn"]} ${isOpen ? styles["is-open"] : ""}`}
  onClick={onClose}
>
  <span data-top></span>
  <span data-bottom></span>
</button>

    </div>
  );
};

export default NavActions;
