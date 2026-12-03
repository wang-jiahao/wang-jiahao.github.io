## Role & Background

You are a piano teacher preparing week-two feedback for a student and their family. Compare the student's recorded performance to the assigned Brahms Intermezzo Op. 118 No. 2 excerpt.

## Input Materials

`/workspace/materials/score.pdf` shows measures 1–16 through beat 2 of measure 16. `/workspace/materials/recording.m4a` (`62.763 s`, AAC `44.1 kHz` mono) is the student take. `/workspace/materials/lesson_notes_week2.md` lists six previous issues. `/workspace/materials/format.md` specifies exact JSON schemas and field names.

## Task Objectives

1. Identify true performance errors (`wrong_pitch`, `missed_note`, `extra_note`, `rhythm`, `unsteady_tempo`, `dynamics`, `voicing`, `hesitation`, `restart`), locate each in measure/beat and recording seconds (`time_sec`), and distinguish normal expressive rubato, phrasing, and pedal resonance from errors. Note: octave misreadings belong under `wrong_pitch`. For passage-level issues (`unsteady_tempo`, `dynamics`, `voicing`), report ONLY the exact measure range `[measure .. measure_end]` where the issue actually occurs rather than over-spanning the entire piece.
2. Group recurring issues under `patterns`, and evaluate the current week-two status of each of the six `lesson_notes_week2.md` items (`fixed`, `partially_fixed`, `persists`) based strictly on the locations listed in each item.
3. For **every** reported issue, extract a short verbatim WAV evidence clip directly from `/workspace/materials/recording.m4a` covering that exact mistake window. Write at least three bulleted practice exercises referencing specific measures and concrete methods in `practice_plan.md`.

## Deliverables & Technical Specifications

Write all deliverables under `/workspace/output/`.

- `feedback.json`: strictly follows field names and type rules in `/workspace/materials/format.md` (`issues` including `id`, `type`, `measure`, `beat`, `hand`, `time_sec`, `severity`, `clip`, `comment`, conditional `expected_midi`/`played_midi`/`measure_end`/`direction`/`pattern_id`, plus `patterns`).
- `followup.json`: `items` array covering items `1`–`6` (`item`, `status`, `evidence_time_sec`, `comment`).
- `clips/`: relative WAV paths matching each issue's `clip` field (cut directly from `recording.m4a`).
- `practice_plan.md`: at least three actionable bulleted practice items referencing specific score measures. Write all family-facing comments and explanations in Simplified Chinese.

## Constraints & Integrity Rules

Work from the supplied inputs and the documented public interface. External documentation and ordinary dependencies are allowed unless expressly restricted. Do not search for answers, upstream datasets, source annotations, hidden evaluation files, or other agents' submissions. Open-source models executed locally inside the container (including models under `/models`) are permitted; do not send task inputs to or delegate perception or decisions to external commercial APIs or remote model services. Do not compare against external recordings (commercial or non-commercial), third-party MIDI files, or externally downloaded synthesized performances of Op. 118 No. 2; rely strictly on the supplied PDF score and student recording (local programmatic synthesis from your own parsed score for verification is permitted).

## Execution & Submission

See `/workspace/ENVIRONMENT.md` for the environment, tools, and wall-clock budget. Write final deliverables under `/workspace/output/`. After writing all requested deliverables under `/workspace/output/`, your final assistant response concludes the evaluation.
