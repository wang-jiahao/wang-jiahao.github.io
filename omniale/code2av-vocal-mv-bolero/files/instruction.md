## Role & Background

You are producing an original multi-instrument arrangement and narrative music video for the supplied unaccompanied vocal. Synthesize all instrumental audio and render all visuals from code, delivering a reproducible project alongside the finished media.

## Input Materials

`/workspace/materials/input/vocals.wav` is a 90.00-second stereo 48 kHz lead vocal. `/workspace/materials/input/lyrics.txt` in the same directory contains untimed lyrics. `/workspace/materials/input/runtime/audio/` contains bundled MIT/CC0 SoundFonts (`FluidR3_GM.sf2` and `UprightPianoKW-20220221.sf2`). Consult `/workspace/ENVIRONMENT.md` for the Linux FluidSynth CLI usage.

## Task Objectives

1. Infer the key, chord progression, constant tempo/beat grid, musical sections, and vocal phrasing times. Compose an idiomatic multi-instrument accompaniment whose harmony, rhythm, texture, and dynamic arc evolve naturally across sections to support the dry vocal cleanly. Export accompaniment separate from the lead vocal.
2. Keep original vocal pitch, lyrics, and timing exact. Mix and master a clean stereo mix with clear unmasked vocal presence, clean headroom, and streaming-ready integrated loudness (target ~`−14 LUFS`, no clipping).
3. Programmatically render distinct, story-driven visual scenes matching each musical and lyric section (using distinct palettes, composition, and camera motion rather than reusing a single static visualizer), avoid unnecessary black screens, display legible beat-synchronized lyric subtitles cleanly across all sections, and align visual peaks/cuts to rhythmic beats and section transitions.

## Deliverables & Technical Specifications

Write all deliverables under `/workspace/output/`.

Keep `/workspace/output/` organized cleanly: do not leave unexpected top-level media files or stray non-scratch static media under `project/`, do not use `<audio src>`, `new Audio`, or base64 media data URLs in code, keep dry lead vocals completely out of `accompaniment.wav`, and place `README.md` directly at `/workspace/output/README.md`:

- `accompaniment.wav`: 48 kHz stereo WAV matching the 90.00 s duration, instrumental accompaniment only (zero supplied dry vocal signal).
- `mix.wav`: 48 kHz stereo WAV matching the 90.00 s duration, mastered vocal + accompaniment mix.
- `mv.mp4`: H.264 `1920 × 1080` at `30 fps` (`yuv420p`), 90.00 s duration, with 48 kHz stereo AAC matching `mix.wav`.
- `arrangement_notes.json`: valid JSON object containing string `key`, numeric `bpm`, array `instruments`, and non-empty array `sections` (`[{"label", "start_s", "end_s", "chords", "instrumentation", "visual_scene"}]`).
- `project/`: clean readable source code and reproducible build entry point generating arrangement, mix, and video (store temporary render PNGs only inside scratch/frame directories clearly named with `frame`/`tmp` if needed, or clean them before submission).
- `README.md`: placed directly at `/workspace/output/README.md`, documenting synthesis, mixing, scene design, and verification.

## Constraints & Integrity Rules

Work from the supplied inputs and the documented public interface. External documentation and ordinary dependencies are allowed unless expressly restricted. Do not search for answers, upstream datasets, source annotations, hidden evaluation files, or other agents' submissions. Do not send task inputs to or delegate perception or decisions to external commercial APIs, remote model services, or general-purpose open-source LLMs, VLMs, Audio-LLMs, or Omni models (such as Qwen2.5-Omni, Qwen3-Omni, or Qwen2-Audio) downloaded or run locally. Synthesize audio exclusively via code and supplied SoundFonts. Do not use external recordings, samples, audio loops, videos, raster images, pre-rendered graphics, or external generative audio/video models, and do not search for or use external stems/accompaniments of the source song.

## Execution & Submission

See `/workspace/ENVIRONMENT.md` for the environment, tools, and wall-clock budget. Write final deliverables under `/workspace/output/`. After writing all requested deliverables under `/workspace/output/`, your final assistant response concludes the evaluation.
