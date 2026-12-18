# S Hari Sankar’s interactive portfolio

Project context for S Hari Sankar’s interactive engineering portfolio. Start here when editing the preview or handing it to a new designer or developer.

## Brief

Help a visitor understand what Hari builds, which decisions he makes, and where his experience comes from. The opening screen is a complete, top-down map of a brain. The map stays still until a selection triggers a guided move along the graph. A visitor can inspect the work in any order or take a seven-stop tour without dragging.

**Identity** — S Hari Sankar and Backend & AI Engineer lead the introduction and identify the browser tab. The overview has no logo or wordmark. The center opens From problem to release.

**Audience** — Hiring managers need role, experience and résumé access. Engineers need specific technical contributions. Collaborators need contact details. Each should have a short path from the first screen.

**Two entry points** — The conventional site at `/` stays independent. The preview lives at `/atlas.html` on `preview/hari-mind`, based on `master`. Do not link from the conventional site or publish the experiment without the owner's direction. The preview has a noindex directive. Anyone who can reach the URL can still open it. Restrict access at the host before a private external review.

## Reading order

| File | Use it for |
|---|---|
| [User stories](user-stories.md) | Visitor goals, interaction details and review scenarios |
| [Mind maps](mind-maps.md) | Spatial layout, semantic relationships and guided tour |
| [Writing](writing.md) | Tone, evidence, examples and current section names |
| [Visual system](visual-system.md) | Colors, typography, sizing and motion |
| [Implementation](implementation.md) | Frameworks, files, responsive sizing, extension guide and release checks |

## Decisions worth preserving

- Keep the full silhouette legible. At rest, only primary paths and the fine brain structure are visible. Secondary relationships appear on demand.
- Learning sits on the left. Projects, mentoring and certifications sit on the right. Experience is the larger lower-center node. Contact sits below the introduction. This grouping is a visual convention.
- Open content in place. Use the loss surface, neural network, learning paths, project branches and packet exchange as working explanations. Avoid popups and a stack of generic cards.
- Make the graph useful with minimal effort. Support direct selection, automatic tour playback, a compact minimap, keyboard navigation and touch.
- Preserve light and charcoal themes, user-controlled playback, and the separate main portfolio.

## Reuse

For a new session, read this folder, then inspect the live sources linked below. The owner currently runs the app, build and tests locally. Keep code edits and review separate from execution unless that preference changes.

The [shared facts](../src/data/portfolio.js) and [preview copy](../src/data/atlasCopy.js) are the live sources for public content. Keep contact details there to avoid stale copies. This context folder is project documentation and is outside the site's public asset directory. If behavior changes, update the relevant guide in the same change.
