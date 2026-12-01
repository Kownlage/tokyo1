# Session 5 — The video ONLY — ~1–1.5 hours

> POINTER ONLY — do not copy a prompt from here. Read `AGENTS.md` for the
> rules and `game-docs/script.md` (Part 1: assets rule), then do ONLY the step
> `NEXT.md` names as current. Do this session ONLY after `git tag v1` exists.

**Goal:** exactly ONE video, into the labelled slot that already exists:
`src/assets.ts` → `day3.shinjukuCrowdVideo` = `shinjuku_crowd_video.mp4`
(Shibuya/Shinjuku crowd loop), with photo fallback
`shinjuku_crowd_fallback.jpg`. The Prologue zoom is a still photo
(`prologue_globe_tokyo.jpg`), not a video — do not make a video for it.
**Steps:** branch `videos`; on Google Colab, run ComfyUI with the
`open-higgsfield-skills` `video-director` skill (37 skills, open-weights only,
no model weights in the repo; early/community-built — allow one failed run)
[unverified: Colab tier prices]. Drop the file into `public/assets/`, play
the game once — the scene must play the loop, and must still play if you
rename the video away.
**Stop rule:** one loop, then stop. Do NOT generate a video per scene.
**Commit:** `git commit -m "Video: Shinjuku crowd loop"`, merge, `git tag v1-video`.
**Deploy (after, ~30 min):** GitHub Pages + itch.io (with AI disclosure;
keep prompt + generator + date in `docs/credits.md`). Rehearse with Chapter
Select jumps — never depend on playing all 85 scenes live.
