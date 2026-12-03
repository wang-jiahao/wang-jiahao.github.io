## Role & Background

You are building a browser workbench for a one-minute spatial soundscape. A reviewer needs to explore the real recording, examine events, and inspect/revise the event timeline.

## Input Materials

`/workspace/materials/public/media/` contains synchronous 60-second source files: `scene.mp4` (`1920 × 960` silent equirectangular panorama), `scene-foa.wav` (`24 kHz` 4-channel PCM16 in ACN channel order `W,Y,Z,X`), `scene-mono.wav` (`W`), and `scene-stereo.wav` (yaw-0 preview). `/workspace/materials/initial-frames/` contains three reference panorama stills (`1.0 s`, `20.0 s`, `40.0 s`). Serve `/workspace/materials/public/media/` at `/media/` during local preview/testing.

## Task Objectives

Infer audible activity, 3D azimuth/elevation, and consistent anonymous performers directly from the synchronized panorama and spatial audio, including quieter overlapping sources. Implement the interactive FOA panorama workbench, evidence bookmarks, and atomic annotation editor specified below.

## Deliverables & Technical Specifications

Write all deliverables under `/workspace/output/`. The complete delivery consists of `index.html`, local CSS/JS files, `events.json`, `reviews.json`, and `evidence.md`.

### Deliverables and interface specification

Work in `/workspace/work/` and place final deliverables in `/workspace/output/`. Use pure local HTML/CSS/JavaScript with no network or CDN dependencies and no `eval`/`new Function`. During local preview/testing, serve `/workspace/output/` alongside `/workspace/materials/public/media/` mounted at `/media/`. Submit `index.html`, supporting local JS/CSS files, `events.json`, `reviews.json`, and `evidence.md`. Load `/output/events.json` and `/output/reviews.json` dynamically via runtime `fetch(...)` rather than hardcoding annotation data in JS.

1. **Panoramic 4:3 viewport (`[data-testid="viewport"]`)**: Rotate 360 degrees horizontally via `[data-testid="yaw"]` (`-180..180`, increasing rotates LEFT) and viewport dragging. Render an equirectangular crop with 120° horizontal FOV and 90° vertical FOV centered at elevation 0°. Panorama center is azimuth 0°; positive azimuth is LEFT (`source_x = (180 - azimuth) / 360 * 1920`) with clean seam wrapping. Keep projection updates responsive immediately while paused, seeking, or changing yaw.
2. **Horizontal FOA spatial decoder & playback**: After the user clicks Play, decode the 4 original channels of `/media/scene-foa.wav` in real time using yaw `a` (radians): `L = 0.5 * (W - X * sin(a) + Y * cos(a))`, `R = 0.5 * (W + X * sin(a) - Y * cos(a))` (`Z` unused), scaled linearly by `[data-testid="volume"]` (`0..1`, default `0.8`). Never play `scene-mono.wav` or `scene-stereo.wav` in parallel with FOA decode, and start no audio before Play. Keep audio/video synchronized across play/pause, scrubbing, yaw rotation, and marked-segment looping using the video clock.
3. **Ontology, trajectories & anonymous performers**: Identify audible events across the recording (including quieter overlapping sounds) without marking silent visible actors/objects merely from sight. Use the 12 classes: `speech, clapping, telephone, laughter, domestic, footsteps, door, music, instrument, water, bell, knock` (single `speech` class; no demographic labels). Group recurring non-person sounds from room equipment, appliances, or loudspeakers under ONE shared non-tracked background source ID rather than splitting by direction. Assign consistent anonymous performer IDs (`p1`, `p2`, ...) across movement, pauses, and sound-class changes.
4. **`events.json` schema**: `{ "version": 1, "events": [ { "id": "unique-id", "class": "speech", "source": "p1", "start": 1.2, "end": 3.4, "trajectory": [{"time": 1.2, "azimuth": -45, "elevation": 8}] } ] }` (clip-relative seconds, strictly increasing keyframe `time`, `azimuth` in `[-180, 180]`, `elevation` in `[-90, 90]`, activity `start <= t < end`, shortest-arc azimuth linear interpolation, endpoint clamping outside keyframes; split separated audible intervals into separate events; document observation vs. inference honestly in `evidence.md`).
5. **Markers & projection**: Project active events at `d = wrap(azimuth - yaw)` into `[-180, 180)`; visible iff `abs(d) < 60` and `abs(elevation) < 45` at `x / width = 0.5 - d / 120`, `y / height = 0.5 - elevation / 90` (bounding-box center matches source; place long text in an offset child). Filtering updates both timeline and markers without altering mixed audio. Clicking `[data-event-id="ID"][data-role="event"]` pauses, seeks to midpoint of the event's first interval, and recenters yaw on it.
6. **Evidence bookmarks (`reviews.json`, `q1`–`q10`)**: Schema `{ "version": 1, "reviews": [ { "id": "q1", "start": 1.2, "end": 2.3, "source_ids": ["p1", "p2"], "event_ids": ["e1", "e2"], "note": "evidence and uncertainty" } ] }` (example numbers are placeholders; include all `q1`–`q10`, unique `source_ids` matching distinct `source` values of referenced `event_ids`; put `unresolved: true` + reason only when evidence genuinely cannot support an answer):
   - `q1`: First overlap where two different performers laugh simultaneously (intersection).
   - `q2`: First overlap where two different performers clap simultaneously (intersection).
   - `q3`: First overlap where one performer laughs and claps simultaneously (intersection, referencing both events).
   - `q4`: Longest single continuous `speech` interval.
   - `q5`: First interval where at least five distinct audible sound sources (`(source, class)`) are simultaneously active, referencing every active event.
   - `q6`: First overlap between `bell` and `laughter` (intersection).
   - `q7`: First overlap between a `bell` event and simultaneous `speech` from two different performers (intersection).
   - `q8`: First overlap where two different performers speak simultaneously (intersection).
   - `q9`: Any extended continuous overlap between two persistent non-transient ambient/background sounds (if applicable; explain in `note`).
   - `q10`: First `speech` interval starting after the final `clapping` event ends.
