#!/usr/bin/env node
// Parses the theme blocks in src/app/globals.css and checks WCAG 2.x contrast for
// the text, outline and fill pairs the app renders, in all four modes: dark, light
// and both High Contrast variants. Exits non-zero if any pair is below its threshold.
import fs from "node:fs";
import path from "node:path";

const CSS_PATH = path.resolve("src/app/globals.css");
const TEXT_MIN = 4.5;
const UI_MIN = 3.0; // large text, icons, focus rings, field outlines, state markers

function parseThemeBlock(css, selector) {
  const re = new RegExp(`^${selector}\\s*\\{([^}]*)\\}`, "ms");
  const m = css.match(re);
  if (!m) throw new Error(`Could not find ${selector} block in globals.css`);
  const vars = {};
  for (const line of m[1].replace(/\/\*[\s\S]*?\*\//g, "").split(";")) {
    const decl = line.match(/--([\w-]+)\s*:\s*(.+)/s);
    if (decl) vars[decl[1]] = decl[2].trim();
  }
  return vars;
}

function resolve(vars, raw, seen = new Set()) {
  const varRef = raw.match(/^var\(--([\w-]+)\)$/);
  if (!varRef) return raw;
  const name = varRef[1];
  if (seen.has(name)) throw new Error(`Circular var() reference: ${name}`);
  seen.add(name);
  if (!(name in vars)) throw new Error(`Undefined var(--${name})`);
  return resolve(vars, vars[name], seen);
}

// --- WCAG relative luminance / contrast ------------------------------------

function parseColor(value) {
  if (Array.isArray(value)) return value;
  const hex = value.match(/^#([0-9a-f]{6})$/i);
  if (hex) {
    const n = hex[1];
    return [parseInt(n.slice(0, 2), 16), parseInt(n.slice(2, 4), 16), parseInt(n.slice(4, 6), 16)];
  }
  const rgba = value.match(/^rgba?\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)/i);
  if (rgba) return [Number(rgba[1]), Number(rgba[2]), Number(rgba[3])];
  throw new Error(`Cannot parse color: ${value}`);
}

// A tint such as bg-accent-error/15: the colour at that strength over a surface.
const mix = (top, bottom, alpha) => {
  const b = parseColor(bottom);
  return parseColor(top).map((v, i) => v * alpha + b[i] * (1 - alpha));
};

function relativeLuminance([r, g, b]) {
  const toLinear = (c) => {
    const s = c / 255;
    return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
  };
  const [R, G, B] = [toLinear(r), toLinear(g), toLinear(b)];
  return 0.2126 * R + 0.7152 * G + 0.0722 * B;
}

function contrastRatio(a, b) {
  const la = relativeLuminance(parseColor(a));
  const lb = relativeLuminance(parseColor(b));
  const [lighter, darker] = la >= lb ? [la, lb] : [lb, la];
  return (lighter + 0.05) / (darker + 0.05);
}

// --- Pairs to check ----------------------------------------------------------

const SURFACES = ["background", "card", "muted", "popover"];
const TEXT = [
  "foreground",
  "muted-foreground",
  "placeholder",
  "primary-text",
  "destructive",
  "success",
  "warning",
];
const ON_FILL = [
  ["primary-foreground", "primary"],
  ["success-foreground", "success"],
  ["destructive-foreground", "destructive"],
  ["warning-foreground", "warning"],
  ["danger-foreground", "danger"],
  ...["error", "warning", "success", "info", "primary", "neutral"].map((t) => [
    `soft-${t}-foreground`,
    `soft-${t}`,
  ]),
];
// [text colour, colour it is tinted with]
const TINTS = [
  ["primary-text", "primary"],
  ["destructive", "destructive"],
  ["success", "success"],
  ["warning", "warning"],
];
const UI = [
  ...SURFACES.map((s) => ["input", s]),
  ["primary-text", "muted"], // active and selected markers
  ["primary", "card"], // a filled button or selected filter against its card
  ["destructive", "muted"], // error borders and dots
  ...[1, 2, 3, 4, 5].map((n) => [`chart-${n}`, "card"]),
  ["input", "topbar"], // a top bar button's outline under the pointer
  ["toast-success", "toast"],
  ["toast-error", "toast"],
];

function checkTheme(themeName, vars) {
  const v = Object.fromEntries(Object.keys(vars).map((k) => [k, resolve(vars, vars[k])]));
  const get = (name) => {
    if (!(name in v)) throw new Error(`${themeName}: missing --${name}`);
    return v[name];
  };
  const results = [];
  const run = (label, fg, bg, min) => {
    const ratio = contrastRatio(fg, bg);
    results.push({ theme: themeName, label, ratio, min, pass: ratio >= min });
  };

  for (const bg of SURFACES)
    for (const fg of TEXT) run(`${fg} on ${bg}`, get(fg), get(bg), TEXT_MIN);
  for (const fg of ["foreground", "primary-text"])
    run(`${fg} on topbar-button`, get(fg), get("topbar-button"), TEXT_MIN);
  run("toast-foreground on toast", get("toast-foreground"), get("toast"), TEXT_MIN);
  for (const [fg, bg] of ON_FILL) run(`${fg} on ${bg}`, get(fg), get(bg), TEXT_MIN);
  for (const [fg, tint] of TINTS) {
    for (const bg of ["card", "background"]) {
      for (const alpha of [0.1, 0.15]) {
        run(
          `${fg} on ${alpha * 100}% ${tint} over ${bg}`,
          get(fg),
          mix(get(tint), get(bg), alpha),
          TEXT_MIN,
        );
      }
    }
  }
  for (const [fg, bg] of UI) run(`${fg} against ${bg}`, get(fg), get(bg), UI_MIN);
  return results;
}

const css = fs.readFileSync(CSS_PATH, "utf8").replace(/\r\n/g, "\n");
const dark = parseThemeBlock(css, "html\\.dark");
const light = parseThemeBlock(css, "html\\.light");

const all = [
  ...checkTheme("dark", dark),
  ...checkTheme("light", light),
  // High Contrast is the base theme with its own overrides on top.
  ...checkTheme("dark high contrast", {
    ...dark,
    ...parseThemeBlock(css, "html\\.dark\\.high-contrast"),
  }),
  ...checkTheme("light high contrast", {
    ...light,
    ...parseThemeBlock(css, "html\\.light\\.high-contrast"),
  }),
];

const failures = all.filter((r) => !r.pass);
const verbose = process.argv.includes("--all");
for (const r of verbose ? all : failures) {
  console.log(
    `[${r.pass ? "PASS" : "FAIL"}] ${r.theme.padEnd(19)} ${r.label.padEnd(58)} ${r.ratio.toFixed(2)}:1 (min ${r.min}:1)`,
  );
}
console.log(`${all.length - failures.length}/${all.length} pairs passed.`);
if (failures.length) {
  console.error(`${failures.length} pair(s) failed contrast requirements.`);
  process.exit(1);
}
