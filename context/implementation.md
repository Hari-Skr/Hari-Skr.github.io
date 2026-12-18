# Implementation and maintenance

## Stack

The project uses React 19, React DOM 19, Vite 7 with the React plugin, and Lucide React icons. The repository also includes Tailwind CSS 4 and Anime.js 3. The graph uses its own CSS, HTML buttons, inline SVG, SVG motion, CSS animations and requestAnimationFrame. Its canvas is a transformed DOM scene. No graph library, WebGL runtime or backend is required.

| File | Responsibility |
|---|---|
| [atlas.html](../atlas.html) | Preview document, metadata, fonts and mount point |
| [vite.config.js](../vite.config.js) | Multi-page build with index.html and atlas.html |
| [src/atlas.jsx](../src/atlas.jsx) | Node positions, cubic paths, hemisphere fields, tour, minimap and controls |
| [src/AtlasBranches.jsx](../src/AtlasBranches.jsx) | Education stages, project and job nodes, credentials, mentoring and contact |
| [src/AtlasNodeShape.jsx](../src/AtlasNodeShape.jsx) | Centered SVG outlines for the profile, learning, creative, career and Off duty nodes |
| [src/AtlasSkills.jsx](../src/AtlasSkills.jsx) | Skill graph, active paths, Collaboration and linked destinations |
| [src/atlasDetails.css](../src/atlasDetails.css) | Theme materials, packet exchange, skill signals and medal |
| [src/AtlasLandscape.jsx](../src/AtlasLandscape.jsx) | Preview-specific contour geometry, checkpoints and playback |
| [src/atlas.css](../src/atlas.css) | Responsive layout, palette, states, motion and both themes |
| [src/data/atlasCopy.js](../src/data/atlasCopy.js) | Graph-specific editorial copy |
| [src/data/portfolio.js](../src/data/portfolio.js) | Shared portfolio facts, assets and destinations |

The main site's HeroLossLandscape, LinearLayerStage and Footer informed the contour plot, skills layers and handshake. The preview adapts these ideas independently. Preserve the existing main page and its styles when making preview-only changes.

## Coordinate system

The canvas origin is the profile. Node coordinates are listed in [mind-maps.md](mind-maps.md). The board fits the available space on load and resize. Overview centers on (−760, 174) with the side introduction and (0, 174) otherwise to leave room for the contact path. Detail views retain the graph behind the selected section at 20% opacity. Contact sits outside the graph. Profile focus and Overview both use ID 0, with the loss flag distinguishing them.

Current responsive calculations use viewport width w and height h in CSS pixels.

~~~js
const mobile = w < 850
const ui = Math.max(1, Math.min(w / 1760, h / 1020))
const availableHeight = Math.max(144, h - (mobile ? 174 : 76) * ui)
const roomForIntro = !mobile && w >= 1060 && availableHeight >= 565 && w / h >= 1.54
const fit = Math.min((w - 24) / 2760, availableHeight / 2360, roomForIntro ? w / 4500 : Infinity)
const focusScale = Math.min(
  1.55 * ui,
  (w - 22) / (mobile ? 660 : 1060),
  Math.max(145, h - (mobile ? 264 : 280 * ui)) / 550
)
~~~

Map and detail views have independent fit scales. Browser zoom remains available.

## Routing and animation

The stable numeric IDs index geometry, copy and branch data. Edges are directed for signals. Contact is excluded from spatial navigation and opens directly. The tour order is a separate array. Direction buttons choose the nearest destination per dominant axis with an extra penalty for perpendicular distance.

| Mechanism | Timing |
|---|---|
| Section transition | 830 ms to enter, 640–1180 ms between sections by path length and 560 ms to return. Join both spokes through Profile into a single timed path for every section pair. Profile itself uses one spoke. Contact and reduced motion skip travel. |
| Tour dwell | 9 seconds per guided section |
| Edge pulse | 6.4 seconds divided by weight 1, 2 or 3 |
| Skill pulse | 2.4 seconds per highlighted edge |
| Contact handshake | Three four-second packets per 12-second loop |
| Landscape | 3 seconds per decision, 940 ms travel or final fade |

Navigation uses the full overview SVG. Sample the selected curve once into 65 synchronized Web Animations keyframes for the board transform, stroke and signal. The view follows slightly behind the signal. Between focused sections both endpoints use focusScale, so only the translation changes. The final transform is also the resting background transform. Zoom only on entry from the overview or return to the map. Manual pan and zoom stay disabled. The minimap labels use a fixed grid to avoid resizing. The graph uses native buttons and links, and the minimap uses keyboard-focusable SVG groups.

## Extending the graph

1. Reserve a stable ID. Append new entries to sections and node geometry in the same order. Changing the tour alone should never renumber nodes.
2. Add content to the relevant branch, using shared facts where available. Choose an icon, a compact label, focused heading and accessible hint.
3. Add cubic control points to `handles` for the new Profile spoke. Add related section pairs to `relationships` for hover and keyboard focus. Update the map if required.
4. Assign the new route variable in both themes. Review contrast, collision with adjacent labels and tab order.
5. If the number of stops changes, update the tour counter, Home condition, previous/next handling and automation. The current design assumes seven guided stops, ending at Experience.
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

## Personal interests

Off duty is an optional spoke above the profile. Keep it outside the seven tour stops. Add a record to `interests` in `src/data/atlasCopy.js` with a short label, title and detail. Keep at least one entry. The branch groups entries five at a time. Available icon keys are `knight`, `puzzle`, `film`, `science` and `moon`. Omit the icon for a star.


## Skills layout

The desktop columns share a vertical midpoint of 265 canvas units. Below 850 CSS pixels, the four layers run down the canvas. Keep the half-widths for desktop and half-heights for mobile in `radii` in sync with the node dimensions in `atlasDetails.css`. The SVG uses those offsets to draw only the visible part of each link. Test hover, keyboard focus and tap on a tool to check all three incoming signals and both destinations.
