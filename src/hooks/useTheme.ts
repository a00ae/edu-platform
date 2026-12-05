import { useEffect, useState, useCallback } from "react";

export type ThemeMode = "system" | "light" | "dark";
type ResolvedTheme = "light" | "dark";

const STORAGE_KEY = "app-theme";

function getSystemTheme(): ResolvedTheme {
  if (typeof window === "undefined") return "light";
  return window.matchMedia("(prefers-color-scheme: dark)").matches
    ? "dark"
    : "light";
}

function getInitialTheme(): ThemeMode {
  if (typeof window === "undefined") return "system";
  const saved = window.localStorage.getItem(STORAGE_KEY);
  if (saved === "light" || saved === "dark" || saved === "system") {
    return saved;
  }
  return "system";
}


function applyThemeToDocument(mode: ThemeMode): ResolvedTheme {
  const resolved: ResolvedTheme = mode === "system" ? getSystemTheme() : mode;
  document.documentElement.setAttribute("data-theme", resolved);
  return resolved;
}


export function useTheme() {
  const [theme, setThemeState] = useState<ThemeMode>(getInitialTheme);
  const [resolvedTheme, setResolvedTheme] = useState<ResolvedTheme>(() =>
    applyThemeToDocument(getInitialTheme())
  );

  const setTheme = useCallback((nextTheme: ThemeMode) => {
    setThemeState(nextTheme);
    window.localStorage.setItem(STORAGE_KEY, nextTheme);
    setResolvedTheme(applyThemeToDocument(nextTheme));
  }, []);

  // الاستماع لتغير ثيم النظام عندما يكون الوضع "تلقائي"
  useEffect(() => {
    if (theme !== "system") {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setResolvedTheme(applyThemeToDocument(theme));
      return;
    }

    setResolvedTheme(applyThemeToDocument("system"));

    const mediaQuery = window.matchMedia("(prefers-color-scheme: dark)");
    const handleChange = () => {
      setResolvedTheme(applyThemeToDocument("system"));
    };

    mediaQuery.addEventListener("change", handleChange);
    return () => mediaQuery.removeEventListener("change", handleChange);
  }, [theme]);

  return {
    theme,          // الخيار المختار: 'system' | 'light' | 'dark'
    resolvedTheme,  // النتيجة الفعلية المطبقة: 'light' | 'dark'
    setTheme,       // دالة التغيير والحفظ
  };
}