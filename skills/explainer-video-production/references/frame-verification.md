# Golden-Frame Verification

## Purpose

Rendering successfully does not prove that the Scene is visually correct. Golden-frame verification turns the important visual states into explicit pass/fail checks with a bounded repair loop.

## Select golden frames

Derive the verification list from the visual script and fixed audio timeline. Include:

- the first frame of every Scene, even though it was set during Stage 1;
- every key static state from Scene construction;
- user-critical interaction states, such as a pointer resting on a particular button;
- important states immediately before an exit or transition.
- for every Shared element, Re-layout, Camera push/crop, or Directional slide + scale transition: one midpoint frame, in addition to the approved start and end states.
- for every Fade: the frame with the greatest simultaneous readability or overlap risk of outgoing and incoming content. A hard cut has no intermediate frame.
- for non-linear motion: the frame of maximum displacement, scale, overlap risk, or overshoot when it differs from the midpoint.

Do not capture every frame. Capture the moments whose failure would make the Scene misleading, visually broken, or hard to correct later.

## Verification record

For each golden frame, record its ID, exact timestamp or frame, expected visual state, selected layout template (or approved custom composition), safe-area rectangle, relevant component bounding boxes, minimum clearances, and checks. For transition frames, also record the motion-contract family, stated relationship, continuity object or focus target, expected movement direction, exact start/end/duration, narration anchor, timing tier, and any allowed overlay/crop. Record any arrow text box, path, and target area.

```text
F03 | 00:17.0 | Forwarding popup is fully visible
- The approved locked popup asset is used.
- Position, scale, and layering are correct.
- Text is not clipped; elements do not overlap incorrectly.
- The pointer has not appeared early.
```

## Review

Capture the selected frame and inspect it against its verification record. Run both checks below; passing one does not replace the other.

- Specification checks: correct locked asset, required text, timing, clipping, unintended overlap, and out-of-bounds placement.
- Geometry checks: at the golden frame, component bounding boxes are inside the recorded safe display area; non-overlay modules meet their minimum clearance; required main-visual scale is within its readable range when it is focal or carries required evidence; arrow paths and heads avoid subtitles and required content; and any scripted overlay leaves required content visible.
- Information-layer checks: the expected main visual named in the record is identifiable at a glance; exactly one recorded guidance unit and no more than two supporting markers are present; concise, relevant copy where text is used; subtitles, labels, and arrows do not cover the main visual or each other. For programmatic checks, an identified guidance unit or marker counts as readable when opacity is at least 0.5, at least 80% of its declared box is visible, and its required text/graphic meets the recorded minimum size; record stable IDs for these elements.
- Visual checks: natural proportions, clean composition, readable type hierarchy, a stable template-consistent explanation area, required text at or above the recorded minimum size, required evidence detail readable at a 100% output preview, and consistency with the visual script. A frame that is technically inside bounds but makes its evidence too small or its reading order unclear fails this check.
- Transition checks: the recorded continuity object persists or the recorded focus shift is legible; a Re-layout matches its source-to-target object mapping; the motion direction supports the narration; no required object disappears and is silently recreated; all sampled transition frames stay inside the safe area, meet dynamic clearance, preserve the information budget, and do not cover subtitles/evidence/guidance; and a fade or hard cut has its recorded no-continuity or deliberate-pause reason.

For code-rendered scenes with layout coordinates, run a programmatic frame sweep across every frame of each transition for safe-area, collision/clearance, arrow-path, and information-budget checks. For other workflows, calculate the closest-approach frame for every pair of potentially colliding modules, or sample every transition frame when that calculation is unavailable; capture the midpoint plus each identified risk frame. The visual review of those frames remains required in either case.

A Scene may advance or be delivered only after every required golden frame passes.

## Repair loop and stop condition

When a frame fails, state the specific failure, make a focused repair, and recapture the same frame. Do not treat a successful render as a pass.

After two failed fixes for the same golden frame, or for the same transition root cause found by frame sweep, stop. Group related failing frames under that transition and root cause rather than treating them as unlimited independent failures. Report the frame(s) or transition, expected state, observed problem, and the two attempted fixes. Ask the user to choose the next direction rather than making a third speculative change.
