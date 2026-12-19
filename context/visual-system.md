# Visual system

A quiet dotted workspace supports a luminous, top-down brain. The silhouette should register before the individual edges. The name is the strongest type, Experience is the largest secondary node, and Contact sits below the introduction on wide screens and in the footer on compact screens. Keep the surrounding controls visually secondary.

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
| 9 | Side quests | #c5b4fc | #c5b4fc | #7353a1 |

| Element | Charcoal | Light |
|---|---|---|
| Canvas / dots | #23262b / #393e46 | #f4f8fa / #c8d6df |
| Main text / secondary | #eef5ff / #bdc6cf | #172f40 / #485e70 |
| Controls / borders | #2b2f36 / #454c55 | #ffffffef / #c1d1dc |
| Signal glow | #9af4dd | #006b61 |
| Minimap fill / outline / links | #323c45 / #566775 / #7b909e | #ebf2f5 / #98b0bf / #7995a6 |

Dark is the initial theme. The header sun or moon toggles it. The connected H favicon follows the saved theme, mint on charcoal in dark mode and charcoal on mint in light mode. Store the choice under `hari-mind-theme` in localStorage. Color complements text, icons, geometric shapes, active rings and keyboard focus. Transparent plot hit areas must never cover the numbered points.

## Type and scale

Geist handles body copy, metadata and controls. Manrope handles headings, name and node labels. Both load through the Google Fonts link in atlas.html. Keep a system fallback. Monospace appears sparingly in packet labels.

These are desktop design values before scaling. A graph unit becomes a CSS pixel only at layout scale 1. The controls have a separate viewport scale.

| Element | Size and treatment |
|---|---|
| Compact header name | 18 px, Manrope, bold |
| Center | 760 × 540 rounded hexagon, 86-unit name at 700 weight, 43-unit role, 39-unit link |
| Regular overview node | 180-unit frame, 76-unit icon, 54-unit label |
| Experience | 214-unit octagon, 96-unit icon, 59-unit label |
| Focused view | 640 × 520 units, typically 36-unit heading, 16-unit caption, 17-unit body |
| Landscape | 576-unit plot width, 64-unit description row, five controls and playback |
| Tour bar | 14 px labels, 17 px icons, lower right, with playback next to the primary action |
| Direction controls | 16 px text and 44 px minimum height on desktop. Center Shift and its arrow together in a keycap. Stack the shortcut below the destination when side space is tight. |
| Expanded minimap | 178 px wide, 34 px heading, 136 px drawing. Compact layout uses 144, 28 and 82 px |

## Composition and motion

- Preserve the breathing room around the center and the clear path to Contact. Resize the graph and controls independently. Reserve the lower edge for the tour.
- Use rounded squares for learning, diamonds for creative work, a larger octagon for Experience and an upright rounded hexagon of similar size for Side quests. The profile has a wide hexagonal frame with left, right and bottom connection points. In the detail views, use rounded project squares, diamond credentials and original employer logos. Selection changes the outline, glow and reading area. Keep focused descriptions on the graph.
- Stable header and bottom controls frame the map. Place Back to map at top left, the theme switch at top right, minimap below it and tour controls above the footer divider at bottom right and the attribution centered underneath. Compact layouts rearrange these controls.
- Keep Trivandrum beneath the name and role on both homepages. Mark the Google Maps link with a pin, dotted underline and outward arrow. Show the Malayalam line and emoji together beside the link, or below it on narrow screens, without a background panel. Leave the location out of both footers.
- Keep a faint network behind focused sections. Zoom in on entry and follow the signal at a constant scale between sections. Zoom out only on return to the map. Keep primary paths visible at rest and reveal secondary lines for the active relationship. Avoid constant motion on every path.
- Follow the signal through the overview graph. Fade surrounding labels first and keep the selected node visible as the detail starts to appear during the final 38% of the initial zoom. Skip travel and fades for reduced motion. The reader controls playback. Do not move the reading area as descriptions change.

[atlas.css](../src/atlas.css) contains the live rules. Scope component styles narrowly. A previous selector for all aside SVGs shrank the loss plot to the toolbar icon size.

## Detail views

