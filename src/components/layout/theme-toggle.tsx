"use client";

import { ContrastIcon, MoonIcon, SunIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useTheme } from "@/hooks/use-theme";

export function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();
  const label = `Switch to ${theme === "dark" ? "light" : "dark"} mode`;

  return (
    <Button variant="topbar" size="icon-lg" onClick={toggleTheme} title={label} aria-label={label}>
      {/* CSS picks the icon, so it is right before the page is interactive. */}
      <SunIcon className="hidden dark:block" />
      <MoonIcon className="dark:hidden" />
    </Button>
  );
}

export function ContrastToggle() {
  const { highContrast, toggleHighContrast } = useTheme();

  // The name stays the same and aria-pressed carries the on/off state.
  return (
    <Button
      variant="topbar"
      size="icon-lg"
      onClick={toggleHighContrast}
      title={`Switch to ${highContrast ? "normal" : "high contrast"} mode`}
      aria-label="High contrast mode"
      aria-pressed={highContrast}
      className="aria-pressed:text-primary-text"
    >
      <ContrastIcon />
    </Button>
  );
}
