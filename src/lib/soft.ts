/** Where the longest headline words may break. Browsers without a hyphenation dictionary would split them anywhere. */
const breaks = [["конфиденциаль", "ности"]];

export function soft(text: string) {
  return breaks.reduce((t, parts) => t.replaceAll(parts.join(""), parts.join("\u00AD")), text);
}
