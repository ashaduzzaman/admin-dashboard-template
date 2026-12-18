// Theme state lives on <html> (classes "light" / "dark" / "high-contrast"), so CSS
// can use it before React runs. This module is the small store around it.

export type Theme = "light" | "dark";

const THEME_KEY = "theme";
const CONTRAST_KEY = "contrast";
const SYSTEM_DARK = "(prefers-color-scheme: dark)";

// Runs in <head> before the first paint, so a saved theme never flashes.
export const themeScript = `(function(){try{var t=localStorage.getItem("${THEME_KEY}");if(t!=="light"&&t!=="dark")t=matchMedia("${SYSTEM_DARK}").matches?"dark":"light";var c=document.documentElement.classList;c.remove("light","dark");c.add(t);c.toggle("high-contrast",localStorage.getItem("${CONTRAST_KEY}")==="high")}catch(e){}})()`;

const listeners = new Set<() => void>();

function emit() {
  listeners.forEach((listener) => listener());
}

function applyTheme(theme: Theme) {
  const classes = document.documentElement.classList;
  classes.remove("light", "dark");
  classes.add(theme);
}

export function subscribeTheme(listener: () => void) {
  listeners.add(listener);
  // Follow the operating system until the person picks a theme.
  const media = window.matchMedia(SYSTEM_DARK);
  function onSystemChange() {
    if (localStorage.getItem(THEME_KEY)) return;
    applyTheme(media.matches ? "dark" : "light");
    emit();
  }
  media.addEventListener("change", onSystemChange);
  return () => {
    listeners.delete(listener);
    media.removeEventListener("change", onSystemChange);
  };
}

// A string, so useSyncExternalStore sees an unchanged value as unchanged.
export function themeSnapshot() {
  const classes = document.documentElement.classList;
  const theme = classes.contains("light") ? "light" : "dark";
  return `${theme}:${classes.contains("high-contrast") ? "high" : "normal"}`;
}

export function serverThemeSnapshot() {
  return "dark:normal";
}

export function setTheme(theme: Theme) {
  applyTheme(theme);
  localStorage.setItem(THEME_KEY, theme);
  emit();
}

export function setHighContrast(on: boolean) {
  document.documentElement.classList.toggle("high-contrast", on);
  localStorage.setItem(CONTRAST_KEY, on ? "high" : "normal");
  emit();
}
