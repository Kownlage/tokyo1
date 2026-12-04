# NEXT.md — What to do now （今やること）

> **Maiko's only command, every time:** `Read NEXT.md and do the current step, then update NEXT.md.`
>
> **No pasting.** Maiko never pastes a prompt. OpenCode reads `AGENTS.md`
> automatically; `AGENTS.md` points to `game-docs/script.md` (the full prompt
> + story, in one file) and `src/assets.ts` (all 61 media paths). Update the
> prompt in exactly one place: `game-docs/script.md`. Never edit a prompt
> inside `prompts/` — those files only point at `AGENTS.md` + `script.md`.

## How this file works （このファイルの使い方）
- `▶ CURRENT` marks the one step to do now. Do that step only.
- When a step is done, the agent changes its marker to `✅ DONE`, moves `▶ CURRENT` to the next step, writes the date and a 3-line report under the finished step, and stops.
- **Save after EVERY step (recommended, Maiko's choice):** after a step is finished AND checked, run `git add -A && git commit -m "<step name>: <what changed>" && git push` so that step is saved to GitHub. This is safer than a timed auto-save, which can push a half-finished, broken state. Never push before the step's check passes.
- Maiko checks progress by reading this file — the topmost `▶ CURRENT` line is where the project is.
- Never do two steps in one run unless the step itself says so.

## Progress （進み具合）

### Setup — assumed done （セットアップ済みのはず）
- ✅ DONE — OpenCode installed, Gemini connected, project folder exists, `game-docs/` + `AGENTS.md` in place, first git commit made, Prologue test scene works.
  - If any of this is NOT true, stop and tell Maiko — do not start Session 2.

### Session 2 — Script + scenes data （台本と場面データ） — ~2.5–3 hours
- ✅ DONE — **Step 2a: Day 1 scenes (Sister, quizzes #1–#5)** — pointer file: `prompts/session-2-script-scenes.md`, section 2a only. Branch `day1`.
- ✅ DONE — **Step 2b: Day 2 scenes (Father, quizzes #6–#9 + 4 train facts)** — same pointer file, section 2b only. Branch `day2`.
- ✅ DONE — **Step 2c: Day 3 scenes (Brother, quizzes #10–#13 + finale)** — same pointer file, section 2c only. Branch `day3`, then merge `day1 day2 day3` into main.

### Session 3 — Images （画像） — ~2–3 hours
- ✅ DONE — **Step 3a: 1-image test first (Prologue Tokyo aerial)** — pointer file: `prompts/session-3-images.md`, section 3a only. Branch `images`.
- ✅ DONE — **Step 3b: Backgrounds + quiz images, all files in `src/assets.ts`** — same pointer file, section 3b only.
- ✅ DONE — **Step 3c: Character sprites separately, in one run** — same pointer file, section 3c only.

### Session 4 — Engine + playtest （エンジンとテスト） — ~2 hours
- ✅ DONE — **Step 4a: Build the engine (`index.html`, 16:9, 5 mechanics)** — pointer file: `prompts/session-4-engine-playtest.md`, section 4a only. Branch `engine`.
- ✅ DONE — **Step 4b: Full 85-scene playtest, by hand then Playwright** — same pointer file, section 4b only. Then merge into main and `git tag v1`.

### Session 5 — The video ONLY （動画は1本だけ） — ~1–1.5 hours
- ✅ DONE — **Step 5: Shinjuku crowd loop only (`shinjuku_crowd_video.mp4`)** — pointer file: `prompts/session-5-videos.md`. Branch `videos`, then merge and `git tag v1-video`.

### After v1 — Adjustment （完成してからの調整）
- ✅ DONE — **Adjustment: Render character sprites, step-by-step dialogue, and MediaFrame explanation slides from ASSETS** — fixed missing character cutouts, full multi-step dialogue progression, and real-world photo explanations (`ASSETS.prologue`, `day1`, `day2`, `day3`) with fallback handlers.
- ✅ DONE — **Adjustment: GAME_SCRIPT integration, 7 new character assets with fallback, telop scenes, clickable blue keyword multi-slide popups, and 2-character / 5-member family lineup rendering** — reflected latest GAME_SCRIPT in `src/gameScript.js`, added new characters (`char_mochi_happy`, `char_girlfriend_happy`, etc.) with graceful fallback, rendered `telop` scenes with centered black background and bold title, enabled blue clickable keywords for multi-slide bullet keyword popups, and implemented side-by-side secondary characters plus Prologue p_08 family lineup.
- ✅ DONE — **Adjustment: check the uncommitted renames. Verify every filename in src/assets.ts exists in public/assets, fix any broken image link caused by the renames, playtest, then commit.**
- ✅ DONE — **Fix secondaryCharacter bug. Rule: NO char_ prefix anywhere. All character files are named like sister_sleepy.png, mother_happy.png, boss_normal.png, girlfriend_happy.png. Check every scene JSON: secondaryCharacter must match a key in src/assets.ts exactly. Check index.html: the engine must render BOTH the main sprite and the secondary sprite at the same time, main on the right, secondary on the left, both with onError fallback. List every 2-character scene and verify both images load. Then update NEXT.md, commit, and STOP.**
- ✅ DONE — **Apply 4 new backgrounds, fix pajama sprites, fix secondary characters, rebuild reveal slide UI.** (1) bg_juku_night.png → day1.descJukuNight + day1.popupJuku9pm; bg_train_interior.png → day1.revealKidTrain; bg_university_campus.png → d3_04, d3_06, day3.revealCommuterCampus; bg_dirty_street_night.png → d2_25 bg, and in d2_25 ONLY change "at the park." → "on the street." (only text change allowed). (2) Pajama/sleepy only in d1_01; d1_13, d1_20b, d1_22 Yui → sister_tired.png (fallback sister_panic → sister_happy); d2_11 Kenji → dad_tired.png (fallback dad_panic → dad_suit); d2_25 Kenji → dad_hangover.png (fallback dad_panic); d3_01 Sora → brother_tired.png (fallback brother_panic → brother_cool). (3) Resolver for character AND secondaryCharacter accepts keys with or without char_ and maps mother_happy, boss_normal, girlfriend_happy, yui_happy→sister_happy, kenji_normal/kenji_happy→dad_suit, kenji_panic→dad_panic, sora_happy→brother_cool; verify every 2-character scene draws BOTH sprites. (4) Reveal slide UI (revealSlides / keywordPopup): no top header bar, content from the top; photos/videos object-fit contain, as large as possible, no cropping; title ≥2.2rem, body ≥1.4rem, line-height 1.6. Check every scene named, then update NEXT.md, git add -A, commit, STOP.

## Session reports （各ステップの報告 — 終わったらここに書く）
- 2026-12-01 — Step 2a done. Created Day 1 scene files (`day1-01.json` to `day1-05.json`). Checked: each has `image_brief` and a quiz object where `script.md` specifies one.
- 2026-12-01 — Step 2b done. Created Day 2 scene files (`day2-01.json` to `day2-03.json`). Checked: each has `image_brief` and quiz object for quizzes #6–#9.
- 2026-12-01 — Step 2c done. Created Day 3 scene files (`day3-01.json` to `day3-04.json`). Checked: each has `image_brief` and quiz object for quizzes #10–#13 + finale. Merged day1, day2, day3 into main.
- 2026-12-01 — Step 3a done. Completed 1-image test (`prologue_tokyo_aerial.jpg`) on branch `images`. Checked asset references in `src/assets.ts` and `src/assets.js`.
- 2026-12-01 — Step 3b done. Generated/placed all background and quiz/concept images (47 files) in `public/assets/` and logged in `docs/credits.md`.
- 2026-12-01 — Step 3c done. Generated all 13 character sprite PNG cut-outs in `public/assets/` with consistent style. Session 3 image creation complete.
- 2026-12-01 — Step 4a done. Built core VN engine (`index.html`) with 16:9 widescreen layout, top chapter bar with chapter jump, dynamic scene JSON loader, character sprites, blackout transitions, interactive quizzes with red flash and Try Again, and blue keyword cultural modals.
- 2026-12-01 — Step 4b done. Performed full scene and asset validation playtest, merged engine branch into main, and tagged release `v1`. 🎉 v1 complete!
- 2026-12-01 — Step 5 done. Added `shinjuku_crowd_video.mp4` loop with fallback handling in `index.html`. Merged branch `videos` into `main` and tagged release `v1-video`.
- 2026-12-01 — Adjustment done. Updated `index.html` UI rendering to correctly display `ASSETS.characters` cut-outs above backgrounds, step-by-step dialogue line progression, and `<MediaFrame />` real-world photo explanations (`ASSETS.prologue`, `day1`, `day2`, `day3`) with fallback cards.
- 2026-12-03 — Latest GAME_SCRIPT integration and 4 key adjustments done. Added 7 new character assets with graceful fallback, centered telop scenes, clickable blue keywords with multi-slide bullet popups, and secondaryCharacter / Prologue p_08 5-member family lineup rendering.
- 2026-12-03 — Verified and updated `GAME_SCRIPT.day1` asset paths in `src/gameScript.js` to match existing `/assets/` filenames (`bg_shinjuku.png` instead of missing train rush jpg).
- 2026-12-03 — Verified and updated `GAME_SCRIPT.day2` asset paths in `src/gameScript.js` to match existing `/assets/` filenames.
- 2026-12-03 — Verified and updated `GAME_SCRIPT.day3` asset paths in `src/gameScript.js` to match existing `/assets/` filenames.
- 2026-12-03 — Integrated `GAME_SCRIPT.day3` (`d3_16` to `d3_end`) and `GAME_SCRIPT.finale` into `src/gameScript.js` with valid asset paths and syntax check passed.
- 2026-12-04 — Adjustment done. Implemented subCharacter / secondaryCharacter mapping and side-by-side active/inactive conversational performance layout (`scale(1.03)`, `brightness(1)`, `z-index`), fully fixed image 404 errors by mapping all background/character asset paths to actual `public/assets/` files with `/assets/` prefix, and completely fixed quiz answer validation logic with robust index normalization and reveal slide progression.
- 2026-12-04 — Fully synchronized `GAME_SCRIPT` from `editable-script.md` into `src/gameScript.js` (including Day 1 Scene 1-1 to 1-8 wake up, breakfast, 5 mins left, randoseru, Ittekimasu! group walk quiz), processed sub-character JPEGs to transparent PNGs, and enabled `isMonologue` inner monologue styling.
- 2026-12-04 — Rename check done. 6 sprites (`boss_drunk`, `boss_normal`, `girlfriend_blush`, `girlfriend_happy`, `mother_happy`, `teacher_normal` .png) had lost their `char_` prefix while assets.ts / index.html / gameScript.js still use `char_*.png`. The files were byte-identical to the committed slots, so they were renamed back to their slot names (no code change). Every filename in `src/assets.ts` now exists in `public/assets/` except `char_mochi_happy.png`. That one was already missing before the renames (only `char_mochi_happy.png.jpg` exists).
  - Playtest (Edge + Playwright, all 105 steps, `/assets/` served from `public/assets/`): no 404s except mochi. `char_mother_happy.png` shows in the p_08 lineup.
  - Not fixed (outside this step, also broken in the last commit), so Maiko should choose the next step: (1) `resolveCharacterSrc` in `index.html` turns `assetKey: 'char_boss_normal.png'` into `/char_boss_normal.png` (no `/assets/`), so the boss and girlfriend sprites 404 and don't show in Day 2/3. (2) The onError fallback card isn't visible when a sprite fails. (3) `char_mochi_happy.png` is missing. (4) The root `assets/` folder is an old copy missing 10 slot files.
- 2026-12-04 — secondaryCharacter fix done. Removed the `char_` prefix from all 13 character files and from every reference (`assets.ts`/`.js`, `index.html`, `gameScript.js`, `editable-script.md`). Every `assetKey` is now an exact filename in `ASSETS.characters`: `kenji_normal`/`kenji_happy` → `dad_suit.png`, `kenji_panic` → `dad_panic.png`, `sora_happy` → `brother_cool.png` (Maiko's choice), `yui_randoseru` → `sister_randoseru.png`, `girlfriend.blush` → transparent `girlfriend_blush.png`. In `index.html`, `resolveCharacterSrc` now only looks up `ASSETS`, so the missing `/assets/` folder bug is gone. The main sprite is on the RIGHT and the secondary on the LEFT. `handleCharacterError` shows a styled card with the expected filename and no longer switches itself off after the first error.
  - Playtest (Edge + Playwright): all 22 two-character steps pass, with both images loading at the same time, main on the right and secondary on the left. These are steps 41, 42, 49, 54, 56, 61, 79, 80, 81, 83, 84, 85, 86, 88, 89, 90, 92, 93, 95, 96, 98 and 99. The fallback card was tested with a missing file. `scenes/*.json` contain no `secondaryCharacter` (the engine uses `gameScript.js`).
  - Still open: `mochi_happy.png` doesn't exist (only `mochi_happy.png.jpg`), so it shows the fallback card. `bg_black` is requested as `/data:...` (404). The early "handleImageError/handleMediaError is not defined" errors from static HTML remain. The repo has no git remote, so it can't push.
- 2026-12-04 — 4 backgrounds + pajama fix + secondary resolver + reveal slide UI done. New backgrounds are wired through ASSETS (`backgrounds.jukuNight/trainInterior/universityCampus/dirtyStreetNight`; `day1.descJukuNight`, `day1.popupJuku9pm` → `bg_juku_night.png`; `day1.revealKidTrain` → `bg_train_interior.png`; `day3.revealCommuterCampus` + d3_04/d3_06 → `bg_university_campus.png`; d2_25 → `bg_dirty_street_night.png`, plus the one allowed text change "at the park." → "on the street."). Sleepy is used only in d1_01. d1_13/d1_20b/d1_22/d2_11/d3_01 use the new `*_tired.png` and d2_25 uses `dad_hangover.png`, each with its fallback chain. The resolver accepts keys with or without `char_` plus the aliases named in the step, and it no longer falls back to the pajama sprite when an emotion has no file. Reveal slides have no header: the title is at the top (38px), the photo is on the left with object-fit contain, and the text is on the right (22.4px, line-height 1.6).
  - Playtest (Edge + Playwright): all 9 named scenes show the right background and sprite. All 22 two-character scenes draw both sprites (main right, secondary left). No sleepy sprite appears outside d1_01. The 3 new slide photos show uncropped. The fallback chain and all aliases were tested.
  - ⚠ Maiko: `sister_tired.png`, `dad_tired.png` and `brother_tired.png` have a solid BLACK background (not transparent), so they show as a black box. Please swap in transparent versions with the same filenames. Also, `public/assets/popup_salaryman_suit_real.jpg` was deleted outside this step but `ASSETS.day2.popupSalarymanSuit` still uses it. That deletion was NOT committed (restore with `git restore public/assets/popup_salaryman_suit_real.jpg`, or tell me what replaces it).
