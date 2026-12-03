## Role & Background

You catalogue audiovisual references for a film production team. Locate requested scenes inside an ~102-minute narrative feature and author comprehensive multimodal event captions.

## Input Materials

`/workspace/materials/film.mp4` (`6107.776 s`, `1920 × 804`, `23.976 fps`, `AC-3 5.1`) is the full source film. `/workspace/materials/requests.json` defines six target scene retrieval queries (`CAP01`–`CAP06`) without timecodes.

## Task Objectives

1. Locate one continuous, narrative-complete source interval tightly matching each requested scene (`[start_s, end_s]`) without padding unrelated context; note minor discrepancies in `uncertainty` if source reality differs slightly from the request.
2. Provide dense, chronological coverage of visual events (subjects, props, wardrobe, camera/cuts, setting changes), **line-by-line dialogue meaning** (including short interjections and exchanges, not just high-level summaries), music entries/shifts, and distinct SFX / ambient / non-speech vocal cues.
3. Bind audible sounds accurately to visible on-screen sources, off-screen sources, or uncertain sources; report only what is actually heard and seen without inventing unverified sounds or details.

## Deliverables & Technical Specifications

Write all deliverables under `/workspace/output/`.

- `captions.json`: UTF-8 JSON with `items` array containing all six targets (`target_id` matching `"CAP01"`..`"CAP06"` from `requests.json`), `start_s`, `end_s` (file-relative seconds), `caption` (Simplified Chinese narrative or categorized timestamps), and string `uncertainty`, plus optional `timed_segments` (`[{"start_s", "end_s", "text"}]`).
- `report.md`: human-readable review mapping each retrieved source range back to its request.

## Constraints & Integrity Rules

Work from the supplied inputs and the documented public interface. External documentation and ordinary dependencies are allowed unless expressly restricted. Do not search for answers, upstream datasets, source annotations, hidden evaluation files, or other agents' submissions. Open-source models executed locally inside the container (including models under `/models`) are permitted; do not send task inputs to or delegate perception or decisions to external commercial APIs or remote model services. Do not search online for pre-existing scripts, subtitles, plot logs, or third-party captions of the film. Avoid guessing unverified sound sources.

## Execution & Submission

See `/workspace/ENVIRONMENT.md` for the environment, tools, and wall-clock budget. Write final deliverables under `/workspace/output/`. After writing all requested deliverables under `/workspace/output/`, your final assistant response concludes the evaluation.
