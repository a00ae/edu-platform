import { RiComputerLine, RiSunLine, RiMoonLine } from "@remixicon/react";
import type { ComponentType } from "react";
import type { ThemeMode } from "@/hooks/useTheme";

export interface ThemeOption {
  value: ThemeMode;
  label: string;
  Icon: ComponentType;
}

export const THEME_OPTIONS: ThemeOption[] = [
  { value: "system", label: "تلقائي", Icon: RiComputerLine },
  { value: "light", label: "نهاري", Icon: RiSunLine },
  { value: "dark", label: "ليلي", Icon: RiMoonLine },
];