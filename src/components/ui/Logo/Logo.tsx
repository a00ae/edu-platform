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
  size = 'lg',
  theme = 'light',
}: LogoProps) {
  return (
    <Link
      to="/"
      className={`${styles.logo} ${styles[size]} ${styles[theme]}`}
      aria-label="أكاديمية سنايا التعليمية - الصفحة الرئيسية"
    >
      <svg
        className={styles.icon}
        viewBox="0 0 200 200"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <defs>
          {/* تدرج الخلفية العنابية المطابق للصورة */}
          <linearGradient id="sanayaBgGrad" x1="20" y1="15" x2="180" y2="185" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#660A1D" />
            <stop offset="100%" stopColor="#4A0412" />
          </linearGradient>

          {/* تدرج البرتقالي الذهبي للكتاب والقوس */}
          <linearGradient id="sanayaOrangeGrad" x1="35" y1="150" x2="175" y2="65" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#EA6A0A" />
            <stop offset="55%" stopColor="#F58216" />
            <stop offset="100%" stopColor="#FFA024" />
          </linearGradient>
        </defs>

        {/* 1. الإطار المربع بحواف دائرية كبيرة */}
        <rect
          x="4"
          y="4"
          width="192"
          height="192"
          rx="46"
          fill="url(#sanayaBgGrad)"
        />

        {/* 2. طرف القوس البرتقالي العلوي (يمر خلف الانحناء الأيمن لحرف S) */}
        <path
          d="M126 63 C152 62, 169 72, 168 85 C167 96, 154 108, 134 118 L128 111 C146 102, 156 92, 156 84 C156 75, 143 69, 124 69 Z"
          fill="url(#sanayaOrangeGrad)"
        />

        {/* 3. حرف S الأبيض العريض والانسيابي */}
        <path
          d="M141 64
             C128 48, 108 42, 87 45
             C61 49, 46 67, 49 88
             C52 108, 70 116, 96 121
             C114 125, 121 131, 119 140
             C117 149, 104 153, 86 149
             C73 146, 63 141, 55 135
             C63 156, 84 169, 111 167
             C138 165, 154 148, 151 126
             C148 106, 129 98, 102 93
             C85 90, 79 84, 81 76
             C83 68, 95 64, 111 67
             C121 69, 130 73, 136 78
             Z"
          fill="#FFFFFF"
        />

        {/* 4. القوس البرتقالي الأمامي (يمر فوق وسط حرف S متصلاً بالكتاب) */}
        <path
          d="M66 135 C96 127, 126 116, 146 104 L152 110 C128 123, 97 133, 68 139 Z"
          fill="url(#sanayaOrangeGrad)"
        />

        {/* 5. غلاف الكتاب الخارجي السفلي (البرتقالي) */}
        <path
          d="M42 114
             L34 154
             C50 156, 68 158, 86 162
             L82 155
             C66 151, 52 149, 41 148
             L48 116
             Z"
          fill="url(#sanayaOrangeGrad)"
        />

        {/* 6. صفحة الكتاب المفتوحة الداخلية */}
        <path
          d="M52 113
             L46 144
             C62 146, 77 150, 91 157
             C84 139, 71 123, 52 113
             Z"
          fill="url(#sanayaOrangeGrad)"
        />

        {/* 7. خط الفصل العنابي الدقيق بين الغلاف والصفحة لإبراز عمق الكتاب */}
        <path
          d="M48 115 L41 148 C55 149, 70 152, 85 157"
          stroke="#560616"
          strokeWidth="3.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>


    </Link>
  );
}