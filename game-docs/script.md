# Script + Prompt — 3 Days in Tokyo: Everyday Life Through One Family

> **This file IS the prompt and the story, in one place.**
> Maiko updates the prompt HERE — in this file only. She never pastes a prompt
> anywhere. OpenCode reads `AGENTS.md` automatically, `AGENTS.md` points here,
> and this file points to `src/assets.ts` for all media paths.
> If this file and any other file disagree, **this file wins** for story,
> dialogue, quiz questions and correct answers.

---

## PART 1 — THE PROMPT (how to build it)

**Role / goal:** Build a 16:9 widescreen, presentation-ready interactive visual
novel web app titled **"3 Days in Tokyo: Everyday Life Through One Family"**,
for a live 30-minute cultural presentation to an American university audience.
**Format:** full-viewport 16:9, `max-w-[1440px] mx-auto aspect-video`, fonts
Inter / Plus Jakarta Sans, readable on a classroom projector. Top bar (always
visible): left — title badge `3 Days in Tokyo` + chapter progress (`Prologue`,
`Day 1: Sister`, `Day 2: Father`, `Day 3: Brother`); right — Quick Chapter Jump
pills/dropdown + a `Next / Click Anywhere` prompt indicator.
**Navigation:** mouse click AND keyboard Space / Right Arrow to advance
(Left Arrow to go back). **Tech:** HTML / CSS / JS, single `index.html` engine
that reads scene data — do not hard-code scene text into the engine.
Run locally: `python3 -m http.server` in the project root, then open
http://localhost:8000

**The 5 mechanics — implement ALL of them:**
1. **Dialogue & character sprites:** bottom semi-transparent dialogue box with
   speaker name + expressive dialogue text + a central/side character sprite
   (`<img>` with a clean illustrated fallback avatar + filename badge if the
   local file is not loaded yet). NPCs (Mom, Wife, Teacher, Boss, Friends,
   Girlfriend) appear ONLY as clean speech bubbles — no extra character sprites.
2. **Blackout time-skip transitions:** full-screen black fade
   (`bg-black text-white`) with centred timestamp/location text
   (e.g. `— 8:10 AM: Arriving at School —`), advancing on click.
3. **Full-screen "⚡ HERE'S A QUIZ!" mode:** dramatic transition with large,
   clickable multiple-choice cards (2 or 3 options). Wrong answer: screen
   flashes red (`animate-pulse bg-red-600/30`), sprite switches to
   `panic`/`hangover`, the exact scripted failure explanation is shown, plus a
   prominent **Try Again** button. Correct answer: a structured **Description
   Slide** with a large top photo/video frame (16:9 or 4:3) and a clean bottom
   `Description` box.
4. **Fixed-image multi-step comment slides:** one large image stays fixed on top
   while clicking advances through 2–3 sequential commentary boxes underneath,
   with a `1/3`, `2/3`, `3/3` step indicator.
5. **Clickable blue-underlined keywords**
   (`<button class="text-blue-600 underline font-bold">`): clicking opens a
   **Cultural Pop-up Modal** with a dedicated photo, English explanation, and a
   `Close` button before continuing.

**Style lock (named terms, never re-describe them):** clean modern
anime-inspired visual novel, crisp typography, smooth transitions. Backgrounds:
bright saturated summer grade, Ghibli-like real-photo texture, slow drone
push-in camera on every scene. Characters: anime-style transparent PNG sprites
on a SEPARATE layer from backgrounds — parallax + gentle sway. Never bake a
character into a background image. Style suffix for EVERY image prompt:
`bright saturated summer grade, Ghibli-like, soft light, same style as the
other scenes, no text, no watermark`. For a quiz image, put the object first,
then the style: `[object from the brief], bright saturated summer grade,
Ghibli-like, no text`.

**Assets — do NOT paste paths here:** all media paths live in `src/assets.ts`
— read that file, do not retype paths, do not rename files. Every `<img>` and
`<video>` MUST reference `ASSETS.<category>.<key>` and MUST have an `onError`
handler showing a styled card with the exact expected filename and a
descriptive caption. Only one video in this game: `shinjuku_crowd_video.mp4`
with photo fallback `shinjuku_crowd_fallback.jpg`; if the video is missing, the
scene must still play with its still image — never crash on a missing video.

