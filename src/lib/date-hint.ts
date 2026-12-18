// A format hint ("mm/dd/yyyy") for date inputs the browser draws as a blank box.
//
// Desktop browsers draw an empty <input type="date"> as editable parts that show
// "mm/dd/yyyy" themselves. The `placeholder` attribute does nothing on a date input
// anywhere. Chrome and WebView on Android (and iOS Safari) draw the input as one
// piece of text that opens the system picker, so an empty one is a blank box with
// no hint and no calendar icon. installDateHint() tells the two apart by measuring
// and, only for the blank kind, switches on the hint that src/app/globals.css draws.

export const DEFAULT_DATE_HINT = "mm/dd/yyyy";

// Distinct numbers (month 11, day 22, year 2006) so each part can be told apart.
const SAMPLE_DAY = new Date(Date.UTC(2006, 10, 22));

/**
 * "mm/dd/yyyy" in the order and with the separators the browser uses for this
 * language, e.g. "yyyy-mm-dd" for en-CA and "dd.mm.yyyy" for de-DE. Falls back to
 * the English form for an unknown language.
 */
export function dateFormatHint(language: string | undefined): string {
  try {
    const parts = new Intl.DateTimeFormat(language || undefined, {
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
      timeZone: "UTC",
    }).formatToParts(SAMPLE_DAY);

    let hint = "";
    for (const part of parts) {
      if (part.type === "month") hint += "mm";
      else if (part.type === "day") hint += "dd";
      else if (part.type === "year") hint += "yyyy";
      // Separators only, without the invisible direction marks some languages add.
      else if (part.type === "literal") hint += part.value.replace(/[‎‏؜]/g, "");
    }
    return hint.includes("mm") && hint.includes("dd") && hint.includes("yyyy")
      ? hint
      : DEFAULT_DATE_HINT;
  } catch {
    // An unknown language tag throws a RangeError.
    return DEFAULT_DATE_HINT;
  }
}

// An input that draws "mm/dd/yyyy" for an empty date is as wide as one holding a
// date. One that draws nothing is a lot narrower than one holding "11/22/2006".
const MIN_WIDTH_GAP = 8;

export function needsDateHint(emptyWidth: number, filledWidth: number): boolean {
  return filledWidth - emptyWidth > MIN_WIDTH_GAP;
}

/**
 * Measures how this browser draws an empty date input and, when it is a blank
 * box, sets `data-date-hint` and `--date-hint` on <html>. Returns whether the hint
 * is on. Safe to call more than once.
 */
export function installDateHint(doc: Document): boolean {
  const root = doc.documentElement;
  if (root.hasAttribute("data-date-hint")) return true;
  if (!doc.body) return false;

  const holder = doc.createElement("div");
  holder.setAttribute("aria-hidden", "true");
  holder.style.cssText =
    "position:absolute;left:-9999px;top:0;visibility:hidden;pointer-events:none;";

  // Inline styles beat the app's own rule that gives date inputs width: 100%, so
  // each box is as wide as its content.
  const probe = (value: string): HTMLInputElement => {
    const input = doc.createElement("input");
    input.type = "date";
    input.tabIndex = -1;
    input.value = value;
    input.style.cssText =
      "display:inline-block;width:auto;min-width:0;max-width:none;margin:0;padding:0;border:0;";
    return input;
  };
  const empty = probe("");
  const filled = probe("2006-11-22");
  holder.append(empty, filled);
  doc.body.append(holder);
  const needed = needsDateHint(empty.offsetWidth, filled.offsetWidth);
  holder.remove();

  if (needed) {
    root.setAttribute("data-date-hint", "");
    root.style.setProperty(
      "--date-hint",
      JSON.stringify(dateFormatHint(root.lang || navigator.language)),
    );
  }
  return needed;
}
