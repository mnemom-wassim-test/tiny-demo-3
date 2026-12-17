/** Capitalize the first letter of a string. */
export function capitalize(text) {
  if (!text) return "";
  return text[0].toUpperCase() + text.slice(1);
}

/** Collapse runs of whitespace into a single space and trim the ends. */
export function squish(text) {
  return String(text).replace(/\s+/g, " ").trim();
}

/** Lowercase text, collapse runs of non-letters/digits into "-", and trim "-" from both ends. */
export function slugify(text) {
  return String(text)
    .toLowerCase()
    .replace(/[^\p{L}\p{N}]+/gu, "-")
    .replace(/^-+|-+$/g, "");
}
