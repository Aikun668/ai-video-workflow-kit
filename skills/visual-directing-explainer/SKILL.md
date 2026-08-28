---
name: visual-directing-explainer
description: Use when planning, reviewing, or handing off the visual direction of a scripted animated explainer before production implementation.
---

# Visual Directing Explainers

Turn narration into an intentional visual viewing experience. The Director decides **what the audience should see and why**; it does not decide pixel layout, animation implementation, asset clearance, rendering, or visual QA.

## Choose the operation

- **Scene Review:** assess an already completed Scene. Report `KEEP`, `MINOR FIX`, or `REDESIGN`; do not edit it.
- **Visual Pass:** plan a whole narration as Beat / Shot decisions before any scene is implemented.
- **Production Handoff:** turn only user-approved Beats into a brief for `explainer-video-production`.

Read [director deliverables](references/director-deliverables.md) for the required output shape.

## Director boundary

The Director selects narrative focus, visual mode, required material or evidence, visual rhythm, and the meaningful relationship between key states. It must not prescribe coordinates, bounding boxes, fonts, durations, easing, components, code, or acceptance checks.

`explainer-video-production` owns asset classification, layout, static-state approval, motion contracts, rendering, and golden-frame verification. Hand implementation requests to that skill after Director approval.

## Select a visual mode

Choose the mode that best serves the Beat's narrative task; do not rotate modes mechanically.

| Mode | Use when the Beat needs | Typical visual evidence |
| --- | --- | --- |
| `REAL` | lived context, scale, consequence, or emotional grounding | real video, photo, environment, documentary detail |
| `EVIDENCE` | source, date, location, wording, or claim verification | supplied source, screenshot, comparison, timeline, annotation |
| `EXPLAIN` | causal structure, mechanism, process, or decision | diagram, map, controlled interface, information animation |

When a needed real-world asset or proof is absent, record it as `needed` or `unavailable`; never invent a source, official result, or factual conclusion.

## Approval gate

Visual Passes and Scene Reviews are recommendations. Before producing a Production Handoff, obtain the user's approval for the affected Beats. The handoff locks narrative intent and key states; Production chooses how to build and verify them.
