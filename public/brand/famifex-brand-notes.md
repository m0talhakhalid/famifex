# Famifex logo: brand notes

## The mark

A capital F built from three separate pieces: a stem, a top arm and a coral middle block. Each piece has one large round corner and is square everywhere else. In the "How we work" section of the site the three pieces come together once, when the section first appears. The bullets on the site are the coral block at a small size.

## Construction

Drawn on a 48 x 48 canvas. The stem and the arm are 16 units thick, the block is 14 units high, and the gaps are 4 units.

- Stem: `M0 48V16A16 16 0 0 1 16 0V48Z`
- Arm: `M20 0H48A16 16 0 0 1 32 16H20Z`
- Block: `M20 20H40A14 14 0 0 1 26 34H20Z`
- Wordmark: "Famifex" outlined from Onest at weight 680.

## Colours

| Name | Value | Use |
|---|---|---|
| Pine | `#0B4A45` | Logo, headings, hero and contact areas |
| Deep pine | `#07302D` | Footer and top bar |
| Coral | `#FF7D52` | Main buttons and small details. Text on coral is always dark |
| Light tint | `#EEF4F2` | Alternate section background |
| Ink | `#12262A` | Body text |

All values live as tokens at the top of `src/app/globals.css`.

## Pictures

The drawings use Central Asian ikat patterns and one sample business, a tea shop. Their own colours: cobalt `#1D3C9C`, saffron `#FFC445`, crimson `#C42A4D`, turquoise `#1FA39A`. Use these inside pictures only, not for buttons or text.

## Files

| File | Use |
|---|---|
| `famifex-logo.svg`, `famifex-logo-white.svg` | Mark and name, for light and dark backgrounds |
| `famifex-logo-ru.svg`, `famifex-logo-ru-white.svg` | The same with the name in Russian |
| `famifex-mark.svg`, `famifex-mark-white.svg` | Mark alone |
| `famifex-favicon.svg`, `apple-touch-icon.png`, `icon-512.png` | Browser tab and app icons |

Keep clear space of a quarter of the mark's height on every side. Smallest sizes: full logo 20 px high, mark 16 px high.
