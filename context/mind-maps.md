# Mind maps

## Spatial map

Top-down orientation. The coordinates below are in canvas units. The right side is positive X. Down is positive Y.

~~~text
        LEFT                                         RIGHT
      School             Side quests             Certifications
          ╲                                         ╱
       University ──────── S Hari Sankar ──────── Mentoring
          ╱                 │      ╲                  ╲
       Skills               │                       Projects
                         Experience
~~~

| ID | Node | X | Y | Focused view |
|---|---|---:|---:|---|
| 0 | Profile | 0 | 0 | From problem to release and loss landscape |
| 1 | University | −952 | 0 | Degree, specialization and recognition |
| 2 | Skills | −690 | 620 | Four foundations, six tool groups, Collaboration and two destinations |
| 3 | Experience | 0 | 661 | Three role nodes, latest selected |
| 4 | Projects | 690 | 620 | Five project nodes |
| 5 | Certifications | 690 | −636 | Four credential nodes |
| 6 | Contact | −2000 | 720 | Detail view only. Open from the introduction or compact footer. |
| 7 | School | −690 | −636 | Class 10 and Class 12 |
| 8 | Mentoring | 952 | 0 | ACM mentorship and advisory work |
| 9 | Side quests | 0 | −723 | Personal interests |

## Relationships

Solid lines are the resting structure. Dashed lines are additional relationships shown during inspection or traversal. Signals follow the arrow direction. Visitors can navigate either way.

~~~mermaid
flowchart TD
 P((S Hari Sankar)) --> S[School]
 H[Side quests]
 P --> U[University]
 P --> K[Skills]
 P --> E[Experience]
 P --> J[Projects]
 P --> C[Certifications]
 P --> M[Mentoring]
 Intro[Introduction] --> T[Contact]
 S -.-> U
 U -.-> K
 U -.-> E
 U -.-> C
 U -.-> M
 U -.-> J
 K -.-> E
 K -.-> J
 C -.-> E
 C -.-> J
 J -.-> E
 M -.-> E
~~~

Skills has the strongest influence on Projects and Experience. University and Certifications have secondary weight. Weights control visual prominence and pulse timing. They are editorial choices, not measurements of proficiency.

## Guided route

~~~mermaid
flowchart LR
 O[Overview] --> F[Profile] --> S[School] --> U[University] --> K[Skills] --> C[Certifications] --> M[Mentoring] --> P[Projects] --> E[Experience] --> Q{Where to next?}
 Q --> H[Side quests]
 Q --> T[Contact]
~~~

Profile opens the tour. After Experience, the tour stops at a choice between Side quests and Contact. Side quests zooms in from its independent node, the introduction or the final choice. It opens on Chess. Travel between professional nodes passes through Profile. Dotted arrows in the relationship diagram describe associations that light up both spokes on hover or focus.

## Detail maps

- **Profile** — Define → Design → Build → Test → Release. The descending curve represents decisions that reduce uncertainty. It does not report experimental model metrics.
- **Skills** — Each foundation connects to all six tool groups. Each group connects to Collaboration, which branches to Projects and Experience.
- **Contact** — Visitor sends SYN → Hari responds with SYN–ACK → visitor confirms with ACK. The three packets share a single horizontal connection, pausing at its midpoint in sequence. Only the contact actions open real destinations.
