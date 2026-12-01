# Scene → Image Map — God's-Eye View
## Rule: one image = one description. No generic background, no personal photo.

**The problem Maiko reported (2026-11-30):** an image did not match its
description — e.g. a scene about being late / oversleeping showed a photo
of herself, which made no sense. That happens when one background photo
is reused for a whole scene, or when a real photo of a person is used as
a character.

**The fix, in one sentence:** every quiz and every description gets its
OWN image brief, and the image is checked against the description
before it is used.

## The 3-layer rule (never mix layers)

| Layer | What it is | What it must NOT be |
|---|---|---|
| 1. Background | The PLACE: classroom, station, Shibuya, home | A person as the main subject |
| 2. Character sprite | Yui / Kenji / Sora / Mugi, anime-style, transparent PNG | A real photo of Maiko or any real person |
| 3. Quiz / concept image | The THING the question is about | A generic pretty photo |

A quiz image must answer, in 3 seconds: **"What is this question about?"**
If it does not, it is the wrong image — replace it, do not keep it.

## How to use this file in OpenCode

1. In each `scenes/*.json`, add a field `image_brief` copied from this file.
2. Generate / pick the image ONLY from that brief.
3. Before saving, check: does the image show the object / action in the
   brief, and nothing that contradicts the text? If no, regenerate.
4. Never use a photo of Maiko, a selfie, or a photo with a recognisable
   real face as a character or as a quiz image.

## Image briefs

### Prologue — God's-Eye zoom
| Step | Description | Image brief |
|---|---|---|
| P1 | Earth from space | Earth from space, blue, day side, no text |
| P2 | Japan from above | Japan archipelago from above, clear day |
| P3 | Tokyo from above | Tokyo skyline aerial, Tokyo Tower visible, bright summer |
| P4 | Tanaka apartment | Small Tokyo apartment building, exterior, daytime, gold windows |

### Day 1 — Yui (elementary school)
| Step | Description / quiz | Image brief |
|---|---|---|
| 1-1 | Morning, randoseru quiz: what is in the randoseru? | A red / black randoseru backpack on a school desk, close-up, no face |
| 1-2 | Uwabaki: indoor shoes at school | A row of uwabaki indoor shoes in a school shoe locker |
| 1-3 | Kyūshoku: school lunch serving | Children serving school lunch in a classroom, trays and serving bowls, faces not close-up |
| 1-4 | Sōji: cleaning time | A classroom with brooms and dustpans, students cleaning, wide shot |
| 1-5 | Annotation: 1,026 kanji | A blackboard with kanji characters written on it, close-up |
| 1-6 | Juku: cram school after school | A juku classroom at dusk, desks and textbooks, no face close-up |
| 1-7 | 9 PM walk home | A quiet residential street at night, vending machine glowing, a small figure walking away from camera |

### Day 2 — Kenji (salaryman father)
| Step | Description / quiz | Image brief |
|---|---|---|
| 2-0 | Morning, oversleeping / late — **the reported mismatch** | An alarm clock showing a late time on a bedside table, messy bed in background. NO photo of a person, NO selfie, NO Maiko. The subject is the CLOCK, not a person. |
| 2-1a | Transport branch: Car | A car stuck in expressway traffic jam, view through windshield, brake lights |
| 2-1b | Transport branch: Taxi | A taxi meter showing ¥4,380, close-up, through the window a traffic jam |
| 2-1c | Transport branch: Bicycle | A bicycle on a narrow back street in Tokyo, morning |
| 2-1d | Transport branch: Train (success) | A crowded train interior, passengers standing close together, 180% crowding feel, no face close-up |
| 2-2 | TPO fashion quiz: what to wear? | A suit, shirt and tie laid out on a bed, next to casual clothes — the CHOICE is visible |
| 2-3 | Chien shōmeisho quiz: delay certificate | A paper delay certificate (chien shōmeisho) held in a hand, train station in background, text blurred |
| 2-4 | Kamiza / shimoza quiz: where to sit? | A meeting room table, seats at the far end (kamiza) and near the door (shimoza) clearly visible |
| 2-5 | Annotation: otoshi (the small dish) | A small otoshi appetiser dish on an izakaya table, chopsticks beside it |
| 2-6 | Nomikai: drinking with colleagues | An izakaya interior at night, glasses and small dishes on a table, warm light |
| 2-7 | Shihatsu: going home to an angry wife | A house front door at night, one warm light in a window, a man standing outside the door |

### Day 3 — Sora (college brother)
| Step | Description / quiz | Image brief |
|---|---|---|
| 3-1 | Shibuya date, arrives 20–30 min early | Shibuya Scramble Crossing, wide shot, many people, daytime |
| 3-2 | Annotation: Shibuya crowd | The same crossing from above, crowd moving in all directions |
| 3-3 | Hachiko meeting point | The Hachiko statue at Shibuya, people waiting around it |
| 3-4 | Silent-nod door quiz: how to enter? | A Japanese restaurant / shop entrance with a noren curtain, a person bowing slightly at the door, seen from behind |
| 3-5 | Oshibori / no tipping | A wet towel (oshibori) rolled on a restaurant table, next to a bill with no tip |
| 3-6 | No trash cans in Tokyo | A clean Tokyo street with NO trash can visible, a person holding an empty drink bottle |
| 3-7 | Finale: "Tsuki ga kirei desu ne" | A full moon over a quiet park at night, two small figures on a bench, seen from behind |

## Nano Banana / FLUX prompt suffix (use on every image)

Add this to every image prompt, so the style stays the same:

`bright saturated summer grade, Ghibli-like, soft light, same style as the other scenes, no text, no watermark`

For a quiz image, add the object first, then the style:
`[object from the brief], bright saturated summer grade, Ghibli-like, no text`

## Checklist before an image is accepted

- [ ] Does it show the object / action in the brief?
- [ ] Does it contradict the text? (e.g. daytime photo for a night scene = reject)
- [ ] Is there a real recognisable person in it? (yes = reject for characters/quizzes)
- [ ] Is the same photo used for two different descriptions? (yes = replace one)
- [ ] Can a stranger tell what the scene is about in 3 seconds?

If any answer is wrong, regenerate or re-pick — do not keep a mismatched
image because it looks pretty.
