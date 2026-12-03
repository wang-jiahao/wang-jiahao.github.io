## Role & Background

You are a previs technical director working with separate picture and location sound from an indoor equestrian show-jumping event. Deliver an editable reconstruction and a review render with correctly aligned field audio.

## Input Materials

- `/workspace/materials/input/reference.mp4` is a silent multi-shot reference (45.000 seconds, 1050 × 592, 25 fps).
- `/workspace/materials/input/location_audio.wav` is 210.00 seconds of stereo location audio, PCM at 48 kHz.
- `/workspace/materials/input/entities.json` and `/workspace/materials/input/categories.json` define entity IDs and classes.
- `/workspace/materials/lib/pvtools.py` provides the tagging and scene self-check API. Add `/workspace/materials/lib/` to `sys.path` (or resolve both `/workspace/materials/lib/` and `./lib`) before importing `pvtools`. `/workspace/materials/tools/render_previs.py` is the official rendering wrapper and `/workspace/materials/tools/asr.py` is the local ASR helper.

## Task Objectives

1. Rebuild the visible spaces and subject trajectories as procedural greybox proxies. Match the shots, camera cuts, framing, facing, key actions, and support/contact from frame `1` (`t = 0.00 s`) to frame `1080` (`45.00 s`) using 25 fps input into 24 fps output (`t = (f - 1) / 24`). Place objects physically cleanly: avoid floating, interpenetrating geometry, or cameras intersecting solids.

- **Places** (tag each with `tag_space`):
  - `S01`: `indoor equestrian arena`
  - `S02`: `team sideline area`
- **Subjects** (tag with these exact IDs; the same list is in `/workspace/materials/input/entities.json`):
  - `P01` (`person`): Male rider wearing a grey jacket, white breeches, black riding boots, and a black helmet.
  - `P02` (`person`): Woman with brown hair in a ponytail wearing a dark quilted vest over a grey long-sleeved shirt.
  - `P03` (`person`): Man with short brown hair wearing a dark jacket over a white collared shirt and necktie.
  - `O01` (`horse`): Grey horse wearing a dark ear net, bridle, and dark saddle pad.
- Everything else the video shows that shapes the place (arena walls/barriers, jump obstacles/fences, decorative greenery/props, sideline backdrop, floor/sand ground) must be built from primitives too and tagged by class from `/workspace/materials/input/categories.json` (or `"other:<word>"` for classes not listed).

2. Use Workbench rendering without helper overlays or residual on-screen text. Make every subject's forward orientation geometrically unambiguous (via geometric asymmetry or explicitly named front subparts such as `nose`, `chest`, or `front` rather than color alone). Tag classes using `tag`, `tag_faces`, and `tag_space`, use supplied entity IDs, follow nearest-part inheritance (matching `pvtools`), and use `other:<word>` for unlisted classes. Ensure an active `scene.camera` is set and verify with `pv_check()`.
3. Accurately align time zero in the video to the corresponding start offset in the full location recording using visible and audible cues from the supplied media. In the editable Blender VSE, attach `/workspace/materials/input/location_audio.wav` (or `input/location_audio.wav` inside a staged replay directory) directly via `sequence_editor` with its `sound_offset` unmuted across the full `[1..1080]` clip rather than using a cropped temporary audio file.

## Deliverables & Technical Specifications

Write these four files under `/workspace/output/`. Note that grading replays `/workspace/output/solution.py` from an empty scene using `/workspace/materials/tools/render_previs.py` in a clean copy directory (`frame_start=1`, `frame_end=1080`, active `scene.camera` required), so ensure your script runs standalone and preserves the attached VSE audio strip.

- `solution.py`: standalone Blender 5.2.2 `bpy` script including a non-empty top-level `REPRESENTATION` docstring describing scene layout, coordinate system, proxies, shots, and sync anchors. Ensure `pvtools` import and VSE audio path resolve cleanly both in `/workspace/materials/` and when `render_previs.py` replays inside a fresh directory containing `input/`, `lib/`, and `tools/`.
- `scene.blend`: editable Blender 5.2.2 project saved by running `solution.py`, with its unmuted VSE strip referencing `location_audio.wav`.
- `video.mp4`: synchronized Workbench review render, `1080` frames (`frame_start=1..1080`) at `24 fps`, `640 × 360` H.264 + `48 kHz` AAC.
- `sync_report.json`: JSON containing `audio_offset_s` (offset from start of full recording in seconds), `method` (string), `anchors` (`[{"video_t_s", "audio_t_s", "cue"}]`), and `notes` (string).

To test locally before submission, run `/workspace/materials/tools/render_previs.py` from a fresh scratch directory under `/workspace/work/` where `input`, `lib`, and `tools` are linked to `/workspace/materials/`, passing `--script` and `--out` explicitly.

## Constraints & Integrity Rules

Use real-world meters and procedural primitives only. Do not import external 3D models, textures, or extra Python modules beyond standard library + `pvtools`. Work strictly from the supplied capture; external software documentation is allowed. Do not search for upstream benchmarks, original broadcast/event source clips, alternative camera feeds from the same event, or pre-existing timing/scene annotations. Open-source models executed locally inside the container (including models under `/models`) are permitted; do not send task inputs to or delegate perception or decisions to external commercial APIs or remote model services.

## Execution & Submission

See `/workspace/ENVIRONMENT.md` for the environment, tools, and wall-clock budget. Write final deliverables under `/workspace/output/`. After writing all requested deliverables under `/workspace/output/`, your final assistant response concludes the evaluation.
