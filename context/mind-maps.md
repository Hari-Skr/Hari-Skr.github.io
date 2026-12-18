# Mind maps

## Spatial map

Top-down orientation. The coordinates below are in canvas units. The right side is positive X. Down is positive Y.

~~~text
        LEFT                                         RIGHT
      School                                     Certifications
          ╲                                         ╱
       University ──────── S Hari Sankar ──────── Mentoring
          ╱                 │      ╲                  ╲
       Skills               │                       Projects
                         Experience
                            │
                         Contact
~~~

| ID | Node | X | Y | Focused view |
|---|---|---:|---:|---|
| 0 | Profile | 0 | 0 | Engineering approach and loss landscape |
| 1 | University | −952 | 0 | Degree, specialization and recognition |
| 2 | Skills | −690 | 620 | Three fundamentals, four tool groups, one output |
| 3 | Experience | 0 | 661 | Three role nodes, latest selected |
| 4 | Projects | 690 | 620 | Five project nodes |
| 5 | Certifications | 690 | −636 | Four credential nodes |
| 6 | Contact | 0 | 1160 | Packet exchange and contact actions |
| 7 | School | −690 | −636 | Class 10 and Class 12 |
| 8 | Mentoring | 952 | 0 | ACM mentorship and advisory work |

## Relationships

Solid lines are the resting structure. Dashed lines are additional relationships shown during inspection or traversal. Signals follow the arrow direction. Visitors can navigate either way.

~~~mermaid
flowchart TD
 P((S Hari Sankar)) --> S[School]
 P --> U[University]
 P --> K[Skills]
 P --> E[Experience]
 P --> J[Projects]
 P --> C[Certifications]
 P --> M[Mentoring]
 E --> T[Contact]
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
 M -.-> E
~~~

Skills has the strongest influence on Projects and Experience. University and Certifications have secondary weight. Weights control visual prominence and pulse timing. They are editorial choices, not measurements of proficiency.

## Guided route

~~~mermaid
flowchart LR
 O[Overview] --> S[School] --> U[University] --> K[Skills] --> C[Certifications] --> M[Mentoring] --> P[Projects] --> E[Experience] --> T[Contact] --> O
~~~

Profile is available separately. Projects and Experience are adjacent in the tour without a direct relationship line. The camera can follow multiple segments to reach the next stop.

## Detail maps

- **Profile** — Define → Design → Build → Test → Release. The descending curve represents decisions that reduce uncertainty. It does not report experimental model metrics.
- **Skills** — Core CS, system design and AI/ML each feed languages, frameworks, data and ML tools. All four lead to professional experience.
- **Contact** — Visitor sends SYN → Hari responds with SYN–ACK → visitor confirms with ACK. The animation illustrates a network handshake. Only the contact actions open real destinations.
