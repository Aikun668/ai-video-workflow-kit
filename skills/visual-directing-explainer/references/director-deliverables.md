# Director Deliverables

Use the smallest deliverable that answers the request. Keep statements about the audience's experience and visual purpose; omit implementation instructions.

## Scene Review

```text
Scene: <ID and narration range>
Verdict: KEEP | MINOR FIX | REDESIGN

Current visual job: <what the viewer currently understands or feels>
Expected job: <what this narration needs>
Mode fit: <REAL / EVIDENCE / EXPLAIN and why>
Finding: <one decisive issue or confirmation>
Direction: <least invasive visual change; no code or layout instructions>
Reason for verdict: <why this is sufficient, or why a small fix cannot solve it>
```

Use `KEEP` when the narration, focus, and viewing rhythm already work. Use `MINOR FIX` when one visual decision can be corrected without changing the Scene's visual premise. Use `REDESIGN` only when the premise itself prevents the intended understanding; do not use it merely to chase a different taste.

## Visual Pass

Split the narration into meaningful Beats, normally 3–8 seconds. A Beat may be longer when the audience must read evidence or absorb a real image.

| Beat | Time / narration anchor | Narrative job | Primary mode | Primary focus and visual action | Material or evidence status | Hold / relation to next Beat |
| --- | --- | --- | --- | --- | --- | --- |
| B01 | `00:00–00:05` / `<words>` | `<job>` | `REAL` | `<one focus>` | `provided / needed / unavailable` | `<what must be understood before change>` |

After the table, add a **sequence audit**:

- Repeated mode or visual world: identify only repetitions that reduce attention or blur meaning; repetition can be deliberate.
- UI/card concentration: identify stretches that feel like presentation rather than observation, proof, or explanation.
- Evidence integrity: identify claims needing supplied evidence or a different framing.
- Reading time: identify facts or real visuals that need a stable hold instead of another transition.

Offer alternatives as options. Never use the audit to force a `REAL → EXPLAIN → EVIDENCE` pattern.

## Production Handoff

Write this only after the user approves the relevant Visual Pass rows.

```text
Approved Beat: <ID>
Audience outcome: <what must become clear or felt>
Primary mode and focus: <mode>; <focus>
Inputs: <provided materials>; <needed or unavailable materials>
Key states:
- K0 <opening readable state and narration anchor>
- K1 <first meaningful change>
- K2 <core understanding / evidence state>
- K3 <conclusion or ready-to-exit state, if needed>
Relationship to next Beat: <continuity, comparison, focus shift, or deliberate pause>
Narrative constraints: <claims, reading order, or facts that must not change>
```

The handoff gives Production a creative target, not a technical specification. Production selects assets within its classification rules, locks layouts and states, implements motion, and performs acceptance checks.

## Common mistakes

- Treating a polished card/UI scene as automatically appropriate for every line of narration.
- Calling something `EVIDENCE` when no source is supplied; mark the material need instead.
- Redesigning a Scene over a stylistic preference when `MINOR FIX` would preserve working structure.
- Turning a mode audit into a mandatory visual rotation.
- Filling narration gaps with new animation instead of holding the readable state.
- Passing pixel, timing, or QA instructions across the Director/Production boundary.
