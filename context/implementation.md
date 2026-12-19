# Implementation and maintenance

## Stack

The project uses React 19, React DOM 19, Vite 7 with the React plugin, and Lucide React icons. The repository also includes Tailwind CSS 4 and Anime.js 3. The graph uses its own CSS, HTML buttons, inline SVG, SVG motion, CSS animations and requestAnimationFrame. Its canvas is a transformed DOM scene. No graph library, WebGL runtime or backend is required.

| File | Responsibility |
|---|---|
| [atlas.html](../atlas.html) | Preview document, metadata, fonts and mount point |
| [vite.config.js](../vite.config.js) | Multi-page build with index.html and atlas.html |
| [src/atlas.jsx](../src/atlas.jsx) | Node positions, cubic paths, hemisphere fields, tour, minimap and controls |
| [src/AtlasMapCache.jsx](../src/AtlasMapCache.jsx) | Mobile map images for zooms and travel between sections |
| [src/AtlasBranches.jsx](../src/AtlasBranches.jsx) | Education stages, project and job nodes, credentials, mentoring and contact |
| [src/AtlasNodeShape.jsx](../src/AtlasNodeShape.jsx) | Centered SVG outlines for the profile, learning, creative, career and Side quests nodes |
| [src/AtlasSideQuests.jsx](../src/AtlasSideQuests.jsx) and [src/atlasQuests.css](../src/atlasQuests.css) | Interest navigation, grouped libraries and channel links |
| [src/AtlasSkills.jsx](../src/AtlasSkills.jsx) | Skill graph, active paths, Collaboration and linked destinations |
| [src/atlasDetails.css](../src/atlasDetails.css) | Theme materials, packet exchange, skill signals and medal |
| [src/AtlasLandscape.jsx](../src/AtlasLandscape.jsx) | Preview-specific contour geometry, checkpoints and playback |
| [src/atlas.css](../src/atlas.css) | Responsive layout, palette, states, motion and both themes |
| [src/data/atlasCopy.js](../src/data/atlasCopy.js) | Adapter for Atlas JSON |
| [src/data/portfolio.js](../src/data/portfolio.js) | Adapter for shared JSON |

The main site's HeroLossLandscape, LinearLayerStage and Footer informed the contour plot, skills layers and handshake. The preview adapts these ideas independently. Preserve the existing main page and its styles when making preview-only changes.

## Coordinate system

The canvas origin is the profile. Node coordinates are listed in [mind-maps.md](mind-maps.md). The board fits the available space on load and resize. Overview centers on (−760, 174) with the side introduction and (0, 174) otherwise to leave room for the contact path. Detail views retain the graph behind the selected section at 20% opacity. Contact sits outside the graph. Profile focus and Overview both use ID 0, with the loss flag distinguishing them.

At entry to `/atlas.html`, `overviewLayout` selects the mobile or desktop view using viewport width w and height h in CSS pixels. Resizing updates the same Atlas instance. The portrait layout reserves space for a note below the map. Mobile landscape uses a left column for the note and centers the map at 65.5% of the viewport width.

~~~js
const landscape = w > h && (w < 850 || (w <= 1024 && h <= 540))
const mobile = w < 850 || landscape
const ui = Math.max(1, Math.min(w / 1760, h / 1020))
const { fit, homeX, homeY } = overviewLayout(w, h, ui)
const focusScale = Math.min(
  1.55 * ui,
  (w - 22) / (mobile ? 660 : 1060),
  Math.max(145, h - (mobile ? 264 : 280 * ui)) / 550
)
~~~

Map and detail views have independent fit scales. Browser zoom remains available.

## Routing and animation

The stable numeric IDs index geometry, copy and branch data. Edges are directed for signals. Contact and the completion screen open directly. Side quests uses the same map zoom as Profile and the other nodes. It has no connecting path and stays outside directional navigation. The tour order is a separate array. Direction buttons choose the nearest destination per dominant axis with an extra penalty for perpendicular distance.

| Mechanism | Timing |
|---|---|
| Section transition | 830 ms to enter, 260 ms for Shift + arrow jumps, 640–1180 ms for other trips between sections by path length and 560 ms to return. Join both spokes through Profile into a single timed path for every section pair. Profile itself uses one spoke. Side quests zooms from the overview or the completion screen and returns to the overview. Reduced motion skips travel. |
| Standalone pages | Fade the outgoing view over 320 ms on entry or return. The completion screen animates the tour markers. Changing a wheel selection reveals its contents over 260 ms. |
| Theme switch | Reveal the new palette from top to bottom over 380 ms, including the viewport controls. Pause moving map signals through both snapshots and coalesce repeated clicks into the latest requested palette. |
| Tour dwell | 9 seconds per guided section |
| Edge pulse | 6.4 seconds divided by weight 1, 2 or 3 |
| Skill pulse | 2.4 seconds per highlighted edge |
| Contact handshake | Three four-second packets per 12-second loop |
| Landscape | 3 seconds per decision, 940 ms travel or final fade |

