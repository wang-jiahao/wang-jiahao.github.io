## Role & Background

You are a film editor producing a Chinese commentary cut from Trapped (1949; 4763.900 seconds, 854 × 480, 30 fps, AAC 48 kHz stereo). The editor in chief has approved the narration and dialogue plan.

## Input Materials

`/workspace/materials/input/source.mp4` is the full film with English dialogue. `/workspace/materials/input/script.md` and `/workspace/materials/input/script_plan.json` contain the 42 ordered segments (`S01`–`S42`). Source timecodes must be recovered independently.

## Task Objectives

1. Preserve the complete approved script in order (36 Chinese narration segments and the six original English dialogue segments `S07`, `S12`, `S27`, `S30`, `S38`, and `S42`). Keep the original English dialogue clear and undubbed at designated windows, and deliver expressive, natural Chinese narration (avoid flat, mechanical speech).
2. Find the matching footage in the film. For each segment, choose a continuous source passage (a single shot or contiguous shot group) that visibly shows the specified micro-action, prop, or reaction. Keep visual action closely synchronized with the spoken cues, use natural editorial playback speeds, and ensure rendered video frames truthfully correspond to the intervals declared in `source_map.json`.
3. Duck source dialogue cleanly under Chinese narration, restore English audio cleanly during original-audio windows, and burn visually distinct bottom subtitles: Simplified Chinese for narration segments and bilingual English + Simplified Chinese for original English dialogue windows. Maintain varied editorial pacing matched naturally to speech and action rather than uniform equal-length cuts. Keep burned-in subtitles cleanly at the bottom without obscuring central action.

## Deliverables & Technical Specifications

Write all deliverables under `/workspace/output/`.

- `commentary.mp4`: decodable 360–720 s video with synchronized burned-in subtitles (Simplified Chinese for narration; bilingual English + Chinese for original-audio windows) and broadcast-ready integrated loudness.
- `subtitles.srt` is UTF-8 plain text (no HTML/ASS styling tags like `<font>`) matching the finished timeline, covering every narration segment and the Simplified Chinese translations of original-audio dialogue, at most `22` total characters (including punctuation/ASCII) per Chinese line at a comfortable reading speed.
- `source_map.json`: maps the edited timeline to truthful source intervals (either a JSON array or an object with key `segments`, `clips`, or `source_map`), with each row containing `segment_id`, `output_start_s`, `output_end_s`, `source_start_s`, and `source_end_s`.
- `script.md` (with actual edited timecodes for all 42 segments) and `README.md` (production notes and source attribution; output directly under `/workspace/output/`, not `submission/`).

## Constraints & Integrity Rules

Work from the supplied inputs and the documented public interface. External documentation and ordinary dependencies are allowed unless expressly restricted. Do not search for answers, upstream datasets, source annotations, hidden evaluation files, or other agents' submissions. Open-source models executed locally inside the container (including models under `/models`) are permitted; do not send task inputs to or delegate perception or decisions to external commercial APIs or remote model services. Local ASR, shot detection, and TTS are allowed. `/workspace/ENVIRONMENT.md` documents the local Chinese Kokoro TTS tool. Do not download external transcripts, subtitles, or plot timelines for the film. Report truthful source timecodes and preserve film credits.

## Execution & Submission

See `/workspace/ENVIRONMENT.md` for the environment, tools, and wall-clock budget. Write final deliverables under `/workspace/output/`. After writing all requested deliverables under `/workspace/output/`, your final assistant response concludes the evaluation.
