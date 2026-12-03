import { NAV_ITEMS } from "@/constants/navigation";
import Logo from "../ui/Logo/Logo";
import { NavMenu } from "../ui/NavMenu/NavMenu";
import steyles from "./Navbar.module.scss";
import NavActions from "../ui/NavAction/NavActions";
import { useState } from "react";

const Navbar = () => {
  const [theme, setTheme] = useState<boolean>(false)
  const onToggleTheme = () => {
    setTheme(!theme);
  }
  return (
    <nav className={steyles["navbar"]}>
      <Logo />
      <NavMenu items={NAV_ITEMS}/>
      <NavActions isDark={theme} onToggleTheme={onToggleTheme}/>
    </nav>
  );
};

export default Navbar;