Navigation uses 65 synchronized Web Animations keyframes. Entry and return interpolate the logarithm of the scale while the selected node moves directly between its overview position and the detail anchor. Between sections the signal follows the exact SVG path at constant map scale. The camera averages nearby samples to soften sharp turns through Profile. The route cache stores graph coordinates keyed by the SVG path, so changes to the viewport only require new screen transforms. Each trip keeps its original start time.

Standalone pages and the theme switch use the document View Transition API. React commits the change between snapshots. Browsers without this API still show the wheel and completion screen entrances and switch palettes immediately. Reduced motion skips both the snapshots and entrance animations.

The route signal has its own SVG. The live SVG and mobile cache share the same 2640 × 2112 view box. The main SVG pauses its ambient pulses during travel and while a section is open. The incoming detail fades in during the last part of the move and stays inert until arrival. Manual pan and zoom stay disabled. The minimap labels use a fixed grid to avoid resizing. The graph uses native buttons and links, and the minimap uses keyboard-focusable SVG groups.

### Mobile rendering

The host serves the same `/atlas.html` and React bundle to all screen sizes. On mobile, Atlas prepares two images as their respective views become idle. Entry and return use the overview. Travel between sections uses the focused map, which has subtler color fields, solid wires and node markers. The two 1440 × 1152 pixel buffers together use about 13 MiB before browser overhead. Labels, the route signal and controls stay separate.

Atlas selects the layer at the start of each trip and restores the live SVG on arrival. If an image is unavailable or still decoding, the SVG stays visible. Losing the canvas context also restores the SVG. Switching themes discards both images. Rotating between mobile layouts reuses the images because the camera handles placement and scaling. The images stay in browser memory.

## Extending the graph

1. Reserve a stable ID. Append new entries to sections and node geometry in the same order. Changing the tour alone should never renumber nodes.
2. Add content to the relevant branch, using shared facts where available. Choose an icon, a compact label, focused heading and accessible hint.
3. Add cubic control points to `handles` for the new Profile spoke. Add related section pairs to `relationships` for hover and keyboard focus. Update the map if required.
4. Assign the new route variable in both themes. Review contrast, collision with adjacent labels and tab order.
5. If the number of stops changes, update the tour counter, Finish tour condition, previous/next handling and automation. The current design has eight guided stops. After Experience, manual and automatic playback open the same completion screen with choices for Side quests and Contact.
6. Update the maps, copy inventory and review cases. Recheck the original page and the preview independently.

## Local commands

The owner runs these from the repository root. Only use the commands needed for the current review.

~~~sh
npm run v2
npm run lint
npm run build
npm run preview:v2
~~~

Both `v2` and `preview:v2` open `/atlas.html` and allow access over the local network. Run `npm run build` again after edits to refresh the production preview.

Before sharing, verify both build entries, check the [review cases](user-stories.md), confirm public claims and links, and configure access control for the intended audience. Keep this folder out of public assets.

## Personal interests

Side quests is a standalone node above Profile. It has no spoke, minimap entry or tour controls. [AtlasSideQuests.jsx](../src/AtlasSideQuests.jsx) builds the wheel from [interests.json](../src/content/atlas/interests.json) and opens the first entry, Chess. Each interest has a label, title, icon and optional detail. Screen time uses a library of titles, YouTube uses channel groups and Chess gets its profile URL from the identity file. See the [library guide](../src/content/README.md#side-quests-library) for adding titles. The reader scrolls independently on wide screens. On portrait phones the wheel and reader scroll together.


## Skills layout

The desktop columns center around 251 canvas units. Each foundation connects at its icon, with its label to the left inside the same button. Landscape phones use the horizontal diagram. In portrait, `mobileSkillsLayout` fits Skills between the minimap and bottom controls. The minimap starts collapsed in Skills below 700 px of viewport height unless the visitor has chosen its state. Keep `radii` and `toolHalfWidth` in sync with the node dimensions in `atlasDetails.css`. The SVG and controls use the same row positions from `compactPositions`.
