# User stories and acceptance checks

These are review criteria. They do not indicate that a browser test has passed.

| Visitor goal | Expected behavior |
|---|---|
| As a recruiter, I want to identify Hari immediately. | The greeting or compact header identifies Hari. Show his name and role in the overview and reserve profile focus for the five questions. Résumé sits beside Get in touch, and GitHub remains in the social links. There is no duplicate centered page title. |
| As a technical interviewer, I want to understand his judgment. | Open the center. The loss landscape walks through five decisions. A single explanation stays visible for at least three seconds at each stop. A visitor can pause, inspect a step or resume. |
| As a hiring manager, I want to read the most recent job first. | Open Experience. The current portfolio entry is selected. Company, role, dates and concrete work are visible. Previous roles are individual nodes with company logos. |
| As an engineer, I want to know what Hari built. | Each project has an icon, name, period, purpose, individual contribution and stack. Hover, focus or tap changes the reading area without opening another page. |
| As a visitor, I want to see how the skills relate. | The Skills node expands into fundamentals, tools, Collaboration and two paths to Projects and Experience. Pulses are visible before selection. Selecting a tool highlights all its incoming edges and its downstream path. |
| As a reviewer, I want to check a qualification. | School and University use stages. Focusing the distinction reveals the silver medal. Certifications show the issuer, exact credential and original verification link. Mentoring includes the ACM role and its context. |
| As a collaborator, I want to reach Hari. | The full Get in touch heading opens Contact. Email, LinkedIn and GitHub work directly from the row below it. Compact screens put Contact in the footer. Follow the packet exchange, open email, copy the address, or choose GitHub, LinkedIn or Chess.com. Copy failure opens the email client. |
| As a visitor with little time, I want a guided route. | Start tour and Play both open Profile first, then School. Start tour advances manually. Play starts timed travel. Pause stops progression. Projects leads through Profile to Experience, the last stop. Home returns to the overview. |
| As a visitor who gets disoriented, I want a clear way back. | The minimap highlights the current stop. Hovering another point changes its label without resizing the map. The top-left Back to map control and Escape return to the full view. |
| As a phone or keyboard user, I want the same information. | No essential detail requires hover alone. A tap or focused node reveals details. Long labels fit. Controls remain clear of content and browser edges. |
| As a visitor sensitive to motion or glare, I want control. | Light and dark themes are selectable. Theme choice persists when storage is available. Reduced motion skips section fades and suppresses ambient signals. The loss plot offers direct step selection. |

## Interaction reference

- Select a node to open its section. The map stays stationary on wheel and drag. Contact has no nearby direction controls.
- Arrow keys follow nearby destinations when available. Otherwise right or down advances, and left or up goes back. Space advances from the canvas. A focused button handles its own activation.
- The minimap previews destinations. Its central point opens Profile. Use Back to map at the top left for the overview. The × inside the minimap collapses just the map.
- Automatic and manual touring share one ordered list. The graph also permits direct jumps. Pan, manual controls and branch exploration should leave the visitor in control.

## Review cases

1. From Overview, open Projects directly, inspect all five entries, visit Experience and return with Escape.
2. Move between the shortest and longest minimap labels. Check the bounds, indicator, pointer target and absence of a duplicate native tooltip.
3. Let the loss plot complete a loop. Inspect checkpoint 04 in both themes. The pointer target must remain transparent. Check the text, labels, runner and controls independently.
4. Check the playback controls sit above the divider with the attribution centered below it. Open Contact and confirm that the minimap, tour and direction controls are absent.
5. Review desktop at 1366 × 768 and 1920 × 1080, a large display, a narrow phone around 390 × 844 and a short landscape viewport. Check both themes, keyboard focus, touch, reduced motion and browser zoom.

## Personal interests

As a visitor, I can open Off duty above Hari’s profile and explore his interests by hover, focus or tap. I can return to the overview or start the professional tour.

Keep only the theme switch in the upper-right header. Visitors can reach Hari’s Chess.com profile from Contact or the Chess detail in Off duty. Both links use `identity.chess` in `src/data/atlasCopy.js`.
