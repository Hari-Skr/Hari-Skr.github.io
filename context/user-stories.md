# User stories and acceptance checks

These are review criteria. They do not indicate that a browser test has passed.

| Visitor goal | Expected behavior |
|---|---|
| As a recruiter, I want to identify Hari immediately. | The greeting or compact header identifies Hari. Show his name and role in the overview and reserve profile focus for the five questions. Résumé sits beside Get in touch, and GitHub remains in the social links. There is no duplicate centered page title. |
| As a technical interviewer, I want to understand his judgment. | Open the center. The loss landscape walks through five decisions. A single explanation stays visible for at least three seconds at each stop. A visitor can pause, inspect a step or resume. |
| As a hiring manager, I want to read the most recent job first. | Open Experience. The current portfolio entry is selected. Company, role, dates and concrete work are visible. Previous roles are individual nodes with company logos. |
| As an engineer, I want to know what Hari built. | Each project has an icon, name, period, purpose, individual contribution and stack. Hover, focus or tap changes the reading area without opening another page. |
| As a visitor, I want to see how the skills relate. | The Skills node expands into fundamentals, tools, Collaboration and two paths to Projects and Experience. Pulses are visible before selection. Selecting a tool highlights all its incoming edges and its downstream path. |
| As a reviewer, I want to check a qualification. | School and University use stages. The silver medal appears as University opens. Selecting Academic distinction reveals the rank. Certifications show the issuer, exact credential and original verification link. Mentoring includes the ACM role and its context. |
| As a collaborator, I want to reach Hari. | The full Get in touch heading opens Contact. Email, LinkedIn and GitHub work directly from the row below it. Compact screens put Contact in the footer. Follow the packet exchange, open email, copy the address, or choose GitHub or LinkedIn. Copy failure opens the email client. |
| As a visitor with little time, I want a guided route. | Start tour and Play both open Profile first, then School. Start tour advances manually. Play starts timed travel. Pause stops progression. Projects leads through Profile to Experience, the last stop. Finish tour opens a choice of Side quests or Contact. Automatic playback stops on that screen. Back to map returns to the overview. |
| As a visitor who gets disoriented, I want a clear way back. | The minimap highlights the current stop. Hovering another point changes its label without resizing the map. The top-left Back to map control and Escape return to the full view. |
| As a phone or keyboard user, I want the same information. | No essential detail requires hover alone. A tap or focused node reveals details. Long labels fit. Controls remain clear of content and browser edges. |
| As a visitor sensitive to motion or glare, I want control. | Light and dark themes are selectable. Theme choice persists when storage is available. Reduced motion skips section fades and suppresses ambient signals. The loss plot offers direct step selection. |

## Interaction reference

- Select a node to open its section. The map stays stationary on wheel and drag. Contact has no nearby direction controls.
- Right or Down advances the tour. Left or Up goes to the previous stop. Hold Shift with an arrow key to open the nearby destination shown for that direction. Start tour shows a Space shortcut. Press Space from the canvas to open Profile and press it again at each stop to advance. A focused button handles its own activation.
- The minimap previews destinations. Press Enter or Space to open the focused point. Its central point opens Profile. Use Back to map at the top left for the overview. The × inside the minimap collapses just the map.
- Automatic and manual touring share one ordered list. The graph also permits direct jumps. Pan, manual controls and branch exploration should leave the visitor in control.

## Review cases

1. From Overview, open Projects directly, inspect all five entries, visit Experience and return with Escape.
2. Move between the shortest and longest minimap labels. Check the bounds, indicator, pointer target and absence of a duplicate native tooltip.
3. Let the loss plot complete a loop. Inspect checkpoint 04 in both themes. The pointer target must remain transparent. Check the text, labels, runner and controls independently.
4. Check the playback controls sit above the divider with the attribution centered below it. Open Contact and confirm that the minimap, tour and direction controls are absent.
5. Review desktop at 1366 × 768 and 1920 × 1080, a large display, a narrow phone around 390 × 844 and a short landscape viewport. Check both themes, keyboard focus, touch, reduced motion and browser zoom.
6. On a phone, open Profile and Projects separately from the overview. Change the viewport height during the first zoom. The camera should keep moving forward and the detail should appear before the camera stops. Return to the map and check that the ambient signals resume.
7. On a phone, move from Projects to Experience and back, first immediately after entry and then after a pause. Check for blank frames or changes in the background wires. The signal should pass through Profile and the camera should settle at the selected node. Repeat after changing themes and rotating the phone.
8. From Profile, press Right to open School and Left to return to Profile. Hold Shift and quickly press Down, Right, Up to reach Mentoring via Experience and Projects. Escape during the sequence clears pending navigation and returns to the map.
9. In Skills, select a foundation to trace all six outgoing paths. Select a tool to trace its four inputs and its path through Collaboration to both destinations. Hover, focus or tap Collaboration and check that all 24 paths from Foundations to Tools light up along with the remaining eight connections.
10. On a portrait phone, select Cloud & containers, expand and collapse the minimap, then rotate to landscape. The selection should persist. Check the gaps between the tool rows, the connector endpoints and the clearance above the navigation controls.

## Personal interests

As a visitor, I can open Side quests above Hari’s profile or follow “Where my evenings go” from the introduction. The map zooms into Side quests with Chess selected. I can browse the six interests on a wheel by hover, focus or tap. Enter or Space on an interest moves focus to its details. I can open YouTube channels, switch between Movies, Anime and Series in Screen time, and return to the overview. The professional tour controls stay on the map.

I can switch between film collections without losing the featured favourite. Series separates comedy from drama and sci-fi. Movies includes Mollywood and Bollywood. Each tab remembers its last selection. I can stop and replay the Anime reaction GIF. With reduced motion enabled, I see a still image until I choose to play it. Gaming puts a reaction under the opening joke. I can hover, focus or tap any of the five covers to read its note.

I can find Malayalam reactions in YouTube, Chess, Gaming, Puzzles and Sleep. Hovering over Trivandrum or focusing it with the keyboard reveals the Malayalam joke on either homepage. Escape dismisses it. Activating the link opens the city in Google Maps in a new tab.

Keep only the theme switch in the upper-right header. Chess in Side quests opens Hari’s Chess.com profile in a new tab using `identity.chess` in `src/content/atlas/identity.json`.
