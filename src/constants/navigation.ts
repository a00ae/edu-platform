import type { NavItem } from '../types/navigation';

export const NAV_ITEMS: NavItem[] = [
  { id: 'home', label: 'الرئيسية', path: '/' },
  { id: 'courses', label: 'الدورات', path: '/courses' },
  { id: 'pricing', label: 'الاسعار', path: '/pricing' },
  { id: 'about', label: 'عن الأكاديمية', path: '/about' },
];

export const AUTH_ROUTES = {
  login: '/login',
  register: '/register',
} as const;

export const FOOTER_QUICK_LINKS: NavItem[] = [
  { id: 'privacy', label: 'سياسة الخصوصية', path: '/privacy' },
  { id: 'terms', label: 'الشروط والأحكام', path: '/terms' },
];