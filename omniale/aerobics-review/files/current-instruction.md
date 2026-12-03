## Role & Background

You are reviewing two floor difficulty training compilations for an aerobics judge. Identify the actual movements performed and adjudicate all coach appeals in the recorded oral briefing against the frozen FIG rulebook.

## Input Materials

`/workspace/materials/input/video_A.mp4` (`43.68 s`, `852 × 480, 25 fps`, silent; labeled `甲片` / video `A`) and `/workspace/materials/input/video_B.mp4` (`40.60 s`, `852 × 480, 25 fps`, silent; labeled `乙片` / video `B`) each contain four demonstration units. `/workspace/materials/input/attempt_boundaries.json` provides exact attempt windows. `/workspace/materials/input/briefing.wav` (`273.22 s`, `22.05 kHz` mono Mandarin audio) contains appeals `R01`–`R12`. `/workspace/materials/input/rules.md` lists the 199 FIG codes. `/workspace/materials/local_asr.py` is an optional local transcription helper.

## Task Objectives

1. Determine the FIG code, element name, and base difficulty value for all 8 units (`A` 1–4, `B` 1–4) from full movement trajectory, turns, support positions, and ending posture. Treat replays or identical repetitions inside a unit as one element.
2. Recover all `R01`–`R12` appeals from `briefing.wav`, including withdrawn appeals. For every appeal (including `withdrawn` appeals), record the targeted `(video, attempt)`, originally requested `requested_code` and `requested_value`, final status (`uphold`, `reject`, or `withdrawn`), and your independently verified `actual_code` and `actual_value`.
3. Compute the sum of base difficulty values for routine `A` and routine `B` (no connection bonuses or execution deductions).

## Deliverables & Technical Specifications

Write all deliverables under `/workspace/output/`.

- `review.json`: UTF-8 JSON with `elements` (8 rows), `requests` (12 rows `R01`–`R12`), and `totals` (`A`, `B`).
  - Each `elements` row: `video` (`"A"` or `"B"`), `attempt` (`1–4`), `element_name`, `FIG_code`, `credited_value`, `video_evidence_s`, `reason`.
  - Each `requests` row: `id`, `video`, `attempt`, `requested_code`, `requested_value`, `status` (`"uphold"`, `"reject"`, or `"withdrawn"`), `actual_code`, `actual_value`, `video_evidence_s`, `audio_evidence_s`, `reason`.
  - Field types: both `video_evidence_s` and `audio_evidence_s` MUST be a single finite numeric value in file-relative seconds (not arrays, strings, or ranges). `audio_evidence_s` must point to the spoken timestamp of the coach's appeal (or the withdrawal statement timestamp for withdrawn appeals; do not anchor solely to the final wrap-up summary).
- `difficulty_element_log.xlsx` and Simplified Chinese `report.html`: strictly consistent with `review.json`. `report.html` MUST include clickable interactive media controls that seek directly to both video and audio evidence timestamps.

## Constraints & Integrity Rules

Work from the supplied inputs and the documented public interface. External documentation and ordinary dependencies are allowed unless expressly restricted. Do not search for answers, upstream datasets, source annotations, hidden evaluation files, or other agents' submissions. Open-source models executed locally inside the container (including models under `/models`) are permitted; do not send task inputs to or delegate perception or decisions to external commercial APIs or remote model services. Use only the supplied FIG codebook and verify every movement visually rather than trusting the coach's verbal claim or a static end pose.

## Execution & Submission

See `/workspace/ENVIRONMENT.md` for the environment, tools, and wall-clock budget. Write final deliverables under `/workspace/output/`. After writing all requested deliverables under `/workspace/output/`, your final assistant response concludes the evaluation.