7. **Required DOM selectors & atomic revision workbench**:
   - Playback/view/filter hooks: `[data-testid="scene-video"]` (muted `HTMLVideoElement`), `[data-testid="viewport"]`, `[data-testid="play"]`, `[data-testid="seek"]` (`0..60`, smooth sub-second increments), `[data-testid="yaw"]`, `[data-testid="volume"]`, `[data-testid="loop-start"]`, `[data-testid="loop-end"]`, `[data-testid="loop"]`, `[data-testid="filter"]` (`all` + ontology classes present), `[data-testid="source-filter"]` (`all` + every `source` ID), `[data-testid="follow-source"]` (default off; when one performer is selected and Follow is on, tracks its active event trajectory—breaking overlap ties by earliest `start` then `id`, holding yaw in silence—and turns off on `all`, manual yaw slider, or viewport drag).
   - Timeline/marker/bookmark hooks: `[data-event-id="ID"][data-role="event"]`, `[data-event-id="ID"][data-role="marker"]`, `[data-role="review"][data-review-id="qN"]` carrying `data-stale` (`"true"` iff no referenced event overlaps `[start, end)`, always `"false"` if `unresolved`; clicking pauses, seeks midpoint, faces first `source_ids` performer's earliest active/nearest referenced event, selects that performer, disables Follow, and shows reason without false navigation when `unresolved`).
   - Editor/history hooks: `[data-testid="edit-target"]` (`none` + event IDs), `[data-testid="edit-class"]`, `[data-testid="edit-start"]`, `[data-testid="edit-end"]`, `[data-testid="edit-apply"]`, `[data-testid="edit-error"]` (non-empty iff last change rejected; invalid edits must leave state byte-identical), `[data-testid="undo"]` / `[data-testid="redo"]` (`disabled` iff stack empty), `[data-testid="export"]` / `[data-testid="export-output"]`, `[data-testid="import-input"]` / `[data-testid="import-apply"]`, `[data-testid="reset"]`. Every applied change, import, marker drag (only when selected in `edit-target`; updates nearest `time` keyframe via inverse projection without rotating view), undo, redo, and reset acts atomically across markers, timeline, filters, Follow target, `data-stale`, and persistent browser reload storage. Reject invalid ranges (`end <= start`, `start < 0`, `end > 60`, non-finite/invalid class) and invalid imports (not object with `version: 1` and `events` array `<= 600` valid items). Keep the UI cleanly responsive with zero horizontal overflow.

## Constraints & Integrity Rules

Work from the supplied inputs and the documented public interface. External documentation and ordinary dependencies are allowed unless expressly restricted. Do not search for answers, upstream datasets, source annotations, hidden evaluation files, or other agents' submissions. Open-source models executed locally inside the container (including models under `/models`) are permitted; do not send task inputs to or delegate perception or decisions to external commercial APIs or remote model services. Run completely offline from local assets with zero CDN dependencies, start audio only after explicit user playback action, distinguish observations from inferences honestly, and never claim source-separated stems.

## Execution & Submission

See `/workspace/ENVIRONMENT.md` for the environment, tools, and wall-clock budget. Write final deliverables under `/workspace/output/`. After writing all requested deliverables under `/workspace/output/`, your final assistant response concludes the evaluation.
