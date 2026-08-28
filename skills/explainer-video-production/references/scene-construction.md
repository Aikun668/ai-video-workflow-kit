# Scene Construction

## Purpose

Build a Scene in two stages so the first visual design cannot drift while animation is added. The narration/audio timeline is fixed before visual work begins and remains the timing constraint throughout both stages.

Layout decisions follow this priority: **readability, information hierarchy, compositional balance, then decoration**. A module that merely fits but cannot be read is not correctly laid out.

## Layout system: choose a template first

Do not freely arrange each Scene. Before placing content, choose the template that matches its primary visual job. User-supplied composition or an approved visual reference can override the default template, but record that choice before layout.

| Template | Use for | Required layout contract |
| --- | --- | --- |
| A — narrative column + single main visual | A phone, website, screenshot, evidence image, or other single demonstration object | Narrative column on the left, main visual on the right, subtitles at the bottom |
| B — central card grid + supporting explanation | Parallel news, short-video, group-chat, comment, or other multi-source comparison | Use a deliberate grid in the centre; place one concise guidance unit outside the grid; do not let cards float or squeeze each other |
| C — centred object + annotations | One enlarged message, evidence point, key screenshot detail, or interaction target | Keep the object centred; place annotations in surrounding free space without covering required object content |
| D — approved custom composition | A user-approved composition that does not fit A–C | Record its source, canvas, and layout contract before Stage 1; all hierarchy, budget, safety, scale, and review rules still apply |

For Template A in a 1920×1080 horizontal Scene, use a stable narrative column unless the approved composition says otherwise:

- x: 80–120 px; y: 120–180 px; width: 420–520 px; maximum height: 420–500 px.
- When present, internal order is: meta label (`S001` / segment topic), title, supporting explanation, then local conclusion or note. A simple evidence state does not need every slot; a local conclusion or note is optional and counts as one supporting marker when present.
- Similar Template-A Scenes keep this placement and hierarchy; they are different content in one layout family, not unrelated free layouts.

Template B may treat the entire grid as one composite main visual, but exactly one card must receive the highest visual weight; the other two to four cards are subordinate. Its card budget is **one main card plus two to four supporting cards**; more than five visual content blocks must be split into later states or Scenes. The guidance-layer budget remains separate: one guidance unit and at most two standalone markers.

Classify a card by its primary viewer task. A card whose job is to inspect an original source or evidence is a visual content card. A card whose job is to explain, warn, conclude, or direct action is a supporting marker. A mixed card counts once by its recorded primary task; if that task is not explicit, treat it as a supporting marker rather than using it to evade the marker budget.

## Main-visual scale

Use these ranges as readable starting constraints, not rigid visual targets. A user-approved visual reference or a specified canvas may override them. If a key detail becomes unreadable within the range, crop, zoom, or split the state rather than shrinking the entire visual.

| Canvas and main visual | Recommended scale |
| --- | --- |
| 1920×1080 horizontal — vertical phone | Height 68%–86% of canvas; width 20%–30% |
| 1920×1080 horizontal — webpage, browser, or platform screenshot | Width 36%–52%; height 28%–46% |
| 1080×1920 vertical — vertical phone | Height 42%–58%; preserve the source phone aspect ratio rather than applying an independent width range |
| 1080×1920 vertical — webpage, card, or screenshot | Width 74%–90%; prefer vertical stacking over a heavy left/right split |

## Safe display area, clearance, and illegal overlap

Unless the user or distribution platform supplies a stricter safe-area profile, use these baseline safe display insets: 1920×1080 uses 80 px left/right and 64 px top/bottom; 1080×1920 uses 48 px left/right and 96 px top/bottom. Record the resulting safe-area rectangle in every static-state layout record.

Before implementation, identify bounding boxes for the narrative column, main visual, cards/popups/tags, subtitle area, meta area, and conclusion/CTA area that occur in the static state. Record them for every locked static state as its layout contract and check them again before delivery. When an arrow is present, record its text box, path, and target area; its path and head must not cross subtitles, required content, or another arrow in a way that obscures reading.

