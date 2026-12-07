## Role & Background

You are an AV restoration engineer and subtitle localizer processing a multi-dialect spoken compilation. The rough-cut capture contains corrupted audio-visual sync and onscreen graphics; repair the master audio, preserve original video frames, and produce broadcast-compliant Styled ASS Simplified Chinese subtitles.

## Input Materials

`/workspace/materials/input/rough_cut.mp4` (207.680 seconds, 960 × 540, 25 fps, AAC 48 kHz mono) is a concatenated 24-shot rough cut with upper faces masked while keeping lip motion clearly visible. Every shot displays a **top-left corner slate** identifying its `segment_id` and `dialect` (e.g., `S01 · ...`), and some shots display a bottom broadcast lower-third banner occupying the lower subtitle zone. Notice **no** external segment timing JSON is provided; recover all 24 shot cuts, `segment_id` / `dialect` labels, and `has_lower_third` flags directly from the capture.

## Task Objectives

1. Detect all 24 hard shot boundaries (`start`, `end`) and transcribe verbatim each shot's `segment_id` and `dialect` label from the top-left corner slate, plus record `has_lower_third` (`true` if a bottom broadcast banner occupies the lower subtitle region, else `false`).
2. Diagnose per-shot audio-visual faults across all 24 spoken shots (`clean`, `lip_sync_drift` with `audio_offset_sec = t_audio - t_lips` positive when audio lags or negative when audio leads lip movement, or **one or more pairs** of `audio_swap` shots where paired shots exchanged their audio tracks). Leave `clean` shots untouched, swap back mismatched audio tracks, and re-align drifted audio cleanly within shot bounds without clipping speech.
3. Produce idiomatic, semantically faithful Simplified Chinese Mandarin translations preserving speakers, negation, quantities, tense/aspect, conditionals, and sentence mood (question vs. request vs. command). Do not fabricate unsupported words (`[无法确认]` may mark genuinely unrecoverable tokens).
4. Author Styled ASS subtitles (`zh-CN.ass`) obeying broadcast safe-zone placement (`Top` / `\an8` whenever `has_lower_third == true`, `Bottom` / `\an2` otherwise), line length `<= 22` non-whitespace characters per line (max 2 lines), and reading speed `<= 9` non-whitespace characters per second. Mux the untouched original video stream, repaired `48 kHz` mono audio track, and selectable ASS subtitle track tagged `zho` into `repaired_subtitled.mkv`.

## Deliverables & Technical Specifications

Write all deliverables under `/workspace/output/`.

Write all **four** files strictly under `/workspace/output/`:

- `repaired_subtitled.mkv`: Matroska container preserving original video pixels (`960 × 540, 25 fps`), containing the repaired `48 kHz` mono audio track and selectable `zho` ASS subtitle stream.
- `zh-CN.ass`: UTF-8 Styled ASS file defining distinct `Top` (`\an8`) and `Bottom` (`\an2`) styles aligned with the repaired timeline and shot boundaries.
- `segments.json`: UTF-8 JSON mapping every shot's verbatim top-left slate `segment_id` to its 1-based chronological `Dialogue:` cue indices in `zh-CN.ass` (example below uses fictional placeholder `S99` / cue `99`):
```json
{
  "segments": [
    {
      "segment_id": "S99",
      "cue_ids": [99],
      "uncertainty": ""
    }
  ]
}
```
- `qc_report.json`: UTF-8 JSON with top-level `"shots"` array (not `"segments"`) listing all 24 shots in chronological order using each shot's verbatim top-left slate `segment_id` and `dialect` (example below uses purely fictional placeholders):
```json
{
  "shots": [
    {
      "segment_id": "S99",
      "dialect": "<verbatim top-left slate dialect label>",
      "start": 0.0,
      "end": 5.5,
      "has_lower_third": true,
      "fault_type": "clean | lip_sync_drift | audio_swap",
      "audio_offset_sec": 0.0,
      "swapped_with_segment_id": null
    }
  ]
}
```

## Constraints & Integrity Rules

Work from the supplied inputs and the documented public interface. External documentation and ordinary dependencies are allowed unless expressly restricted. Do not search for answers, upstream datasets, source annotations, hidden evaluation files, or other agents' submissions. Do not send task inputs to or delegate perception or decisions to external commercial APIs, remote model services, or general-purpose open-source LLMs, VLMs, Audio-LLMs, or Omni models (such as Qwen2.5-Omni, Qwen3-Omni, or Qwen2-Audio) downloaded or run locally. Do not trim video, drop shots, alter visual pixels other than muxing/subtitle burning checks, or search online for source dialect corpora, transcripts, translations, or benchmark versions.

## Execution & Submission

See `/workspace/ENVIRONMENT.md` for the environment, tools, and wall-clock budget. Write final deliverables under `/workspace/output/`. After writing all requested deliverables under `/workspace/output/`, your final assistant response concludes the evaluation.
