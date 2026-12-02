# Six Chinese Regional Dialects Variant C (AV Post-Production & Subtitle Localization)

## Role & Background

You are an audiovisual post-production and localization engineer repairing and subtitling a rough-cut compilation of regional Chinese dialect recordings. Upper faces have been privacy-masked while keeping lip motion, top-left segment slates, and broadcast lower-third graphics visible.

## Input Materials

- `input/rough_cut.mp4`: Concatenated `24`-shot video (`960x540`, `25.0 fps`, total duration `140.200 s`, `48 kHz` mono AAC).
  - Every shot displays a top-left corner slate identifying its `segment_id` and `dialect` (e.g., `S001 · ...`).
  - Some shots display an occupied bottom lower-third broadcast banner covering the standard lower subtitle zone.
  - Because this is a rough cut, **a subset of shots contain audio post-production faults** relative to the visible lip motion:
    1. **`lip_sync_drift`**: The speaker matches the shot, but their audio is shifted early or late relative to visible lip movement.
    2. **`audio_swap`**: Two shots have had their entire audio tracks swapped with each other.
  - Notice that `segments.json` is intentionally not supplied: you must recover the exact shot cuts, segment IDs, dialect labels, lower-third presence, and AV faults directly from the video and audio.

## Task Objectives

1. **Visual Shot & Slate Recovery**: Detect every hard shot boundary (`start`, `end`) across all `24` shots and read each shot's `segment_id`, `dialect` label, and `has_lower_third` (`true` if a bottom broadcast banner occupies the lower subtitle region, else `false`).
2. **Audio-Visual Fault Diagnosis & Repair**: Measure lip-motion vs. audio synchronization inside every shot to identify all `lip_sync_drift` shots (`audio_offset_sec = t_audio - t_lips`, positive when audio lags/occurs *later* than lip movement, negative when audio leads/occurs *earlier* than lip movement; drifted shots exhibit substantial offsets on the order of `~0.5–1.2 s` early or late) and all swapped `audio_swap` pairs (where two shots' entire audio tracks are swapped with each other). Leave already-synced `clean` shots unshifted (`0.00 s`). Repair the master audio by swapping back mismatched tracks and re-aligning drifted audio within each shot's boundaries cleanly with `0.00 s` residual drift, without clipping speech.
3. **Dialect Semantic Translation & Timing**: Produce idiomatic Simplified Chinese Mandarin subtitles conveying the full meaning, actors/objects, quantities, negation, tense/aspect, and speech-act (question vs. request vs. statement) of what the true speaker in each shot actually says. Snap every cue cleanly inside its host shot (`[start, end]` with no cross-cut bleed).
4. **Broadcast Safe-Zone Placement (ASS)**: Author styled ASS subtitles (`zh-CN.ass`) using two explicit layout styles:
   - Place cues in the **Top** safe zone (`Top` style / Alignment `8` / `\an8`) on every shot where `has_lower_third == true`, so subtitles never overlap the bottom banner.
   - Place cues in the **Bottom** safe zone (`Bottom` style / Alignment `2` / `\an2`) on every shot where `has_lower_third == false`.
   - Maintain broadcast readability: max `2` lines per cue, max `22` non-whitespace characters per line, max `9` non-whitespace characters/sec reading speed, legal non-overlapping timestamps.
5. **Muxing**: Keep the `rough_cut.mp4` video stream untouched (stream-copied / visually identical frames) and mux it with your **repaired** `48 kHz` mono audio track and selectable Chinese (`zho`) ASS subtitle track into `output/repaired_subtitled.mkv`.

## Deliverables & Technical Specifications

Write all deliverables strictly under `output/`:

- `output/repaired_subtitled.mkv`: Matroska container with visually preserved video (`960x540`, `25.0 fps`), repaired `48 kHz` mono AAC/PCM audio stream, and UTF-8 ASS subtitle stream tagged language `zho`.
- `output/zh-CN.ass`: Standalone ASS subtitle file matching the subtitle track in `repaired_subtitled.mkv` (`Top` / `n8` for lower-third shots, `Bottom` / `n2` for clean shots).
- `output/segments.json`: `{"segments": [{"segment_id": "S001", "cue_ids": [1], "uncertainty": ""}, ...]}` covering all `24` shots with every cue mapped cleanly once.
- `output/qc_report.json`:
  ```json
  {
    "shots": [
      {
        "segment_id": "S001",
        "dialect": "...",
        "start": 0.0,
        "end": 6.76,
        "has_lower_third": true,
        "fault_type": "clean | lip_sync_drift | audio_swap",
        "audio_offset_sec": 0.0,
        "swapped_with_segment_id": null
      }
    ]
  }
  ```

## Constraints & Integrity Rules

- Work independently from `input/rough_cut.mp4` and local open-source tools/libraries installed in Python (`faster-whisper`, `cv2`, `scipy`, `numpy`, `librosa`, `rapidocr_onnxruntime` / OCR, `ffmpeg`/`ffprobe`, etc.). Normal internet access for general documentation or open-source packages is permitted.
- Do NOT search online for YuBao transcripts, prior benchmark versions, reference solutions, or organizer files, and do NOT delegate visual/acoustic perception or translation decisions to external multimodal LLM APIs.
- Do NOT alter video duration or drop/reorder visual shots.

## Execution & Submission

Work to completion without asking questions, visually inspect rendered frames from your delivered `repaired_subtitled.mkv` across both `has_lower_third == true` and `false` shots, verify repaired lip-sync alignment acoustically/quantitatively, and provide a brief final summary of your deliverables.