Use the theme variables in [atlasDetails.css](../src/atlasDetails.css) for additional section visuals. Charcoal and daylight share the same structure. The surface, type, stroke and accent colors change together.

- The skill diagram spans 820 × 520 canvas units on desktop. Center the four columns on a common horizontal axis. Place each foundation label beside its mint circle. Blue rounded rectangles represent tools and a lilac ring marks Collaboration. Use matching arrow buttons for Projects and Experience. On portrait phones, the 640-unit-wide diagram grows from 740 to 900 units tall. Distribute extra height between layers and route the connectors through the gaps between tool columns. Keep the selected icon, label and explanation in a fixed row below the diagram.
- Skills paths use mint from Foundations to Tools, blue from Tools to Collaboration and violet from Collaboration to Projects and Experience. Inactive paths retain their layer color at lower opacity.
- In Projects, show each technology as a blue tag in a centered list below the explanation. Wrap the list between tags on narrow screens.
- Contact uses one horizontal line and three sequential packets. The current packet opens at the center, holds and travels on. Center the packet code and arrow above the message. Omit the repeated protocol row and playback control. Present Email, GitHub and LinkedIn in three equal cards with centered icons and labels.
- The loss landscape uses seven contour fills from coral through violet and blue to mint at the minimum. Match the checkpoint and control accents and give the descent line strong contrast in both themes.
- University uses a graduation cap, a neural symbol and a trophy. On entry the entire trophy circle spins once, changes to a ribbonless silver medal and catches a passing highlight. The medal stays visible and shines again on every second signal arrival. Reduced motion shows the medal immediately without the shine. Keep the rank in the detail text.


## Contact entry

Pair a filled mint Get in touch button with an outlined Résumé link of equal height. Keep the three unboxed social links below. Use Manrope 700 for the action and Geist 500 for the links. Compact screens group Contact and Résumé above the footer divider. With reduced motion, show the three messages as a static conversation between the endpoints.

## Map annotation

Use Kalam 400 for the map note. On wide screens break the line after “built,” and tilt the note one degree. On portrait phones balance the text below the brain and point the arrow upward. In mobile landscape place the note in the left column and point the looping arrow toward the brain on the right. Keep the greeting, name and role in Geist and Manrope. Reserve two lines for the typewriter plus a gap before the note so the contact actions stay in place as phrases change. On wide screens the looping arrow fills the space after the first line and points to the left hemisphere. Show only spokes and the cortical mesh at rest. On hover or focus, highlight related spokes and run the signal through Profile. Never draw a shortcut between outer nodes.

## Detail selection

In light mode the active outline and soft glow follow the node shape. Keep the surrounding hit area transparent and employer logos on white. Arrange the six Side quests in a wheel around a moon. Use a thicker outer arc and an accent outline for the selected sector. On wide screens, place details in the wider left column and the wheel on the right. Fit covers to the available height, keep all five games in one selectable row, and keep the details below the wheel on portrait phones. Use poster art for Screen time and round channel avatars for YouTube.

Use the regular map camera and focused graph behind Side quests. Fade the reader and wheel in together at the end of the zoom. Tint the wheel rings with the selected interest’s accent.

Keep the My watch history heading and category controls in place when the poster grid changes. Mark the selected category with a solid fill and the movie collection with a lighter outline and count. Align the posters with the left edge of the featured cover. Keep gaps close to one text line’s font size and let the images fill their columns. Give landscape stills a separate row below the portrait artwork. The movie and game favourites pair a cover with a personal note. Keep the GIF still by default under reduced motion.

Place the YouTube meme directly below the introduction, before the channel list. Give each channel its own row. Align category headings with the first channel in each group on wide screens and move them above the links on narrow screens.

Keep the Gaming reaction below the introduction and leave room under the covers for a stable selection note. Give the reaction image and Malayalam caption more space in Chess, Puzzles and Sleep. Stack them on narrow screens, with the Chess.com link below the caption.

Place the Side quests shortcut below the social row with extra breathing room. Use a lavender crescent with two mint stars. On hover or keyboard focus, the stars twinkle once in sequence and a hand-drawn underline appears. Keep it still for reduced motion and use the moon icon in compact layouts.
