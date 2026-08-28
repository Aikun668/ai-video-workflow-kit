# AI Video Workflow Kit

[简体中文](README.md)

Turn narration and a voiceover timeline into visual planning, directorial decisions, and a production handoff.

```text
Narration and timeline
  → visual storyboard
  → Director review and approval
  → Production implementation and verification
```

![Workflow demo](assets/demo/workflow-demo.gif)

The demo shows the finished preview only; the workflow still relies on storyboard planning, Director approval, and Production verification.

## Contents

| Resource | Purpose |
| --- | --- |
| [Visual storyboard prompt (English)](prompts/visual-storyboard-en.md) | Turns narration into a shot-level storyboard without creating media. |
| [视觉编排提示词（中文）](prompts/visual-storyboard-zh-CN.md) | Chinese version of the planning prompt. |
| [`visual-directing-explainer`](skills/visual-directing-explainer/) | Chooses REAL, EVIDENCE, or EXPLAIN and produces Reviews, Visual Passes, or Production Handoffs. |
| [`explainer-video-production`](skills/explainer-video-production/) | Handles asset classification, layout, locked states, constrained motion, and verification. |

## Quick start

1. Download or clone this repository, then install the required Codex skills with the commands below.
2. Use the storyboard prompt with narration and a real voiceover/subtitle timeline. Its table is a planning draft for the Director, not an implementation instruction.
3. Use `$visual-directing-explainer` to make a Visual Pass or review an existing scene. Approve direction before implementation.
4. For `$explainer-video-production`, provide the approved Production Handoff, the exact Beat/Scene time range from the storyboard or final audio, and the available assets. Production then handles asset classification, layout, motion, and verification.

Director decides what the audience should see and why. Production decides how to build and validate it.

## Installing Codex skills

Copy the needed folders into the local Codex skills directory. Example for Windows PowerShell:

```powershell
Copy-Item -Recurse -Force .\skills\visual-directing-explainer "$env:USERPROFILE\.codex\skills\"
Copy-Item -Recurse -Force .\skills\explainer-video-production "$env:USERPROFILE\.codex\skills\"
```

After restarting or refreshing Codex, invoke them with `$visual-directing-explainer` or `$explainer-video-production`.

## Boundaries

- Do not treat real media, screenshots, UI, brands, or people as freely reusable reference content.
- Mark unavailable evidence or assets as needed; do not invent sources or facts.
- Do not publish private projects, audio, direct messages, account information, or unlicensed assets.
- Check `git status` before every public commit so temporary exports, screenshots, and project files are not staged accidentally.
- This workflow does not replace fact-checking, rights clearance, privacy compliance, or platform review.

## Version and contributions

Current release: `v0.1.0`. Contributions are welcome through Issues. Use fictional examples or material that is already cleared for public use; never submit private project assets.

## License

This project is licensed under [CC BY 4.0](LICENSE). You may share, adapt, and use it commercially with appropriate attribution and an indication of changes.
