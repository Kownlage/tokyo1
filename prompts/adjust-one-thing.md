# Adjustment — after v1

> POINTER ONLY — do not copy a prompt from here. Read `AGENTS.md` for the
> rules and `game-docs/script.md` for the scene to fix. Do NOT start this
> until `git tag v1` exists.

**The rule for this whole phase: one adjustment at a time. One git commit per
adjustment. Re-run the playtest after each one.** Maiko tells you ONE thing to
fix (e.g. "Day 2, scene 2-3, the image does not match"). Do ONLY that one
thing. Do not fix other things you notice — write them on the list below.
**How:** read the scene file(s) Maiko named + the matching part of
`game-docs/script.md`. Make the smallest change that fixes it. Image: regenerate
ONLY that image from its `image_brief`, save to the same filename in
`src/assets.ts`. Wording: change ONLY the lines Maiko named. Quiz: change the
*wrong choices* (distractors) — never the correct answer or the question.
Play ONLY the changed scene to check it. Commit only the files you changed:
`git commit -m "Adjust: <what, and which scene>"`. Update `NEXT.md` with a
dated line, then stop and report.
**If an adjustment breaks something:** `git revert` that one commit first,
then tell Maiko. **Order (Maiko picks one per run):** (1) image–description
mismatches (alarm-clock scene first if still wrong), (2) style drift,
(3) narration wording — final English rewrite by Gemini, (4) quiz difficulty,
(5) timing / motion.
**Fix-one-thing prompts (Maiko can say these in her own words):**
- `Fix ONLY scenes/<id>.json. Do not touch other scenes or index.html. The problem is: <...>.`
- `Regenerate ONLY the image for scene <id>, from its image_brief. Save to the same file name.`
- `Fix ONLY the quiz in scenes/<id>.json. Next must stay locked until an answer is chosen, and the correct answer must be highlighted. Do not change the question or the correct answer.`

**Adjustment list （直したいことリスト — Maikoがここに書く）**
<!-- - Day 2, scene 2-0: image still shows a person, should be the alarm clock -->
<!-- - Prologue narration feels cheap — reword after v1 -->
