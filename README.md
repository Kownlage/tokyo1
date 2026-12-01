# README — Copy-paste-free starter pack （コピペなしスターターパック）

**For Maiko Atsumi — "3 Days in Tokyo: Everyday Life Through One Family"**

## What this is （これは何？）
This folder is the whole project starter. OpenCode reads `AGENTS.md` automatically, and `NEXT.md` tells it what to do each time — so you do **not** have to copy-paste prompts any more. You type **one line** per session, and nothing else.

## No pasting （貼り付けなし — どう管理するか）
Maiko never pastes a prompt, and never pastes the asset list. The prompt and
the asset paths live in files, and OpenCode reads the files. The chain is:

```
AGENTS.md  (auto-read by OpenCode — short pointer + unchangeable rules)
   ↓ points to
game-docs/script.md  (the FULL prompt + the FULL story, in one file)
   ↓ points to
src/assets.ts  (all 61 media paths, as real code — also as src/assets.js)
   ↓ points to
public/assets/  (the actual files, exact filenames from src/assets.ts)
NEXT.md  (what step is next — the only file OpenCode is told to act on)
```

**To change the prompt, edit exactly one place: `game-docs/script.md`.**
To change a picture, swap the file in `public/assets/` — never rename it.
`prompts/*.md` are pointers only: they say which session step to do, they
hold no prompt text. `AGENTS.md` holds only the rules that must never change.

## How to use it （使い方 — 3 steps）

### 1. Copy this folder to your PC
Copy the whole `project-starter` folder to your computer and rename it to `tokyo-family-vn/`:

```bash
# on your PC, in the folder where you want the project
cp -r project-starter tokyo-family-vn
cd tokyo-family-vn
```

If you already made `tokyo-family-vn/` during setup (Steps 0–8 of the setup guide), copy the files from this pack **into** that folder instead — do not create a second project folder. The `game-docs/script.md` here is now the FULL script for "3 Days in Tokyo" (Part 1 = prompt, Part 2 = story); if you already pasted your own full script into `game-docs/script.md`, keep the version with the most complete story, and tell Muse which one to keep.

### 2. Open it in OpenCode
```bash
cd tokyo-family-vn
opencode
```
Make sure the Gemini model is selected (`/models` → a Gemini Flash model).

### 3. Type ONE line — every time
```
Read NEXT.md and do the current step, then update NEXT.md.
```
That is the whole command. OpenCode reads `NEXT.md`, finds the step marked `▶ CURRENT`, reads the pointer file for that step (`prompts/*.md`), then reads `AGENTS.md` + `game-docs/script.md` + `src/assets.ts` for the real instructions, does only that step, updates `NEXT.md` (marks it done, moves `▶ CURRENT` to the next step, writes a 3-line report), then stops and reports to you.

**Next session, type the same one line again.** That is all the copy-paste there is.

## What is inside （中身）
| File | What it does |
|---|---|
| `AGENTS.md` | Short pointer OpenCode reads automatically + the 6 unchangeable rules. The real prompt lives in `game-docs/script.md`. |
| `NEXT.md` | The single progress file. The topmost `▶ CURRENT` line is where the project is. |
| `game-docs/script.md` | **The prompt + the full story in one file.** Part 1: how to build (format, 5 mechanics, style lock, asset + image rules, stop rule). Part 2: Prologue, Day 1 (5 quizzes), Day 2 (4 quizzes + 4 train facts), Day 3 (4 quizzes), finale — exact dialogue, quiz options, failure lines, reveals. |
| `src/assets.ts` (+ `src/assets.js`) | The single source of truth for media paths — the full `ASSETS` object, 61 files, exact filenames. OpenCode reads this file; Maiko never pastes it. |
| `prompts/session-2-script-scenes.md` | Session 2 pointer: scene data, Day 1 → Day 2 → Day 3. |
| `prompts/session-3-images.md` | Session 3 pointer: the 61 images, 1-image test first, 3-layer rule, 5-item checklist. |
| `prompts/session-4-engine-playtest.md` | Session 4 pointer: the engine + full 85-scene playtest, `git tag v1`. |
| `prompts/session-5-videos.md` | Session 5 pointer: the 1 video only (Shinjuku crowd), LAST. |
| `prompts/adjust-one-thing.md` | After v1: one change at a time, one commit, re-test. |
| `game-docs/characters.md` | Character list (Sister / Father / Brother / Mom / Mugi). |
| `game-docs/culture-facts.md` | Culture facts for annotations (Shibuya piezoelectric fact flagged for fact-check). |
| `game-docs/assets-list.md` | Human-readable summary of the 61 files — `src/assets.ts` wins if they disagree. |
| `scenes/_template.json` | One real Prologue example of the scene JSON format. Copy its shape for every scene. |
| `scene-image-map.md` | Image briefs + the 5-item acceptance checklist. |
| `public/assets/` | The actual media files go here, exact filenames from `src/assets.ts`. |
| `docs/`, `tools/` | Empty folders — `docs/credits.md` (image credits) and `tools/nano_banana.py` go here in Session 3. |

## If OpenCode asks you a question （質問されたら）
- **"Which model / provider?"** → Gemini Flash (the one you already connected). Do not switch models unless the step says so.
- **"Can I change the story / a quiz answer?"** → No, unless you asked for that change in this step. Say: `Do not change the story or quiz answers. Do only the step in NEXT.md.`
- **"The image quota / API failed"** → Say: `Stop, report the exact error, and do not retry.` Then check the fallback in `prompts/session-3-images.md` (FLUX free route or a real photo, or Google AI Studio by hand).
- **"Should I do the next step too?"** → No. Say: `Stop. Update NEXT.md and report.` One step per run — that is what keeps the project from running away from you.
- **"Where is the prompt / asset list?"** → They are files, not pasted text: prompt + story in `game-docs/script.md`, paths in `src/assets.ts`. Say: `Read game-docs/script.md and src/assets.ts.`
- **Anything else you do not understand** → Say: `Stop and explain in simple words what you need from me.` Then ask Muse in this chat.

## How to check progress yourself （自分で進み具合を見る）
Open `NEXT.md` and look for `▶ CURRENT` — that is the next step. Everything above it marked `✅ DONE` is finished. The "Session reports" section at the bottom has a short report for each finished step.

## Safety （安全）
- No API key is in this pack, and none should ever be added to it. Your Gemini key goes only into OpenCode's `/connect` or a local `.env` on your own computer — never into chat, never into Git.
- `.env` must stay out of Git (the setup guide's `.gitignore` already covers it).
- Total expected spend for v1: $0 if you stay on Gemini free tier + FLUX free tier + real photos. [unverified: exact Nano Banana price, Cloudflare request format, OpenCode Playwright MCP config syntax, Colab tier prices, Meta Model API pricing — see the guide; check before relying on them.]

## If you get stuck
Tell Muse in this chat: which step `NEXT.md` says is current, and the exact error OpenCode showed. That is enough to help.
