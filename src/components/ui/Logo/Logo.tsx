import { Link } from 'react-router-dom';
import styles from './Logo.module.scss';

interface LogoProps {
  /** إظهار النص بجانب الأيقونة أم الاكتفاء بالأيقونة */
  showText?: boolean;
  /** إظهار الوصف الفرعي (التعليمية) */
  showSubtitle?: boolean;
  /** مقاس الشعار */
  size?: 'sm' | 'md' | 'lg';
  /** وضع اللون للنص */
  theme?: 'light' | 'dark';
}

export default function Logo({
  showText = true,
  showSubtitle = true,
  size = 'lg',
  theme = 'light',
}: LogoProps) {
  return (
    <Link
      to="/"
      className={`${styles.logo} ${styles[size]} ${styles[theme]}`}
      aria-label="أكاديمية سنايا التعليمية - الصفحة الرئيسية"
    >
      {/* أيقونة SVG هندسية مخصصة: كتاب مفتوح ينبثق منه شعاع السَّنا */}
      <svg
        className={styles.icon}
        viewBox="0 0 48 48"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="sanayaBurgundy" x1="6" y1="8" x2="42" y2="42" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#8A374A" />
            <stop offset="100%" stopColor="#702C3B" />
          </linearGradient>
          <linearGradient id="sanayaGold" x1="22" y1="6" x2="38" y2="26" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#F59E0B" />
            <stop offset="100%" stopColor="#D97706" />
          </linearGradient>
        </defs>

        {/* إطار خلفية ناعم بزوايا مستديرة */}
        <rect
          x="2"
          y="2"
          width="44"
          height="44"
          rx="12"
          fill="url(#sanayaBurgundy)"
        />

        {/* الصفحة اليسرى للكتاب المفتوح */}
        <path
          d="M24 34.5C20.5 32.3 15.8 31.5 11.5 31.8C10.7 31.85 10 31.2 10 30.4V18.2C10 17.4 10.6 16.75 11.4 16.7C15.9 16.4 20.6 17.3 24 19.6V34.5Z"
          fill="#FFFFFF"
          fillOpacity="0.92"
        />

        {/* الصفحة اليمنى للكتاب المفتوح */}
        <path
          d="M24 34.5C27.5 32.3 32.2 31.5 36.5 31.8C37.3 31.85 38 31.2 38 30.4V18.2C38 17.4 37.4 16.75 36.6 16.7C32.1 16.4 27.4 17.3 24 19.6V34.5Z"
          fill="#FFFFFF"
        />

        {/* مسار السَّنا الصاعد من قلب الكتاب */}
        <path
          d="M24 27.5C24 21.5 27.2 15.8 33.5 12.2"
          stroke="url(#sanayaGold)"
          strokeWidth="2.6"
          strokeLinecap="round"
        />

        {/* نجمة السَّنا المتألقة (رمز النور والارتقاء) */}
        <path
          d="M34.5 7.5L35.7 10.8L39 12L35.7 13.2L34.5 16.5L33.3 13.2L30 12L33.3 10.8L34.5 7.5Z"
          fill="url(#sanayaGold)"
        />
      </svg>

      {showText && (
        <div className={styles.textGroup}>
          <span className={styles.title}>أكاديمية سنايا</span>
          {showSubtitle && <span className={styles.subtitle}>التعليمية</span>}
        </div>
      )}
    </Link>
  );
}