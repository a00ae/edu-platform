import { NAV_ITEMS } from "@/constants/navigation";
import Logo from "../ui/Logo/Logo";
import { NavMenu } from "../ui/NavMenu/NavMenu";
import styles from "./Navbar.module.scss";
import NavActions from "../ui/NavAction/NavActions";
import { useState, useCallback } from "react";
import MobileMenu from "../ui/MobileMenu/MobileMenu";
import { useTheme } from "@/hooks/useTheme";

const Navbar = () => {
  const { theme, resolvedTheme, setTheme } = useTheme();
  const [isOpen, setIsOpen] = useState<boolean>(false);

  const isDark = resolvedTheme === "dark";

  const onToggleTheme = useCallback(() => {
    setTheme(isDark ? "light" : "dark");
  }, [isDark, setTheme]);

  const onToggleMenu = useCallback(() => {
    setIsOpen((prev) => !prev);
  }, []);

  const onCloseMenu = useCallback(() => {
    setIsOpen(false);
  }, []);

  return (
    <nav className={styles["navbar"]}>
      <Logo />
      <NavMenu items={NAV_ITEMS} />
      <NavActions
        isDark={isDark}
        onToggleTheme={onToggleTheme}
        onClose={onToggleMenu}
        isOpen={isOpen}
      />
      <MobileMenu
        isOpen={isOpen}
        theme={theme}
        items={NAV_ITEMS}
        onSelectTheme={setTheme}
        onClose={onCloseMenu}
      />
    </nav>
  );
};

export default Navbar;