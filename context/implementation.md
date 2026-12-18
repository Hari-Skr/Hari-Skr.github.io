# Implementation and maintenance

## Stack

The project uses React 19, React DOM 19, Vite 7 with the React plugin, and Lucide React icons. The repository also includes Tailwind CSS 4 and Anime.js 3. The graph uses its own CSS, HTML buttons, inline SVG, SVG motion, CSS animations and requestAnimationFrame. Its canvas is a transformed DOM scene. No graph library, WebGL runtime or backend is required.

| File | Responsibility |
|---|---|
| [atlas.html](../atlas.html) | Preview document, metadata, fonts and mount point |
| [vite.config.js](../vite.config.js) | Multi-page build with index.html and atlas.html |
| [src/atlas.jsx](../src/atlas.jsx) | Node positions, cubic paths, hemisphere fields, tour, minimap and controls |
| [src/useAtlasCamera.js](../src/useAtlasCamera.js) | Route sampling, camera travel, zoom, drag and wheel smoothing |
| [src/AtlasBranches.jsx](../src/AtlasBranches.jsx) | Skills, education stages, project and job nodes, credentials, mentoring and contact |
| [src/AtlasLandscape.jsx](../src/AtlasLandscape.jsx) | Preview-specific contour geometry, checkpoints and playback |
| [src/atlas.css](../src/atlas.css) | Responsive layout, palette, states, motion and both themes |
| [src/data/atlasCopy.js](../src/data/atlasCopy.js) | Graph-specific editorial copy |
| [src/data/portfolio.js](../src/data/portfolio.js) | Shared portfolio facts, assets and destinations |

The main site's HeroLossLandscape, LinearLayerStage and Footer informed the contour plot, skills layers and handshake. The preview adapts these ideas independently. Preserve the existing main page and its styles when making preview-only changes.

## Coordinate system

The canvas origin is the profile. Node coordinates are listed in [mind-maps.md](mind-maps.md). The board translates by the negative camera position and scales into the available space. Overview centers on (0, 174) to leave room for the contact path. Focus centers on the selected node. Profile focus and Overview both use ID 0, with the loss flag distinguishing them.

Current responsive calculations use viewport width w and height h in CSS pixels.

~~~js
const mobile = w < 850
const ui = Math.max(1, Math.min(w / 1760, h / 1020))
const availableHeight = Math.max(144, h - (mobile ? 174 : 76) * ui)
const fit = Math.min((w - 24) / 2760, availableHeight / 2360)
const focusScale = Math.min(
  1.55 * ui,
  (w - 22) / (mobile ? 660 : 1060),
  Math.max(145, h - (mobile ? 264 : 280 * ui)) / 550
)
~~~

The zoom multiplier applies to fit or focusScale. The controls live outside the board and scale by ui. The first zoom step from home uses 1.06 and reserves clearance below Contact. Later steps use 1.2. Check both layout math and CSS when altering either scale.

## Routing and animation

The stable numeric IDs index geometry, copy and branch data. Edges are directed for signals. Camera routing uses breadth-first search in either direction. The tour order is a separate array. Direction buttons choose the nearest destination per dominant axis with an extra penalty for perpendicular distance.

| Mechanism | Timing |
|---|---|
| Zoom and wheel smoothing | 72 ms exponential time constant, retargeted on each input |
| Camera travel | 620 ms plus 0.37 ms per canvas unit, capped at 1650 ms |
| Tour dwell | 9 seconds per section |
| Edge pulse | 6.4 seconds divided by weight 1, 2 or 3 |
| Skill pulse | 2.6 seconds idle, 1.12 seconds highlighted |
| Landscape | 3 seconds per decision, 940 ms travel or final fade |

An SVG path supplies both the rendered edge and the camera track. The camera caches arc-length samples by SVG element and path data. During motion it updates transforms through refs. Keep frame-by-frame changes out of React state. Ambient SVG pulses pause during travel and resume after settling. Keep the map paths and focus targets derived from the same coordinates. The minimap labels use a fixed grid to avoid resizing. The graph uses native buttons and links, and the minimap uses keyboard-focusable SVG groups.

## Extending the graph

1. Reserve a stable ID. Append new entries to sections and node geometry in the same order. Changing the tour alone should never renumber nodes.
2. Add content to the relevant branch, using shared facts where available. Choose an icon, a compact label, focused heading and accessible hint.
3. Add an edge and its matching cubic control points. Confirm the destination is reachable. Decide whether it is a primary spoke or an on-demand relationship. Update the map if required.
4. Assign the new route variable in both themes. Review contrast, collision with adjacent labels and tab order.
5. If the number of stops changes, update the tour counter, Home condition, previous/next handling and automation. The current design assumes eight guided stops, ending at Contact.
6. Update the maps, copy inventory and review cases. Recheck the original page and the preview independently.

## Local commands

The owner runs these from the repository root. Only use the commands needed for the current review.

~~~sh
npm run dev -- --open /atlas.html
npm run lint
npm run build
npm run preview -- --open /atlas.html
~~~

Before sharing, verify both build entries, check the [review cases](user-stories.md), confirm public claims and links, and configure access control for the intended audience. Keep this folder out of public assets.
