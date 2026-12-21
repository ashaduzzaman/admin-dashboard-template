"use client";

import { useSyncExternalStore } from "react";
import {
  serverThemeSnapshot,
  setHighContrast,
  setTheme,
  subscribeTheme,
  themeSnapshot,
  type Theme,
} from "@/lib/theme";

export function useTheme() {
  const snapshot = useSyncExternalStore(subscribeTheme, themeSnapshot, serverThemeSnapshot);
  const [theme, contrast] = snapshot.split(":") as [Theme, "high" | "normal"];
  const highContrast = contrast === "high";

  return {
    theme,
    highContrast,
    toggleTheme: () => setTheme(theme === "dark" ? "light" : "dark"),
    toggleHighContrast: () => setHighContrast(!highContrast),
  };
}
