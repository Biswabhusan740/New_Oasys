/**
 * Fills "{name}" placeholders in an editorial string held in page JSON (e.g. "Page {page} of {total}").
 * Strings only: markup stays in the component. Unknown placeholders are left untouched.
 */
export function fillText(template, values = {}) {
  return String(template).replace(/\{(\w+)\}/g, (match, key) => (key in values ? String(values[key]) : match));
}
