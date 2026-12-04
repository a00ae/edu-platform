import { NAV_ITEMS } from "@/constants/navigation";
import Logo from "../ui/Logo/Logo";
import { NavMenu } from "../ui/NavMenu/NavMenu";
import steyles from "./Navbar.module.scss";
import NavActions from "../ui/NavAction/NavActions";
import { useEffect, useState } from "react";
import MobileMenu from "../ui/MobileMenu/MobileMenu";

const THEME_STORAGE_KEY = "theme";

const getInitialDarkTheme = (): boolean => {
  try {
    const saved = localStorage.getItem(THEME_STORAGE_KEY);
    if (saved === "dark") return true;
    if (saved === "light") return false;
  } catch (error) {
    console.error("لم تتم عملية تغير الوضع الليلي", error);
  }
  return false;
};

const Navbar = () => {
  const [isDark, setIsDark] = useState<boolean>(getInitialDarkTheme);
  const [isOpen, setIsOpen] = useState<boolean>(false);

  useEffect(() => {
    const root = document.documentElement; // أو document.body إذا ثبّتّ عليه في السكريبت
    if (isDark) {
      root.setAttribute("data-theme", "dark");
    } else {
      root.removeAttribute("data-theme");
    }

    try {
      localStorage.setItem("theme", isDark ? "dark" : "light");
    } catch (e) {
      console.error(e);
    }
  }, [isDark]);

  const onToggleTheme = () => {
    setIsDark((prev) => !prev);
  };

  

  const onClose = () => {
    setIsOpen(prev => !prev);
  };

  return (
    <nav className={steyles["navbar"]}>
      <Logo />
      <NavMenu items={NAV_ITEMS} />
      <NavActions isDark={isDark} onToggleTheme={onToggleTheme} onClose={onClose} isOpen={isOpen}/>
      <MobileMenu
        isOpen={isOpen}
        isDark={isDark}
        items={NAV_ITEMS}
        onToggleTheme={onToggleTheme}
        onClose={onClose}
      />
    </nav>
  );
};

export default Navbar;