Unless the visual script explicitly requires an overlay, the following are illegal: text covering required main-visual content; cards covering one another’s key information; a main visual covering narrative copy; a popup covering a required screenshot detail; subtitles covering the primary subject; any module leaving the safe display area; or modules crowding each other until reading order is unclear. An explicitly scripted overlay remains invalid if it hides required content.

Use at least 24 px between small modules, 32 px between large modules, 48 px between a narrative column and main visual, and 32 px between the subtitle area and content above it. These values apply to the declared bounding boxes at locked static states.

## Information-layer layout

Before locking a static state, define three visual roles:

- **Main visual:** what the viewer should look at first.
- **Guidance layer:** why it matters or where to look, using a title, keyword, local conclusion, action cue, arrow, highlight, or label.
- **Subtitle layer:** the current narration, placed in the bottom safe area when the moment has narration.

Every Scene needs a clear guidance decision, but not every moment needs an extra paragraph of text. A guidance signal may be text, a label, or a visual pointer; non-narrated moments do not need an empty subtitle.

Use the following hierarchy and layout contract:

| Role | Default placement | Content limit |
| --- | --- | --- |
| Main visual | Centre or right side | One primary focus |
| Guidance layer | Upper-left, left side, or nearby unused space | One guidance unit and at most two supporting markers |
| Subtitle layer | Bottom safe area | Current narration, normally no more than two lines |

Use short copy. A segment title is normally 4–12 Chinese characters; a supporting explanation is one idea in no more than two lines; labels are shorter still. Guidance copy should express the current topic, key evidence, local conclusion, or action cue—not generic filler such as “look here.”

Treat the title and its supporting explanation as one guidance unit. When a title/description would add no value, one functional arrow, label, or highlight may instead be designated as the guidance unit; record that designation so it is not counted twice as a marker. Every other separate keyword tag, arrow note, warning card, conclusion card, or label counts as one supporting marker, regardless of its visual category. The subtitle does not count as a supporting marker.

If the requested labels, notes, or cards exceed this budget, keep the most important message and at most two markers; defer the rest to a later state. Do not make text smaller or treat different categories as a way to bypass the budget. This remains true when the user asks to show every item at once.

## Stage 1: lock key static states

Use the visual script and material decision list to create the Scene’s static states. The first frame is mandatory because it was established at the start of Scene construction. Add another static state whenever a meaningful visual state changes, such as a message completing its entrance, a popup appearing, a card changing, or a new main subject replacing another.

Confirm for each state:

- selected template, correct materials, copy, proportions, layout, layering, placement, and declared bounding boxes;
- safe-area rectangle, required text minimum size, and the smallest evidence detail that must remain readable at a 100% output preview;
- main-visual scale is within the applicable readable range, or an explicit visual-script reason records why it is not;
- required modules meet clearance rules and any intentional overlay leaves required content visible;
- one identifiable primary focus, with guidance and subtitles subordinate to it;
- which elements remain still;
- what the state should look like at its exact time in the audio timeline.

Do not begin Stage 2 until these states pass review.

## Motion language: connect approved states

Motion is **restrained, smooth, continuous, and information-driven**. It must explain why one approved state becomes the next, not turn each Scene into an independent presentation slide.

Before Stage 2, create a motion contract for every transition between approved static states. The visual script must first state the allowed relationship: continue the focal object, reorganise existing evidence, enter a detail of the current visual, introduce a new focus in a stated direction, or make a deliberate pause. The contract then maps that stated relationship to a transition family; it may specify objects, paths, timing, easing, and crop, but must not invent a relationship, narrative event, asset, claim, or information layer.

Record: source and target state; stated relationship; transition family; shared object or focus target when applicable; exact start and end frame; duration; narration word/beat anchor; timing tier; any allowed overlay/crop; and the reason if duration departs from its tier. For staggered content, also record item order and each item’s start frame.

