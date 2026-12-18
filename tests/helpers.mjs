import { readFileSync } from 'node:fs';

const root = new URL('../', import.meta.url);

/** Read a file relative to the repo root as UTF-8 text. */
export const read = relPath => readFileSync(new URL(relPath, root), 'utf8');

const luminance = hex => {
  const [r, g, b] = [1, 3, 5]
    .map(i => parseInt(hex.slice(i, i + 2), 16) / 255)
    .map(c => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};

/** WCAG 2.1 contrast ratio between two #RRGGBB colours. */
export const contrast = (hexA, hexB) => {
  const [hi, lo] = [luminance(hexA), luminance(hexB)].sort((a, b) => b - a);
  return (hi + 0.05) / (lo + 0.05);
};
