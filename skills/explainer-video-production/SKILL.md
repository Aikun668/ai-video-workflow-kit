---
name: explainer-video-production
description: Use when producing or revising animated explainer-video scenes from a visual script and fixed narration/audio timeline, especially when assets need classification, animation must follow the script, or key-frame visual errors must be caught before delivery.
---

# Explainer Video Production

Use this skill for science explainers and similar scripted videos where the intended visual states matter as much as timing. The audio timeline is an input constraint, not a finishing step.

## Workflow

1. Before implementation, read [asset-classification.md](references/asset-classification.md). Produce a per-Scene material decision list before using assets.
2. Read [scene-construction.md](references/scene-construction.md). Select a layout template, then lock the required static states, including the main visual, guidance layer, subtitle layout, scale, and clearance. Record a motion contract for every transition before implementing it.
3. Read [frame-verification.md](references/frame-verification.md). Select, capture, and inspect the required golden frames before advancing or delivering.

## Non-negotiable gates

- Do not treat a visual reference as reusable content.
- Do not start scripted motion until the required static states have passed review.
- Do not add a major animation the visual script does not define.
- Give every static state one clear primary visual focus, one guidance unit, and at most two supporting markers. Reduce or defer all remaining competing information rather than showing it at equal weight.
- Select a defined layout template, or record an approved custom composition, before placing Scene content. Readability and hierarchy take priority over symmetry or decoration; a layout that does not pass geometry and visual review is not ready for animation or delivery.
- Before Stage 2, record the transition family, continuity object or focus target, timing tier, and reason for every transition. Do not default to a full-screen fade or hard cut when adjacent states have a visual or conceptual relationship.
- A successful render is not an accepted Scene. Required golden frames must pass their checks.
- After two failed fixes for the same golden frame, stop and ask the user to decide; do not make a third speculative fix.

## Quick reference

| Need | Read |
| --- | --- |
| Decide whether an asset is final, inspirational, or free to generate | `asset-classification.md` |
| Select a template, lock states, choose motion contracts, and implement transitions | `scene-construction.md` |
| Catch overlap, clearance, scale, hierarchy, text, interaction, and transition errors | `frame-verification.md` |

## Common mistakes

- Treating “similar to this screenshot” as permission to copy its text, people, or business content.
- Treating the validated first frame as the only state worth checking.
- Decorating a Scene with unrequested motion instead of implementing the motion in the script.
- Treating every title, label, arrow, subtitle, and conclusion as equally important.
- Treating a similar Scene as permission to freely rearrange its explanation column or shrink the main visual until it merely fits.
- Treating a render that has no obvious clipping as proof that its layout is readable and non-overlapping.
- Treating a full-screen fade or hard cut as the default answer to a related pair of scenes.
- Delivering after a render completes without reviewing the selected screenshots.