**Image rule — one image = one description:** every quiz and every description
gets its OWN image (briefs in `scene-image-map.md`). 3 layers, never mixed:
(1) Background = the PLACE, never a person as the main subject;
(2) Character sprite = anime transparent PNG, never a real photo of Maiko or
any real person; (3) Quiz / concept image = the THING the question is about,
never a generic pretty photo. A quiz image must answer in 3 seconds: "What is
this question about?" The oversleeping / late scene (Day 2, 7:45 AM) must show
an alarm clock showing a late time on a bedside table, messy bed in
background. NO photo of a person, NO selfie, NO Maiko. The subject is the
CLOCK, not a person. Before an image is accepted, run the 5-item checklist in
`scene-image-map.md`.

**No shortcuts in the story:** show every step from waking up to going to bed.
Between quizzes, add 1–2 lines of bridge narration so the story flows. Do not
skip a scene just because it has no quiz. (Maiko's rule, 2026-11-30.)
**Do NOT change:** the story, dialogue, quiz questions, correct answers, or
filenames in `src/assets.ts`. **Finish v1 first, then polish:** build a
complete v1 first; draft-quality images are OK in v1. **Stop rule:** do ONLY
the step in `NEXT.md`, then update `NEXT.md`, then STOP and report.
**English text:** leave the final English rewrite to Gemini (Maiko's rule,
2026-11-27). **Model:** Gemini (Flash) for ~80% of the work; switch to Claude
Sonnet API or GPT-6.2 Sol API ONLY for a hard logic bug Gemini cannot fix, then
switch back. [unverified: exact model IDs in OpenCode's `/models` picker;
exact OpenCode MCP config syntax for Playwright MCP.]

**Story order:** Prologue → Day 1: Sister (5 quizzes) → Day 2: Father
(4 quizzes + 4 train facts) → Day 3: Brother (4 quizzes) → Finale:
**"Thank You for Experiencing 3 Days in Tokyo! Questions?"** + `Restart
Presentation` button. Narration/dialogue is first-person speech by the day's
character (Sister / Father / Brother).

---

## PART 2 — THE STORY (full script, in order, in English)

> Dialogue in quotes is exact — use it word for word. Lines in [brackets] are
> beats only — write 1–2 lines of bridge narration for them in the session,
> do not skip them.

### PROLOGUE — From the World to a Tiny Tokyo Room

**P-1 — Zoom-In Intro.** Visual: `prologue.globeTokyo`
(`prologue_globe_tokyo.jpg`). Globe zooming into Japan (smaller than
California, yet ~124 million people) → dense Tokyo skyline → a typical
family apartment. [Bridge narration: 1–2 lines, God's-Eye voice.]

**P-2 — 3LDK Floor Plan (fixed image + image swap, 2-step comments).**
- Step 1/2 — image `prologue.madoriBase` (`prologue_madori_base.png`,
  typical Japanese 3LDK apartment floor plan). Comment: *"Here is a typical
  floor plan (Madori) for a Tokyo family of four (parents, a college brother,
  a 3rd-grade sister) plus a small indoor dog. Instead of square feet, rooms
  are measured in Tatami mats—a standard 6-mat bedroom is only about 100 sq ft
  (roughly 9×11 ft)!"*
- Step 2/2 — image swaps to `prologue.madoriBathHighlight`
  (`prologue_madori_bath_highlight.png`, red highlight boxes around the bath
  and toilet). Comment: *"Look at the highlighted areas—in Japan, the
  bath/shower room and the toilet are completely separate rooms! When I first
  came to the U.S., hearing people call the toilet a 'bathroom' felt super
  weird to me—like, 'Wait, there's no bath in there?!'"*

**P-3 — Small Kids' Room & Bunk Bed (direct slide, no dialogue).**
Visual: `prologue.bunkBedReal` (`prologue_bunk_bed_real.jpg`). Description:
**"Small Kids' Room & Bunk Beds (Nidan Bed)"** — *"Because Tokyo has very
limited land and high rent, siblings often share a bedroom instead of getting
private rooms. Bunk beds are super common—in fact, I (the presenter) didn't
even have my own private room until I was in high school!"*

### DAY 1 — 3rd-Grade Elementary School Sister (5 quizzes)

**1-1 — Morning & Randoseru.** Background: `backgrounds.homeRoom`
(`bg_home_room.png`). Alarm SE (`RIIIIING!`) → `characters.sister.sleepy`
(`sister_sleepy.png`): *"Ugh... I'm so sleepy... but I have to go to
school!"* → `characters.sister.happy` (`sister_happy.png`): *"Good morning,
Mom!"* → Mom bubble: *"Morning! Here's your breakfast—rice, miso soup, and
grilled fish."* → `characters.sister.panic` (`sister_panic.png`): *"Oh no!
I'm gonna be late!"* → `characters.sister.randoseru`
(`sister_randoseru.png`): *"Got my [Randoseru]!"*
- Keyword **[Randoseru]** → modal, photo `day1.popupRandoseru`
  (`popup_randoseru_real.jpg`): the sturdy leather backpack used for all 6
  years of elementary school (~$350–$450, often bought by grandparents).
- Follow-up slide, photo `day1.descSeifuku` (`desc_seifuku_real.jpg`):
  **"School Uniforms (Seifuku)"** — *"Public elementary kids usually wear
  casual clothes, but almost all Japanese middle and high school students wear
  strict school uniforms."*

**1-2 — Commute, QUIZ #1.** `sister_randoseru.png`: *"Alright, I'm off!
Ittekimasu!"*
- ⚡ **QUIZ #1: How does she go to elementary school?**
  - **A (Correct):** Walk in a group with neighborhood kids (*Shudan Toko*)
  - **B (Wrong):** Take the train alone → red flash + `sister_panic.png`:
    *"My public elementary school is right in my neighborhood—no train
    needed!"*
  - **C (Wrong):** School bus / Parent drop-off → red flash +
    `sister_panic.png`: *"Public elementary schools don't have school buses,
    and driving kids to school is against the rules!"*
- Correct reveal, photo `day1.revealShudanToko`
  (`reveal_shudan_toko_real.jpg`): strict neighborhood school districts
  (*Gakku*) and walking in organized student groups without adults.

**Blackout:** `— 8:10 AM: Arriving at School —`

**1-3 — Arrival → Shoes, QUIZ #2 → Name Tag → Assembly.**
Background: `backgrounds.schoolClassroom` (`bg_school_classroom.png`).
Step 1 (`sister_happy.png`): *"Yay! We finally arrived!"* Step 2
(`sister_panic.png`): *"Oh my gosh!! We only have five minutes before the
bell rings!!"*
- ⚡ **QUIZ #2: What must Japanese students do when entering the school
  building?**
  - **A (Correct):** Change into white indoor shoes (*Uwabaki*)
  - **B (Wrong):** Walk in with outdoor shoes → red flash + Teacher bubble
    *"HEY! NO OUTDOOR SHOES INSIDE!!"* + `sister_panic.png`: *"You got yelled
    at by a teacher!"*
  - **C (Wrong):** Walk around in just socks → red flash + Teacher bubble
    *"PUT YOUR INDOOR SHOES ON RIGHT NOW!!"* + `sister_panic.png`: *"Walking
    in socks is against school rules!"*
- Correct reveal, photo `day1.revealUwabaki` (`reveal_uwabaki_real.jpg`):
  switching from outdoor shoes to white *Uwabaki* at the entrance, plus a 3rd
  separate pair just for PE (*Taiikukan-baki*).
- Follow-up slide, photo `day1.descNafuda` (`desc_nafuda_real.jpg`):
  **"Name Tags (Nafuda)"** — *"Students pin cloth name tags with their grade
  and class onto their shirts inside school (often removed outside school for
  safety)."*
- Dialogue — Teacher bubble: *"Everyone, line up! Today we have
  [Zenkoshukai] (School Assembly)!"* → `sister_panic.png`: *"Ugh,
  [Zenkoshukai]... That's the worst!"*
  - Keyword **[Zenkoshukai]** → modal, photo
    `day1.popupAssemblyTaiikuzuwari` (`popup_assembly_taiikuzuwari.jpg`):
    students lined up in the gym sitting in *Taiiku-zuwari* (hugging knees).
    Standing through long speeches, sitting in *Taiiku-zuwari* (designed to
    stand up quickly, though now known to strain backs), and how Japanese
    schools serve as training grounds for **group harmony and collective
    discipline**.

**1-4 — Morning schedule (fixed image) → pencil case → lunch, QUIZ #3 → cleaning.**
`sister_happy.png`: *"Time for class! Let's check today's schedule."*
- Fixed image, photo `day1.descSchoolTimetable`
  (`desc_school_timetable.jpg`, Maiko 2026-12-04), 2-step comments:
  - Step 1: *"1st to 4th period are in the morning! Students stay in the same
    homeroom classroom all day while teachers rotate."*
  - Step 2: *"Every class is strictly timed to the chime—training punctuality
    and group synchronization from childhood."*
- Follow-up slide, photo `day1.descChalkboard`
  (`desc_chalkboard_fudebako.jpg`): classic green chalkboards, and
  `sister_panic.png` says *"Oh no, I forgot my [pencil case]!"*
  - Keyword **[pencil case]** → modal, photo `day1.popupFudebako`
    (`popup_fudebako_real.jpg`): box-style *Fudebako* pencil cases with
    individual slots for sharpened pencils (mechanical pencils are banned!).
- **Blackout:** `— 12:30 PM: Lunch Time —`
- `sister_happy.png`: *"Ding-dong-dang-dong! Finally lunchtime, I'm
  starving!"*
- ⚡ **QUIZ #3: What is lunch like at a Japanese public elementary school?**
  - **A (Correct):** *Kyushoku* — students wear white aprons and serve a
    school-provided meal to classmates
  - **B (Wrong):** Bring a lunchbox from home every day → red flash +
    *"Actually, everyone eats the exact same school-provided meal!"*
  - **C (Wrong):** Buy food at a cafeteria → red flash + *"Japanese
    elementary schools don't have cafeterias!"*
- Correct reveal, photo `day1.revealKyushoku` (`reveal_kyushoku_real.jpg`):
  *Kyushoku* (nutritionist-planned meals served by student duty teams to
  teach cooperation).
- Follow-up slide, photo `day1.descSojiCleaning` (`desc_soji_cleaning.jpg`):
  **"Cleaning Time (Soji)"** — *"Japanese schools rarely hire janitors (at
  most for restrooms). Right after lunch, all students sweep and wipe down
  their own classrooms and hallways with rags—teaching teamwork and
  responsibility: 'clean up what you use yourself.'"*

**1-5 — Kanji, QUIZ #4 → Juku → night train, QUIZ #5 → home.**
- **Blackout:** `— Afternoon Class: Kanji Test —`
- `sister_panic.png`: *"Oh no, a Kanji test?! I didn't study at all!!"*
- ⚡ **QUIZ #4: How many Kanji characters do students learn in elementary
  school alone (Grades 1–6)?**
  - **A (Wrong):** 100 → red flash + *"Way more than 100!"*
  - **B (Wrong):** 500 → red flash + *"Keep going higher!"*
  - **C (Correct):** About 1,000 (1,026 Kanji!)
- Correct reveal, photo `day1.revealKanjiDrill`
  (`reveal_kanji_drill_real.jpg`): on top of Hiragana (~50) and Katakana
  (~50), Japanese has 2,136 daily-use Kanji — and 1,026 are drilled in
  elementary school through endless "Kanji Drill" homework notebooks.
- **Blackout:** `— 3:30 PM: After School —`
- Friend bubble: *"Hey, wanna hang out and play?"* →
  `sister_randoseru.png`: *"Sorry, I have [Juku] today!"*
  - Keyword **[Juku]** → modal, photo `day1.popupJukuExam`
    (`popup_juku_exam_real.jpg`): cram schools (*Juku*), competitive
    middle/high school entrance exams, and education-focused parents.
- Friend bubble: *"Got it! See you next time!"* →
  `sister_randoseru.png`: *"Bye! Alright, time to go!"*
- ⚡ **QUIZ #5: How does this 3rd-grader get to her distant Juku?**
  - **A (Correct):** Takes the public train all by herself
  - **B (Wrong):** Mom drives her → red flash + *"Mom is busy and Tokyo
    traffic is crazy—kids ride the train solo!"*
  - **C (Wrong):** School bus → red flash + *"No school buses for Juku!"*
- Correct reveal, photo `day1.revealKidTrain` (`reveal_kid_train_real.jpg`):
  how safe Tokyo is — even 8- and 9-year-olds ride trains alone to private
  schools, Juku, and lessons.
- **Blackout:** `— Studying hard at Juku... —`
- `sister_happy.png`: *"Phew, class is finally over! Look at the clock—it's
  already [9:00 PM]! I gotta get home!"*
  - Keyword **[9:00 PM]** → modal, photo `day1.popupJuku9pm`
    (`popup_juku_9pm_real.jpg`): elementary Juku typically runs from 5 PM to
    9 PM — and right before entrance exams, older students study until 10 PM!
- **Blackout:** `— Arriving Home —`
- `sister_happy.png`: *"I'm home! Tadaima!"* → Mom bubble: *"Welcome home!
  Okaeri!"*
- **Blackout:** `— End of Day 1 —`

### DAY 2 — Salaryman Father (4 quizzes + railway showcase + late-night chaos)

**2-1 — Oversleeping → suit → car vs. train, QUIZ #6 → 4 Crazy Train Facts.**
Background: `backgrounds.homeRoom` (`bg_home_room.png`). Alarm SE →
`characters.dad.sleepy` (`dad_sleepy.png`): *"Mmm... What time is it...?"*
→ `characters.dad.panic` (`dad_panic.png`): *"7:45 AM?! I overslept!! Gotta
put on my [suit] right now!!"*
  - Keyword **[suit]** → modal, photo `day2.popupSalarymanSuit`
    (`popup_salaryman_suit_real.jpg`): casual dress codes are still rare in
    corporate Japan — no matter how rushed you are, you must wear a full suit
    and tie.
- `characters.dad.suit` (`dad_suit.png`): *"I'm off! Ittekimasu!!"*
- ⚡ **QUIZ #6: Running late for central Tokyo, which commute is faster?**
  - **A (Correct):** Take the train
  - **B (Wrong):** Drive a car → red flash + `dad_panic.png` + failure photo
    `day2.failTokyoTraffic` (`fail_tokyo_traffic_real.jpg`): *"Driving looks
    faster, but central Tokyo has massive gridlock and almost no office
    parking—taking the train is way faster!"*
- Correct reveal — 4-slide showcase, **"Tokyo Trains: 4 Crazy Facts!"**:
  - Slide 1 (`day2.trainFact1Frequency`, `train_fact_1_frequency.jpg`):
    Trains arrive every **1–3 minutes** during rush hour — no timetable needed!
  - Slide 2 (`day2.trainFact2Lineup`, `train_fact_2_lineup.jpg`): Passengers
    line up in neat rows along platform floor markings with zero pushing.
  - Slide 3 (`day2.trainFact3PackedQuiet`, `train_fact_3_packed_quiet.jpg`):
    Packed shoulder-to-shoulder like sardines, yet dead silent inside (phone
    calls are taboo).
  - Slide 4 (`day2.trainFact4DelayCert`, `train_fact_4_delay_cert.jpg`):
    Conductors apologize over the PA for a 2-minute delay, and station staff
    hand out official **Delay Certificates (*Chien Shomeisho*)** for 5+ minute
    delays.

**2-2 — Office meeting, QUIZ #7 (knock) → QUIZ #8 (humility) → overtime.**
- **Blackout:** `— At the Office —`
- Background: `backgrounds.office` (`bg_office.png`). `dad_suit.png`:
  *"Time for the big client meeting! How many times should I knock on the
  door?"*
- ⚡ **QUIZ #7: What is the proper number of knocks for a Japanese business
  meeting?**
  - **A (Wrong):** 2 times → red flash + `dad_panic.png`: *"In Japan, 2
    knocks is ONLY for checking if someone is inside a bathroom stall!"*
  - **B (Correct):** 3 times
  - **C (Wrong):** 5 times → red flash + `dad_panic.png`: *"5 times sounds
    like an emergency!"*
- Correct reveal, photo `day2.revealOfficeKnock`
  (`reveal_office_knock_real.jpg`): knock 3 times → wait for *"Dozo"* → bow
  and say *"Shitsurei shimasu"* → stand beside your chair until told *"Please
  sit down."*
- `dad_suit.png`: *"The meeting was a huge success!"* → Boss bubble:
  *"Fantastic job! That deal succeeded completely because of you!"*
- ⚡ **QUIZ #8: How should he respond to his boss's praise?**
  - **A (Correct):** *"Not at all! It's all thanks to everyone on the team!"*
    (Deflect & show humility)
  - **B (Wrong):** *"Thank you! I'll keep working hard to grow!"* → red
    flash + `dad_panic.png`: *"Great in the U.S., but in Japan accepting
    praise straight away sounds a bit too bold!"*
  - **C (Wrong):** *"I worked hard, so it's only natural!"* → red flash +
    `dad_panic.png`: *"Way too confident—everyone in the room would freeze!"*
- Correct reveal, photo `day2.revealHumilityProverbs`
  (`reveal_humility_proverbs.jpg`): *Ken-son* (humility as a top virtue) and
  proverbs like *"A wise hawk hides its claws"* and *"The boughs that bear
  most hang lowest."*
- **Blackout:** `— 6:00 PM: Regular Quitting Time —`
- `dad_panic.png`: *"It's 6 PM, but I still have work left... I have to do
  overtime (Zangyo)!"* → slide, photo `day2.descZangyoOvertime`
  (`desc_zangyo_overtime.jpg`): Japan's overtime and *Shachiku*
  ("corporate slave") work culture.

**2-3 — Izakaya, QUIZ #9 (seat) → Otoshi & Nomihodai → missing last train.**
- **Blackout:** `— 8:00 PM: Izakaya (Japanese Pub) —`
- Background: `backgrounds.izakaya` (`bg_izakaya.png`).
- ⚡ **QUIZ #9: Where should the Boss sit at an Izakaya table?**
  - **A (Correct):** *Kamiza* — the seat farthest from the entrance
  - **B (Wrong):** *Shimoza* — right next to the entrance → red flash +
    `dad_panic.png`: *"The seat near the door is for juniors who handle
    orders and food!"*
  - **C (Wrong):** Anywhere randomly → red flash + `dad_panic.png`:
    *"Japanese seating hierarchy is very strict!"*
- Correct reveal, photo `day2.revealKamizaShimoza`
  (`reveal_kamiza_shimoza.jpg`): *Kamiza* (seat of honor) vs. *Shimoza*, plus
  lowering your glass slightly below your boss's when clinking for **Kampai!**
- Follow-up slide, photo `day2.descOtoshiNomihodai`
  (`desc_otoshi_nomihodai.jpg`): **"Otoshi & $8 All-You-Can-Drink
  (Nomihodai)"** — *"No tipping in Japan—instead, you get a mandatory small
  appetizer (Otoshi) as a cover charge (don't complain!). Even better, Japan &
  Asia have amazing 'Nomihodai' (all-you-can-drink) and 'Tabehodai'
  (all-you-can-eat) deals—often just ¥1,000–¥1,500 (~$8–$10) for 2 hours!"*
- **Blackout:** `— After the 2nd & 3rd Bar... —`
- `characters.dad.hangover` (`dad_hangover.png`): *"Oh no... Look at the
  time! We missed the [last train (Shuden)]!!"*
  - Keyword **[last train (Shuden)]** → modal, photo `day2.popupLastTrain`
    (`popup_last_train_real.jpg`): Tokyo trains completely shut down around
    12:30–1:00 AM and don't restart until the **5:00 AM first train**!
- Follow-up slide 1, photo `day2.descKaraokeKaikatsu`
  (`desc_karaoke_kaikatsu.jpg`): **"How People Survive Until 5 AM (Part 1)"**
  — *"1. Long-distance taxis cost $100–$200+, so most avoid them. 2. Instead,
  people sing until 5 AM at cheap overnight Karaoke boxes, or sleep in a
  private flat booth at a 24-hour Internet Cafe like Kaikatsu CLUB for just
  $15–$20 (with free drinks, showers, and manga!)."*
- Follow-up slide 2, photo `day2.descStreetDrinkingChaos`
  (`desc_street_drinking_chaos.jpg`): **"How People Survive Until 5 AM
  (Part 2): The Wild Side of Clean Tokyo!"** — *"3. Drinking in public on the
  street is 100% legal in Japan! Around 2 AM near busy Izakaya streets, people
  buy cheap Konbini drinks and pass out on sidewalks—with occasional vomit too.
  Tokyo is spotless by day, but wild and messy late at night!"*
- **Blackout:** `— End of Day 2 —`

### DAY 3 — University Brother (4 quizzes + Shinjuku video + Konbini + station goodbye)

**3-1 — University commute, QUIZ #10 → no dorms & STEM schedule.**
Background: `backgrounds.homeRoom` (`bg_home_room.png`).
`characters.brother.sleepy` (`brother_sleepy.png`): *"Ugh... I have an 8:50
AM lecture at university today. Time to commute!"*
- ⚡ **QUIZ #10: What is the average one-way commute time for a Japanese
  university student?**
  - **A (Correct):** About 1 hour (50–60 minutes)
  - **B (Wrong):** 5–10 minutes from an on-campus dorm → red flash + *"Most
    Japanese universities don't even have on-campus dorms!"*
  - **C (Wrong):** 30 minutes by car → red flash + *"Japanese universities
    don't have student parking lots!"*
- Correct reveal — 2-slide showcase:
  - Slide 1 (`day3.descUniNoDorms`, `desc_uni_no_dorms.jpg`): unlike U.S.
    colleges, on-campus dorms are extremely rare and student parking lots
    basically don't exist — most students commute ~1 hour by train from home
    or apartments.
  - Slide 2 (`day3.descUniStemSchedule`, `desc_uni_stem_schedule.jpg`):
    **"Humanities vs. STEM"** — *"Humanities majors have fairly flexible
    schedules, while STEM majors are insanely busy with labs and reports. On
    my busiest day in Japan, my classes ran non-stop from 8:50 AM to 8:30
    PM!"*

**3-2 — Shinjuku date → someone trips, QUIZ #11.**
- **Blackout:** `— Afternoon: Heading to Shinjuku for a Date! —`
- Background: `backgrounds.shinjuku` (`bg_shinjuku.png`).
  `characters.brother.panic` (`brother_panic.png`): *"Alright, I arrived 20
  minutes early! Actually, it's my first time coming to [Shinjuku]—this place
  is massive!"*
  - Keyword **[Shinjuku]** → modal with real Shinjuku crowd video
    (`day3.shinjukuCrowdVideo`, `shinjuku_crowd_video.mp4`, photo fallback
    `day3.shinjukuCrowdFallback`, `shinjuku_crowd_fallback.jpg`):
    **"Shinjuku Station: The World's Busiest Maze!"** — *"Guinness World
    Record: 3.5+ million daily passengers, 10+ lines, 200+ exits. Even as
    someone from Tokyo, I STILL get lost in Shinjuku Station! Living here
    trains you to dodge people automatically without eye contact."*
- Girlfriend bubble: *"Sorry to keep you waiting! Let's go!"* →
  `characters.brother.cool` (`brother_cool.png`): *"Yeah, let's walk
  around!"* → *SE: TRIP!* → `brother_panic.png`: *"Whoa! Someone right over
  there just tripped and fell! Should I rush over to help them?!"*
- ⚡ **QUIZ #11 (2 options): When someone lightly trips in crowded Shinjuku,
  what should you do?**
  - **A (Correct):** Ignore them & walk past smoothly without staring
  - **B (Wrong):** Rush over to help them up → red flash +
    `brother_panic.png`: *"If it's a serious injury, people help—but for a
    minor trip, rushing over blocks the massive crowd and embarrasses them!
    Ignoring it is actually kinder!"*
- Correct reveal, photo `day3.revealTokyoCrowdIgnore`
  (`reveal_tokyo_crowd_ignore.jpg`): ignoring minor stumbles in Tokyo protects
  privacy and keeps dense pedestrian traffic flowing smoothly.

**3-3 — Hungry → Konbini → trash, QUIZ #12.**
- **Blackout:** `— Later in the Afternoon... —`
- Girlfriend bubble: *"We have a dinner reservation later, but I'm getting a
  little hungry!"* → `brother_cool.png`: *"Let's grab a quick snack at that
  [Konbini]! Japanese convenience stores are unbelievable!"*
  - Keyword **[Konbini]** → modal, photo `day3.popupKonbiniServices`
    (`popup_konbini_services.jpg`): *"Slightly pricier than a supermarket, but
    if you have a Konbini, you can do ANYTHING—delicious hot food, bento,
    alcohol, ATMs, shipping luggage, concert tickets, and paying utility bills
    24/7!"*
- `brother_cool.png`: *"Munch, munch... Konbini food is SO good!!"* →
  `brother_panic.png`: *"All done! Wait—where do we throw away our empty
  wrappers and cups?!"*
- ⚡ **QUIZ #12: What do you do with your trash on the streets of Tokyo?**
  - **A (Correct):** Put it in your bag and carry it home
  - **B (Wrong):** Throw it in a public street trash can → red flash +
    `brother_panic.png`: *"Surprise!! There are actually almost NO public
    trash cans on the streets of Tokyo!!"*
  - **C (Wrong):** Litter it on the sidewalk → red flash +
    `brother_panic.png`: *"Never! Littering is a massive taboo in Japan!"*
- Correct reveal, photo `day3.revealNoTrashCan`
  (`reveal_no_trash_can.jpg`): due to security and cost, Tokyo has almost no
  street trash cans — everyone carries trash home, which is why the city stays
  spotless.

**3-4 — Night park "Tsuki ga Kirei" → station goodbye, QUIZ #13 (finale).**
- **Blackout:** `— Evening: Dinner & A Quiet Park at Night —`
- Background: `backgrounds.parkNight` (`bg_park_night.png`). Girlfriend bubble:
  *"Today was the best day ever... Look how bright the moon is tonight."* →
  `characters.brother.shy` (`brother_shy.png`): *"Yeah... 'Tsuki ga kirei
  desu ne' (The moon is beautiful, isn't it?)..."*
- Follow-up slide, photo `day3.revealBeautifulMoon`
  (`reveal_beautiful_moon.jpg`): Natsume Soseki's famous indirect way of
  saying *"I love you"* in high-context Japanese culture.
- **Blackout:** `— At Shinjuku Station: Saying Goodbye —`
- Background: `backgrounds.shinjuku` (`bg_shinjuku.png`). Girlfriend bubble:
  *"Well, this is my train line! Thank you so much for today—see you next
  time!"* → `brother_shy.png`: *"Time to say goodbye at the station... What
  should I do right now?!"*
- ⚡ **FINAL QUIZ #13: How should you say goodbye to your partner at a
  Japanese train station?**
  - **A (Correct):** Do nothing physical — just wave goodbye and say *"See
    you!"*
  - **B (Wrong):** Give her a big hug → red flash + `brother_panic.png`:
    *"WHOA!! Everybody at the station is staring at us like we're crazy, and
    she looks super embarrassed and disappointed!!"*
  - **C (Wrong):** Give her a goodbye kiss → red flash +
    `brother_panic.png`: *"DISASTER!! Kissing at a Japanese train station?!
    Everyone is glaring at us, and she's totally mortified!!"*
- Grand finale reveal, photo `day3.revealStationWaveGoodbye`
  (`reveal_station_wave_goodbye.jpg`): **"Correct! Just Wave Goodbye!"** —
  public displays of affection (PDA) are rare in Japan and attract cold stares
  at stations. Ends with a celebratory **"Thank You for Experiencing 3 Days
  in Tokyo! Questions?"** screen and a `Restart Presentation` button.

## Script changes approved by Maiko — 2026-12-04 (these override the text above)
- **1-1:** new Yui line (sleepy sprite) after "Good morning, Mom": *"Climbing down from the top of my [bunk bed] every morning is so hard!"* — keyword **[bunk bed]** → popup, photo `prologue.bunkBedReal`, text = the P-3 bunk bed description.
- **QUIZ #1 question:** *"Do students enter the school building in their outdoor shoes?"* — options: No, they change shoes (correct) / Yes, they keep sneakers on / No, they walk in socks. Reveal unchanged.
- **Zenkoshukai popup:** two photos side by side — `day1.popupAssemblyTaiikuzuwari` (sitting on the gym floor) + `day1.popupAssemblyScene` (`popup_assembly_scene.jpg`, the assembly).
- **Kanji keyword popup:** photo `day1.popupKanjiKeyword` (`popup_kanji_keyword.png`); the quiz result keeps `reveal_kanji_drill_real.jpg`.
- **2-1 opening:** Mom: *"Honey, wake up! You overslept—you're going to be late for work!"* → Dad (`dad_sleepy.png`): *"What?! I didn't hear my alarm at all! Oh no, oh no, I'm going to be late!"* → Mom: *"Hurry! Don't forget your commuter pass!"* → Dad (`dad_sleepy.png`): *"No time for breakfast—I have to rush to the station!"* → train-vs-car quiz.
- **Nikenme scene:** Boss `boss_drunk.png`, Dad `dad_hangover.png` (no dad drunk sprite exists). Popup photo `day2.popupSecondBar` (`popup_second_bar_real.jpg`).
- **3-1:** Sora wakes in `brother_sleepy.png`; "I'm heading out!" in `brother_cool.png`.
- **Shinjuku "way too huge" line:** background `bg_shinjuku`; "Ultimate Labyrinth" popup photo `shinjuku_crowd_fallback.jpg`.
- **QUIZ #12 question:** *"What should you do with trash from food you ate while walking?"* — answers and explanation unchanged.
