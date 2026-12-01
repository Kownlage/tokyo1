# Session 4 — Engine + playtest — ~2 hours

> POINTER ONLY — do not copy a prompt from here. Read `AGENTS.md` for the
> rules and `game-docs/script.md` (Part 1: format + 5 mechanics), then do ONLY
> the section `NEXT.md` names as current. When done, update `NEXT.md` and stop.

**Goal:** `index.html` reads the scene data and plays all 85 scenes, all
13 quizzes, start to finish. Nothing else new in this session.
**Steps:** 4a build the engine — branch `engine`. 16:9 (`max-w-[1440px]
mx-auto aspect-video`), top bar with chapter progress + Quick Chapter Jump,
dialogue + sprites, blackout time-skips, quiz mode (red flash + Try Again on
wrong, Description Slide on correct), fixed-image multi-step slides (1/3,
2/3, 3/3), blue-keyword modals, click + Space / Right Arrow. Every image via
`ASSETS.<category>.<key>` from `src/assets.ts`, with `onError` fallback cards.
Missing video must never crash a scene.
4b full playtest by hand first (also Maiko's rehearsal), then Playwright
click-through if it works [unverified: exact OpenCode MCP config syntax —
if MCP setup blocks you, the by-hand playtest is the real test].
**Success:** playthrough finishes, 0 console errors (F12 → Console).
**Commit:** `git commit -m "v1 playtest clean: 85 scenes, no console errors"`,
then merge into main and `git tag v1`. 🎉 v1 is FINISHED — everything after
this is adjustment, not building.
