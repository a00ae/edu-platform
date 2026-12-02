import styles from "./Logo.module.scss";

const Logo = () => {
  return (
    <div className={styles.logo}>
      {/* <svg
          viewBox="0 0 125 100"
          width="100%"
          style={{ height: "auto", display: "block" }}
          fill="none"
          xmlns="http://www.w3.org/2000/svg">
          <path d="M 45 46 L 6 46 A 40 40 0 0 1 45 6 Z" fill="#0D9488" />

          <path d="M 55 46 L 55 6 A 40 40 0 0 1 94 46 Z" fill="#0284C7" />

          <path d="M 45 54 L 45 94 A 40 40 0 0 1 6 54 Z" fill="#C2410C" />

          <path d="M 55 54 L 94 54 A 40 40 0 0 1 55 94 Z" fill="#F59E0B" />
        </svg> */}

      <div className={styles.svg}>
        <svg
          viewBox="0 0 64 64"
          width="100%"
          height="100%"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          style={{
            overflow: "visible",
            display: "block",
            position: "absolute",
          }}>
          {/* مثلثات على الطرف الأيمن للدائرة */}
          <polygon points="45,3 55,-3 52, 7" fill="#ef4444" />
          <polygon points="53,8 70, 3 59, 16" fill="#dc2626" />
          <polygon points="51,58  61, 63 56, 53" fill="#b91c1c" />
          <polygon points="41,64 54,72 50, 59" fill="#b91c1c" />
        </svg>
      </div>

      <span>شمس</span>
    </div>
  );
};

export default Logo;
