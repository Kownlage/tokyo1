# AGENTS.md — 3 Days in Tokyo: Everyday Life Through One Family

> **No pasting rule — Maiko never pastes a prompt.** OpenCode reads this file
> automatically. This file points to `game-docs/script.md` (the full prompt +
> story) and `src/assets.ts` (all media paths). To start, Maiko only types:
> `Read NEXT.md and do the current step, then update NEXT.md.`

## File chain （ファイルのつながり）
- `AGENTS.md` (this file) — auto-read by OpenCode. Short pointer + the rules
  below that must never change.
- `game-docs/script.md` — **the prompt and the story, in one file.** Read it
  fully before writing ANY code. If it disagrees with any other file, it wins
  for story, dialogue, quiz questions and correct answers.
- `src/assets.ts` — the single source of truth for all media paths (61 files).
  Read it, do not retype paths, do not rename files. Also available as
  `src/assets.js` (same object, plain JS).
- `public/assets/` — the actual files, with the exact filenames in
  `src/assets.ts`.
- `NEXT.md` — what step to do now. `prompts/*.md` — short pointers only, one
  per session; they point back here + to `script.md`, they hold no prompt text.

## How to run （進め方）
- At the start of EVERY session, read `NEXT.md` first. Do ONLY the step it
  names as the current step. When done, update `NEXT.md` (mark it done, move
  `▶ CURRENT`, write a 3-line report), then STOP and report to Maiko. Wait for
  her OK before the next step.
- If you are unsure about a step, ask Maiko instead of guessing. Never invent
  story text, quiz answers, prices, or API behaviour.

## Rules that must never change （絶対に変えないルール）
1. **Do not change the script.** Do not change the story, dialogue, quiz
   questions, correct answers, or branch outcomes in `game-docs/script.md`
   unless Maiko says so in that step.
2. **Assets:** every `<img>` and `<video>` MUST reference
   `ASSETS.<category>.<key>` from `src/assets.ts`, and MUST have an `onError`
   handler showing a styled card with the exact expected filename and a
   descriptive caption. Never rename a file slot; swap the file instead.
   Only one video: `shinjuku_crowd_video.mp4` (+ photo fallback); if it is
   missing, the scene must still play with its still image — never crash.
3. **Finish v1 first, then polish.** Build a complete v1 first; draft-quality
   images are OK in v1. One step per run, one adjustment = one commit (after v1).
   **Recommended save rule (Maiko's choice): save after EVERY step, not on a
   timer.** After each step finishes and is checked, run:
   `git add -A && git commit -m "<step name>: <what changed>" && git push`
   This is the safest save: a finished, checked step is saved to GitHub, and a
   broken in-between state is never saved. Do NOT use a timed auto-save — it
   can push a half-finished, broken state.
4. **No secrets.** Never put API keys, passwords, or secrets in any file.
   Never commit `.env`. Read a key from the environment variable only.
5. **English text:** leave the final English rewrite to Gemini (Maiko's rule,
   2026-11-27). **Model:** Gemini (Flash) for ~80% of the work; switch to
   Claude Sonnet API or GPT-6.2 Sol API ONLY for a hard logic bug Gemini cannot
   fix, then switch back. [unverified: exact model IDs in OpenCode's `/models`
   picker; exact OpenCode MCP config syntax for Playwright MCP.]
6. **After every change,** run the game in the browser and check the changed
   scene actually works. Report what you checked.
