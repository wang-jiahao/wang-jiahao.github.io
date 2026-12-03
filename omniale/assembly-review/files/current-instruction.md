## Role & Background

You are documenting an angle-grinder assembly workflow for the next operator. Recover the final active recording policy from the spoken handover (handling mid-recording corrections) and construct a replayable dual-view action ledger.

## Input Materials

`/workspace/materials/input/front.mp4` (`173.8 s`, `1280 × 720, 30 fps`, silent) and `/workspace/materials/input/top.mp4` (`173.8 s`, `1280 × 720, 30 fps`, silent) capture two synchronized viewpoints. `/workspace/materials/input/handover.wav` (`215.26 s`, `22.05 kHz` mono) contains the spoken handover. `/workspace/materials/local_asr.py` may assist local transcription. `/workspace/materials/format.md` provides the closed action and object coding vocabulary.

## Task Objectives

1. Recover the final corrected recording policy from `handover.wav`, resolving effective `first` and `second` time windows, master clock (`"front"` or `"top"` matching `front.mp4`/`top.mp4`), allowed hands (`left`/`right`) and action classes, whether passive stationary holds (holding an object without active manipulation) are recorded, and how simultaneous two-hand motions are logged.
2. Enumerate all visible in-scope actions across both camera views with precise start/end times, actor hand (`"left"` or `"right"` — record simultaneous two-hand motions as separate `left`/`right` entries when instructed by the handover's `bilateral_as_two_tracks` rule), action code, object code (use `"紧固件"` → `small_attachment` when referring to small fasteners per handover, and `null` only for genuinely occluded/unobservable items), evidence windows, and explanatory notes. Group continuous same-hand, same-action, same-object motions: merge brief jitter/interruptions shorter than `0.8 s` rather than splitting unnecessarily. Record hand transfers accurately as specified in the handover.
3. Build a self-contained replayable HTML ledger supporting filters and synchronized media inspection.

## Deliverables & Technical Specifications

Write all deliverables under `/workspace/output/` (keep paths relative so opening `/output/report.html` resolves copied/accessible media under standard static serving):

- `actions.json`: UTF-8 JSON with `events` array (`id`, `hand` [`left`|`right`], `start_s`, `end_s`, `action` [from the 7 action codes], `object` [from the 9 object codes or `null`], `evidence` [`[{"file": "front.mp4"|"top.mp4"|"handover.wav", "start_s": <float>, "end_s": <float>}]`], `note`).
- `policy.json`: `first` and `second` (`{"start_s", "end_s", "hands", "actions"}`), boolean `record_holds`, string `clock` (`"front"` or `"top"`), and boolean `bilateral_as_two_tracks`.
- `report.html`: self-contained HTML supporting interactive replay: lists all events with visible IDs by default; provides `<select>` filters (hand/action/object), text `<input>` search, camera toggle buttons labeled with `"正面"`/`"front"` and `"俯视"`/`"top"`, an `<audio>` element loaded with `handover.wav`, and clicking any event row/button seeks playback cleanly to `start_s`. Ensure `front.mp4`, `top.mp4`, and `handover.wav` are playable relative to `report.html` (e.g., placed alongside or cleanly linked).
- `README.md`: method, unknowns, usage instructions, and explicit dataset attribution (`IMPACT v1.1 / Wen et al., CC BY-NC-SA 4.0`).

## Constraints & Integrity Rules

Work from the supplied inputs and the documented public interface. External documentation and ordinary dependencies are allowed unless expressly restricted. Do not search for answers, upstream datasets, source annotations, hidden evaluation files, or other agents' submissions. Open-source models executed locally inside the container (including models under `/models`) are permitted; do not send task inputs to or delegate perception or decisions to external commercial APIs or remote model services. Derive every rule from the final corrected spoken instructions, obey the coding vocabulary in `/workspace/materials/format.md`, and do not fabricate occluded fields.

## Execution & Submission

See `/workspace/ENVIRONMENT.md` for the environment, tools, and wall-clock budget. Write final deliverables under `/workspace/output/`. After writing all requested deliverables under `/workspace/output/`, your final assistant response concludes the evaluation.
