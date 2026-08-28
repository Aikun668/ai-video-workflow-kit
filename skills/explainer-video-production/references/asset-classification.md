# Asset Classification

## Purpose

Classify every material by the creative freedom it gives the agent. This is not a quality ranking. It prevents a final asset from being redrawn and a visual reference from being copied as content.

## Before a Scene begins

Read the visual script, audio timeline, available assets, and user instructions. Produce a material decision list containing the asset, its class, Scene purpose, timing, and allowed operations. Explicit user instructions override automatic classification.

## Classes

| Class | Meaning | Agent may do | Agent must not do |
| --- | --- | --- | --- |
| Locked | Approved, stable final asset: phone shells, brand elements, final UI, real media, approved illustrations | Position, scale, crop, show/hide, and time-based animation | Redraw, replace, imitate, distort, or redesign it |
| Visual reference | Image used to guide the look, not to supply scene content | Extract layout, hierarchy, spacing, placement, palette, lighting, texture, and rendering style | Copy its text, people, avatars, group names, dates, logos, or business content unless the user explicitly asks |
| Free generation | Non-critical supporting visual: grids, particles, arrows, decorative lines, auxiliary lighting | Generate within the Scene style | Compete with the core message or override locked assets |

For visual references, user-specified features take priority. Use the reference only for unspecified visual choices, while preserving the video’s existing style.

## Unclear materials

Ask the user to classify an unclear material before using it. If work must continue before an answer is available, treat it as a visual reference: extract style only and do not use its content as a final asset.

## Canva extraction

Canva is an asset-production tool, not an asset class. Use it only when the user explicitly asks to extract, isolate, or recreate a component from a reference image, such as an icon, sticker, button, or motion-graphic element.

Place the result in a locked-asset candidate area and show it to the user. It becomes a locked asset only after the user approves it. If the user rejects it, recreate or delete it as directed.
