# Session 3 — Images — ~2–3 hours

> POINTER ONLY — do not copy a prompt from here. Read `AGENTS.md` for the
> rules and `game-docs/script.md` (Part 1, image rule) + `src/assets.ts` for
> the exact filenames, then do ONLY the section `NEXT.md` names as current.
> When done, update `NEXT.md` and stop.

**Goal:** every scene has its OWN image, matching its description. 61 files
in `src/assets.ts` — 6 backgrounds, 13 sprites, 4 prologue, 15 Day 1, 14 Day 2,
9 Day 3 — in `public/assets/`. No generic background reused; no real photo of
a person as a character.
**Steps:** 3a 1-image test FIRST (Prologue Tokyo aerial) — branch `images`;
3b backgrounds + quiz images, one day at a time, per-scene loop (copy
`image_brief` → choose route → generate/pick → 5-item checklist →
save to the exact filename in `src/assets.ts` → log in `docs/credits.md`);
3c character sprites separately, in ONE run, same style words so faces do not drift.
**Routes:** character faces → Nano Banana (`tools/nano_banana.py`,
`gemini-2.5-flash-image`, Pro `gemini-3-pro-image-preview`) — 1-image test
first, Gemini image quota was 0 in Nov 2026, fallback Google AI Studio by hand;
backgrounds → FLUX via Cloudflare Workers AI (`flux-1-schnell`, free) or real
photos (Pakutaso / Pexels / Unsplash). [unverified: exact Nano Banana price,
Cloudflare request format — check before a big run.]
**Oversleeping rule:** Day 2, 7:45 AM = alarm clock, NOT a person.
**Stop rule:** checklist pass = keep it, even if not the dream image.
**Commit:** `git commit -m "Images: Day 1 backgrounds + quiz images"` (per day).
