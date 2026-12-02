import Logo from "../ui/Logo/Logo";
import steyles from "./Navbar.module.scss";



const Navbar = () => {
  return (
    <nav className={steyles["navbar"]}>
      <Logo />
    </nav>
  );
};

export default Navbar;
