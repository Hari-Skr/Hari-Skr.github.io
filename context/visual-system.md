# Visual system

A quiet dotted workspace supports a luminous, top-down brain. The silhouette should register before the individual edges. The name is the strongest type, Experience is the largest secondary node, and Contact sits below the brain. Keep the surrounding controls visually secondary.

## Palette

The first color column drives node accents and soft brain fields. Route variables drive the connecting lines and minimap. The light theme darkens node accents for contrast.

| ID | Section | Node | Charcoal route | Light route |
|---|---|---|---|---|
| 0 | Profile | #97e2d6 | #87dfcf | #15796e |
| 1 | University | #b5bafa | #c1baff | #6652a3 |
| 2 | Skills | #89ddcc | #83debf | #167d60 |
| 3 | Experience | #ff9589 | #ffa797 | #b84737 |
| 4 | Projects | #7dcaff | #8ccdfc | #176ba1 |
| 5 | Certifications | #f7ce69 | #f2d18a | #96600c |
| 6 | Contact | #96dfd4 | #8cdad0 | #08776f |
| 7 | School | #a4c4f0 | #a9cbff | #436caa |
| 8 | Mentoring | #e1b2ce | #e5b4d6 | #9d477b |

| Element | Charcoal | Light |
|---|---|---|
| Canvas / dots | #23262b / #393e46 | #f4f8fa / #c8d6df |
| Main text / secondary | #eef5ff / #bdc6cf | #172f40 / #485e70 |
| Controls / borders | #2b2f36 / #454c55 | #ffffffef / #c1d1dc |
| Camera trace | #9af4dd | #006b61 |
| Minimap fill / outline / links | #323c45 / #566775 / #7b909e | #ebf2f5 / #98b0bf / #7995a6 |

Dark is the initial theme. The header sun or moon toggles it. Store the choice under `hari-mind-theme` in localStorage. Color complements text, icons, geometric shapes, active rings and keyboard focus. Transparent plot hit areas must never cover the numbered points.

## Type and scale

Geist handles body copy, metadata and controls. Manrope handles the wordmark, headings, name and node labels. Both load through the Google Fonts link in atlas.html. Keep a system fallback. Monospace appears sparingly in packet labels.

These are desktop design values before scaling. A graph unit becomes a CSS pixel only at camera scale 1. The controls have a separate viewport scale.

| Element | Size and treatment |
|---|---|
| Header wordmark | 21 px, Manrope, bold |
| Center | 600-unit circle, 79-unit name at 700 weight, 42-unit role, 37-unit link |
| Regular overview node | 168-unit circle, 74-unit icon, 55-unit label |
| Experience | 218-unit circle, 99-unit icon, 60-unit label |
| Focused view | 640 × 520 units, typically 36-unit heading, 16-unit caption, 17-unit body |
| Landscape | 576-unit plot width, 64-unit description row, five controls and playback |
| Tour bar | 14 px labels, 17 px icons, lower right, with playback next to the primary action |
| Direction controls | 16 px text and 44 px minimum height on desktop |
| Expanded minimap | 178 px wide, 34 px heading, 136 px drawing. Compact layout uses 144, 28 and 82 px |

## Composition and motion

- Preserve the breathing room around the center and the clear path to Contact. Resize the graph and controls independently. Reserve the lower edge for the tour.
- Use circular section icons, rounded project squares, diamond credentials and original employer logos. Selection changes the outline, glow and reading area. Keep focused descriptions on the graph.
- Stable header and bottom controls frame the map. Place Back to overview at top left, theme and links at top right, minimap below them, zoom tools above the lower-right tour bar on desktop. Compact layouts rearrange these controls.
- A focused section quiets the surrounding network. Keep primary paths visible at rest and reveal secondary lines for the active relationship. Avoid constant motion on every path.
- Use a short ease-in and ease-out for camera movement. Provide a static path for reduced motion. The reader controls playback. Do not move the reading area as descriptions change.

[atlas.css](../src/atlas.css) contains the live rules. Scope component styles narrowly. A previous selector for all aside SVGs shrank the loss plot to the toolbar icon size. Keep toolbar selectors under .zoom-tools.
