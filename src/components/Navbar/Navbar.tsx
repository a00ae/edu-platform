import steyles from "./Navbar.module.scss";

const Navbar = () => {
  return (
    <nav className={steyles["navbar"]}>
      <div className={steyles.logo}>
        <svg
          viewBox="0 0 100 100"
          width="100%"
          style={{ height: "auto", display: "block" }}
          fill="none"
          xmlns="http://www.w3.org/2000/svg">
          {/* الربع العلوي الأيسر */}
          <path d="M 45 46 L 6 46 A 40 40 0 0 1 45 6 Z" fill="#0D9488" />

          {/* الربع العلوي الأيمن */}
          <path d="M 55 46 L 55 6 A 40 40 0 0 1 94 46 Z" fill="#0284C7" />

          {/* الربع السفلي الأيسر */}
          <path d="M 45 54 L 45 94 A 40 40 0 0 1 6 54 Z" fill="#C2410C" />

          {/* الربع السفلي الأيمن */}
          <path d="M 55 54 L 94 54 A 40 40 0 0 1 55 94 Z" fill="#F59E0B" />
        </svg>
      </div>
    </nav>
  );
};

export default Navbar;
