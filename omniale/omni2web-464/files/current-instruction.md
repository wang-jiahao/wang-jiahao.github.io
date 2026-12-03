## Role & Background

You are a web editor implementing a client revision from a narrated screen recording. The client sometimes points without naming the element and may revise or undo an earlier instruction.

## Input Materials

- `/workspace/materials/input/request.mp4` contains the original screen recording (174.476 seconds, 2160 × 1080, 30 fps, AAC stereo).
- `/workspace/materials/input/source.html` is the complete page before edits.
- `/workspace/materials/input/images/` contains offline copies of existing source images for visual inspection only.
- `/workspace/materials/tools/asr.py` is a local transcription helper. A transcript is not supplied.

## Task Objectives

1. Align the spoken request with the cursor and page state at the same moment to identify each target.
2. Apply the requested changes and resolve each later revision or undo according to final intent.
3. Preserve unrelated content, styles, scripts, and structure. Check the edited page in Chromium, including affected interactive states.

## Deliverables & Technical Specifications

Write the complete edited page to `/workspace/output/edited.html`. Submit a directly openable HTML page, with functioning assets and interactions. Diffs, snippets, and explanatory annotations inside the HTML are not the deliverable.

Keep original remote image URLs intact unless the spoken recording explicitly requests replacing an image asset; use `/workspace/materials/input/images/` only for visual inspection. If the client explicitly requests a new local replacement asset, place it under `/workspace/output/assets/` and reference it relative to `edited.html`. Preserve unrelated global or responsive `@media` CSS rules unless explicitly instructed otherwise (you may add scoped CSS rules if needed to fulfill an explicit client request without breaking existing responsive rules).

## Constraints & Integrity Rules

Work from the recording and supplied HTML. External documentation and ordinary dependencies are allowed. Fetch new image assets only when requested by the client. Do not search for the source page, task, dataset, previous solution, or reference annotations. Open-source models executed locally inside the container (including models under `/models`) are permitted; do not send task inputs to or delegate perception or decisions to external commercial APIs or remote model services.

## Execution & Submission

See `/workspace/ENVIRONMENT.md` for the environment, tools, and wall-clock budget. Write final deliverables under `/workspace/output/`. After writing all requested deliverables under `/workspace/output/`, your final assistant response concludes the evaluation.
