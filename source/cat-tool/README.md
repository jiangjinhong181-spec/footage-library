# Cat Tool · 016–032

Canvas animation source for the V51 edit. Each row lists the production renderers in timeline order. Frames are zero-based at 60 fps, end exclusive. Later edits replaced individual frame ranges, so several renderers can contribute to a single shot.

| Shot | Frames | Source (first frame in shot) |
|---|---|---|
| [016 · Paper Unfold](../../clips/016.mp4) | 0–190 | [v50](v50.cjs) (0), [v30](v30.cjs) (62) |
| [017 · Demo Push-In](../../clips/017.mp4) | 190–536 | [v37](v37.cjs) (190) |
| [018 · Book Highlight](../../clips/018.mp4) | 536–795 | [v37](v37.cjs) (536), [v34](v34.cjs) (581), [v44](v44.cjs) (639) |
| [019 · Portrait Reframe](../../clips/019.mp4) | 795–963 | [v49](v49.cjs) (795) |
| [020 · Author Collage](../../clips/020.mp4) | 963–1067 | [v49](v49.cjs) (963), [v50](v50.cjs) (1040) |
| [021 · Paper Plane Bridge](../../clips/021.mp4) | 1067–1246 | [v50](v50.cjs) (1067), [v51](v51.cjs) (1070) |
| [022 · Formula Build](../../clips/022.mp4) | 1246–1470 | [v51](v51.cjs) (1246), [v50](v50.cjs) (1315) |
| [023 · Diagonal Wipe](../../clips/023.mp4) | 1470–1640 | [v50](v50.cjs) (1470), [v39](v39.cjs) (1500) |
| [024 · Cursor Walkthrough](../../clips/024.mp4) | 1640–1981 | [v39](v39.cjs) (1640) |
| [025 · Cat at the Corner](../../clips/025.mp4) | 1981–2287 | [v39](v39.cjs) (1981), [v46](v46.cjs) (2005) |
| [026 · Timeline Trim](../../clips/026.mp4) | 2287–2557 | [v46](v46.cjs) (2287), [v39](v39.cjs) (2315), [v51p](v51p.cjs) (2552) |
| [027 · Reminder Pop](../../clips/027.mp4) | 2557–2840 | [v51p](v51p.cjs) (2557) |
| [028 · Reading List](../../clips/028.mp4) | 2840–3055 | [v51p](v51p.cjs) (2840) |
| [029 · Quote to Action](../../clips/029.mp4) | 3055–3210 | [v51r](v51r.cjs) (3055) |
| [030 · Goal Tickets](../../clips/030.mp4) | 3210–3377 | [v51r](v51r.cjs) (3210) |
| [031 · Confirm and Focus](../../clips/031.mp4) | 3377–3530 | [v51r](v51r.cjs) (3377), [v40](v40.cjs) (3410) |
| [032 · Cat End Card](../../clips/032.mp4) | 3530–3706 | [v40](v40.cjs) (3530), [v47](v47.cjs) (3590) |

## Reuse

To split a replacement 60 fps master with audio into all 17 clips and posters, run the following in a fresh output directory with Python 3 and FFmpeg on PATH. Existing numbered files in the working directory's clips folder are overwritten.

    python3 /path/to/cat-tool/cut.py /path/to/master.mp4

For animation edits, open the linked CommonJS files. The original drawing space is 1620 × 1080. These are production sources, not a standalone distribution of the footage. Run from this directory with Node.js and @napi-rs/canvas installed. Provide your own assets before rendering. See loadImage, openSync and readFileSync in each renderer for exact filenames and raw buffer layouts.

- assets/ contains replacement cat-sheet.png, cutcat.png and fonts/YanSong.ttf and fonts/Cherolina.otf.
- Supply own.png, reader.png, walk.raw, UI frames, portrait masks, background plates and artwork in the referenced version directories. Private recordings and licensed assets are excluded.
- Create the output folder used by writeFileSync. For example, with inputs in place, run FIRST=1070 LEN=245 node v51.cjs to draw the plane sequence into v51/. The early v30 renderer instead uses FFmpeg with SS, DUR and FN and reads v21/cut.mp4.
