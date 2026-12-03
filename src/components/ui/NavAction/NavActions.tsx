import { Link } from "react-router-dom";
import styles from "./NavActions.module.scss";
import {  RiMoonLine,  RiSunLine } from "@remixicon/react";
import { AUTH_ROUTES } from "@/constants/navigation";

interface NavActionsProps {
  isDark: boolean;
  onToggleTheme: () => void;
  onActionClick?: () => void;
}

const NavActions = ({
  isDark = false,
  onToggleTheme,
  onActionClick,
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

      <Link
        to={AUTH_ROUTES.register}
        onClick={onActionClick}
        className={`${styles["action-link"]} ${styles["register-btn"]}`}>
        انضم الينا
      </Link>
    </div>
  );
};

export default NavActions;