Choose the first applicable family:

1. **Shared element:** the same message, phone, image, webpage, or keyword is the relevant evidence or focal object in both states. Move, scale, or reposition that existing object rather than destroying and recreating it. Do not select this family merely because a background, shell, or incidental UI is shared.
2. **Re-layout:** the same evidence or content fragments are reorganised into the next information structure.
3. **Camera push / crop:** the next point is a region or detail inside the current screenshot, image, or page. Move/scale the view, then highlight the target if needed.
4. **Directional slide + scale:** the next state is a new focus with a clear directional relationship but no reusable object.
5. **Fade or hard cut:** only when no meaningful visual *or conceptual* continuity can be expressed, or the script requires a deliberate pause. Record why the other families do not apply. A deliberate pause also records its audio anchor, held state, hold duration, and cut frame; never use it as the default.

For new cards, phones, webpages, and titles, use a combined entry rather than opacity alone: translate 24–80 px, scale 0.96–0.99 to 1, and opacity 0 to 1. A main visual may temporarily be below its normal readable scale only during a recorded pre-focus entry phase, while it is not expected to convey required evidence; its first readable/focal frame must meet the recorded scale and evidence requirements. Overshoot, if used, is at most 4 px or 1% of the moved dimension, whichever is smaller, and may not breach safety, clearance, or required-content rules. Avoid obvious bounce, mechanical linear motion, or entertainment-style spring effects.

At 30 fps, use these timing tiers unless the audio or visual script requires another value: Micro (labels/keywords) 6–10 frames; Normal (titles/cards) 12–18; Major (phone/webpage/re-layout) 20–30. Scale the duration proportionally for other frame rates. Use a smooth ease-out such as `Easing.bezier(0.16, 1, 0.3, 1)` as the normal default; a high-damping spring may provide only light natural settling.

When multiple information items are introduced, use staggered reveal: normally 4–7 frames between items, with earlier items retaining or making room for later ones. Do not make several items appear at once merely because they exist in the final layout. At every intermediate frame, retain at most one guidance unit and two readable supporting markers; an outgoing marker must exit, merge into its successor, or become unreadable before an incoming replacement becomes readable.

When a screenshot, news page, or website is the main visual, record the target evidence area. Do not leave a full page small and static when the narration depends on one detail: use a camera push/crop, highlight, dimming, or frame to direct attention without adding a competing message. Each independently readable highlight, frame, or target indicator counts as the guidance unit or a supporting marker; full-frame dimming that serves one already-counted target does not count separately.

For Re-layout, list a source-to-target object mapping for every moving item: retain, exit, enter, split, merge, or crop. Re-layout only interpolates between two already locked and accepted endpoints; it never changes either endpoint. Any new endpoint layout returns to Stage 1 for locking and review.

A subtitle-only update follows the fixed narration timeline and is not a main-visual transition: record its start/end frames, text, maximum lines, safe-area box, and subtitle animation if any. It does not require a motion contract unless the main visual or guidance layer also changes.

## Stage 2: execute motion contracts

Stage 2 implements the recorded motion contracts between approved static states. It does not invent a second animation design.

For every motion contract, preserve the approved start and end states and align it to the fixed audio timeline. Do not change validated endpoint materials, copy, scale, layout, or layer order merely to make an animation work. Intermediate motion may interpolate only what the recorded contract allows, must remain inside the safe display area, must meet the same applicable clearance thresholds, and must not obscure required subtitles, evidence, or guidance.

Guidance-layer elements may use restrained Remotion-native micro-motion—such as a fade-in, short directional entrance, or keyword highlight—to make the current point legible. These are functional cues, not new narrative events: they must not compete with the main visual or introduce unrequested major motion.

If the script does not establish a relationship between two states, use the recorded Fade/hard-cut fallback or ask the user to specify it. V1.3 does not require elaborate micro-animation, special effects, or transitions.
