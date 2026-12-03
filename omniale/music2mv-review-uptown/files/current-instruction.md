## Role & Background

You are a pre-release music video QC reviewer. Inspect the complete video `Uptown Funk` and its source soundtrack, detect all reproducible audio, visual, and audio-visual defects, and recommend targeted fixes.

## Input Materials

`/workspace/materials/media/mv_uptown.mp4` (270.458 s, 1280 × 720, 24 fps, AAC 44.1 kHz stereo) is the review video and `/workspace/materials/media/mv_uptown.m4a` is the extracted audio stream. `/workspace/materials/CHECKLIST.md` defines the audit dimensions.

## Task Objectives

1. Audit **audio–visual synchrony & lip/beat coupling** (`audio_visual`), **pure audio anomalies** (`editing_technical` / `audio_visual`: audible technical or signal anomalies — see `A1` in `CHECKLIST.md`), **human/contact/object fidelity** (`structure_contact`, `continuity`, `text`, `theme_mood`), and editing artifacts.
2. Anchor every confirmed finding in tight, independent source-time intervals matching the actual defect boundaries, stating both audible sound behavior and visible frame evidence. Test strongest plausible normal explanations (intentional montage, rapid cuts, stylization, vocal ad-libs/rubato, backing music, occlusion) before marking a defect.
3. Group occurrences sharing a single root cause into one check with multiple `intervals` rather than splitting frame-by-frame. Report only reproducible defects backed by observable audio and visual evidence in `checks`; place genuinely ambiguous items separately inside `uncertain_observations`.

## Deliverables & Technical Specifications

Write all deliverables under `/workspace/output/`.

- `review.json`: UTF-8 JSON containing `checks` and `uncertain_observations` arrays.
  - Every `checks` object has **unique** `id`, `source_id` (`"mv_uptown"`), `dimension` (`audio_visual`, `structure_contact`, `continuity`, `text`, `editing_technical`, or `theme_mood`), `decision` (`"revise"`), non-empty `intervals` (`[{"start_s": <float>, "end_s": <float>}]`), `finding`, `audio_evidence`, `visual_evidence`, `reason`, `priority` (`"major"` or `"minor"`), and `suggestion`. Purely visual defects may leave `audio_evidence` empty.
  - Every `uncertain_observations` object uses `[{"id": "<unique>", "source_id": "mv_uptown", "intervals": [{"start_s": <float>, "end_s": <float>}], "observation": "<str>", "reason": "<str>"}]`.
- `report.md`: human-readable review presenting the same grounded checks and recommendations (optional clip references allowed).

## Constraints & Integrity Rules

Work from the supplied inputs and the documented public interface. External documentation and ordinary dependencies are allowed unless expressly restricted. Do not search for answers, upstream datasets, source annotations, hidden evaluation files, or other agents' submissions. Open-source models executed locally inside the container (including models under `/models`) are permitted; do not send task inputs to or delegate perception or decisions to external commercial APIs or remote model services. Do not impose speculative choreography rules or judge against an unavailable master stem. Deliver only grounded findings and revision suggestions.

## Execution & Submission

See `/workspace/ENVIRONMENT.md` for the environment, tools, and wall-clock budget. Write final deliverables under `/workspace/output/`. After writing all requested deliverables under `/workspace/output/`, your final assistant response concludes the evaluation.
