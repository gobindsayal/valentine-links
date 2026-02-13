import type { ComponentType } from "react";
import CatTheme from "./CatTheme";
import BearTheme from "./BearTheme";

interface ThemeProps {
  toName: string;
  fromName: string;
  message: string;
}

export const THEME_KEYS = ["cat", "bear"] as const;
export type ThemeKey = (typeof THEME_KEYS)[number];

export const THEMES: Record<ThemeKey, ComponentType<ThemeProps>> = {
  cat: CatTheme,
  bear: BearTheme,
};

export function isThemeKey(value: string): value is ThemeKey {
  return THEME_KEYS.includes(value as ThemeKey);
}
