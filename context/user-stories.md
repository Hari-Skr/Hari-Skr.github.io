# User stories and acceptance checks

These are review criteria. They do not indicate that a browser test has passed.

| Visitor goal | Expected behavior |
|---|---|
| As a recruiter, I want to identify Hari immediately. | The central node shows name and role. Résumé and GitHub are available in the header. There is no duplicate centered page title. |
| As a technical interviewer, I want to understand his judgment. | Open the center. The loss landscape walks through five decisions. A single explanation stays visible for at least three seconds at each stop. A visitor can pause, inspect a step or resume. |
| As a hiring manager, I want to read the most recent job first. | Open Experience. The current portfolio entry is selected. Company, role, dates and concrete work are visible. Previous roles are individual nodes with company logos. |
| As an engineer, I want to know what Hari built. | Each project has an icon, name, period, purpose, individual contribution and stack. Hover, focus or tap changes the reading area without opening another page. |
| As a visitor, I want to see how the skills relate. | The Skills node expands into fundamentals, tools and a connection to Experience. Pulses are visible before selection. Selecting a tool highlights all its incoming edges and its downstream path. |
| As a reviewer, I want to check a qualification. | School and University use stages. Certifications show the issuer, exact credential and original verification link. Mentoring includes the ACM role and its context. |
| As a collaborator, I want to reach Hari. | Contact sits below Experience. Follow the packet exchange, open email, copy the address, or choose GitHub, LinkedIn or the résumé. Copy failure opens the email client. |
| As a visitor with little time, I want a guided route. | Start tour advances manually. Play starts timed travel. Pause stops progression. Projects precedes Experience. Contact is last. Home returns to the overview. |
| As a visitor who gets disoriented, I want a clear way back. | The minimap highlights the current stop. Hovering another point changes its label without resizing the map. The top-left Back to overview control and Escape return to the full view. |
| As a phone or keyboard user, I want the same information. | No essential detail requires hover alone. A tap or focused node reveals details. Long labels fit. Controls remain clear of content and browser edges. |
| As a visitor sensitive to motion or glare, I want control. | Light and dark themes are selectable. Theme choice persists when storage is available. Reduced motion skips camera flights and suppresses ambient signals. The loss plot offers direct step selection. |

## Interaction reference

- Drag or use the wheel to pan the map. The page itself stays fixed. Plus and minus change graph zoom. The framing icon restores the overview.
- Arrow keys follow nearby destinations when available. Otherwise right or down advances, and left or up goes back. Space advances from the canvas. A focused button handles its own activation.
- The minimap previews destinations. Its central point opens Profile. Use Back to overview at the top left for the overview. The × inside the minimap collapses just the map.
- Automatic and manual touring share one ordered list. The graph also permits direct jumps. Pan, manual controls and branch exploration should leave the visitor in control.

## Review cases

1. From Overview, open Projects directly, inspect all five entries, visit Experience and return with Escape.
2. Move between the shortest and longest minimap labels. Check the bounds, indicator, pointer target and absence of a duplicate native tooltip.
3. Let the loss plot complete a loop. Inspect checkpoint 04 in both themes. The pointer target must remain transparent. Check the text, labels, runner and controls independently.
4. Zoom once from home. Check the gap between Contact and the tour dock. Pan back to a node and reset.
5. Review desktop at 1366 × 768 and 1920 × 1080, a large display, a narrow phone around 390 × 844 and a short landscape viewport. Check both themes, keyboard focus, touch, reduced motion and browser zoom.
