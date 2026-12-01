# Session 2 — Script + scenes data — ~2.5–3 hours

> POINTER ONLY — do not copy a prompt from here. Read `AGENTS.md` for the
> rules and `game-docs/script.md` for the full prompt + story, then do ONLY
> the section `NEXT.md` names as current. When done, update `NEXT.md` and stop.

**Goal:** every scene in `script.md` exists as data, before any new picture is
made. No images in this session. Do not touch `index.html` yet.
**Steps:** 2a Day 1 Sister (scenes 1-1 to 1-5, quizzes #1–#5) — branch `day1`;
2b Day 2 Father (scenes 2-1 to 2-3, quizzes #6–#9 + 4 train facts) — branch
`day2`; 2c Day 3 Brother (scenes 3-1 to 3-4, quizzes #10–#13 + finale) —
branch `day3`, then merge `day1 day2 day3` into main.
**Rules:** one file per scene, fields exactly as in `scenes/_template.json`;
`image_brief` copied from `scene-image-map.md`; first-person speech by the
day's character; do not change any quiz question or correct answer.
**Success:** all scene files exist; each has `image_brief` and a quiz object
where `script.md` says there is one. Read 2–3 files yourself to check.
**Commit:** `git commit -m "Day 1 scenes data (Sister)"` (and likewise Day 2 / Day 3).
