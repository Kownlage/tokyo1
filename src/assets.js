// ============================================================================
// ASSETS — single source of truth for all media paths (61 files)
// Game: "3 Days in Tokyo: Everyday Life Through One Family"
// Put all media files inside `public/assets/` with these exact filenames.
// Every <img> and <video> MUST reference `ASSETS.<category>.<key>` and include
// an `onError` fallback card showing the expected filename & description.
// Maiko never pastes this object — OpenCode reads this file.
// Do NOT rename any file here; swap the file instead.
// ============================================================================

// Same object as assets.ts, plain JS (no TypeScript).
const ASSETS = {
  // 1. Common Backgrounds (6 files)
  backgrounds: {
    homeRoom: "/assets/bg_home_room.png",
    schoolClassroom: "/assets/bg_school_classroom.png",
    office: "/assets/bg_office.png",
    izakaya: "/assets/bg_izakaya.png",
    shinjuku: "/assets/bg_shinjuku.png",
    parkNight: "/assets/bg_park_night.png",
  },

  // 2. Character Sprites (Character cut-outs)
  characters: {
    sister: {
      sleepy: "/assets/sister_sleepy.png",
      happy: "/assets/sister_happy.png",
      panic: "/assets/sister_panic.png",
      randoseru: "/assets/sister_randoseru.png",
    },
    dad: {
      sleepy: "/assets/dad_sleepy.png",
      panic: "/assets/dad_panic.png",
      suit: "/assets/dad_suit.png",
      bow: "/assets/dad_bow.png",
      hangover: "/assets/dad_hangover.png",
    },
    brother: {
      sleepy: "/assets/brother_sleepy.png",
      cool: "/assets/brother_cool.png",
      panic: "/assets/brother_panic.png",
      shy: "/assets/brother_shy.png",
    },
    mochi: {
      happy: "/assets/char_mochi_happy.png",
    },
    girlfriend: {
      happy: "/assets/char_girlfriend_happy.jpg",
      blush: "/assets/char_girlfriend_blush.jpg",
    },
    boss: {
      normal: "/assets/char_boss_normal.jpg",
      drunk: "/assets/char_boss_drunk.jpg",
    },
    mother: {
      happy: "/assets/char_mother_happy.jpg",
    },
    teacher: {
      normal: "/assets/char_teacher_normal.jpg",
    },
  },

  // 3. Prologue Photos & Floor Plans (5 files)
  prologue: {
    globeTokyo: "/assets/prologue_globe_tokyo.jpg",
    tokyoAerial: "/assets/prologue_tokyo_aerial.jpg",
    madoriBase: "/assets/prologue_madori_base.png",
    madoriBathHighlight: "/assets/prologue_madori_bath_highlight.png",
    bunkBedReal: "/assets/prologue_bunk_bed_real.jpg",
  },

  // 4. Day 1: Elementary School Sister Photos (15 files)
  day1: {
    popupRandoseru: "/assets/popup_randoseru_real.jpg",
    descSeifuku: "/assets/desc_seifuku_real.jpg",
    revealShudanToko: "/assets/reveal_shudan_toko_real.jpg",
    revealUwabaki: "/assets/reveal_uwabaki_real.jpg",
    descNafuda: "/assets/desc_nafuda_real.jpg",
    popupAssemblyTaiikuzuwari: "/assets/popup_assembly_taiikuzuwari.jpg",
    scheduleElementary: "/assets/schedule_elementary_real.jpg",
    descChalkboard: "/assets/desc_chalkboard_fudebako.jpg",
    popupFudebako: "/assets/popup_fudebako_real.jpg",
    revealKyushoku: "/assets/reveal_kyushoku_real.jpg",
    descSojiCleaning: "/assets/desc_soji_cleaning.jpg",
    revealKanjiDrill: "/assets/reveal_kanji_drill_real.jpg",
    popupJukuExam: "/assets/popup_juku_exam_real.jpg",
    revealKidTrain: "/assets/reveal_kid_train_real.jpg",
    popupJuku9pm: "/assets/popup_juku_9pm_real.jpg",
  },

  // 5. Day 2: Salaryman Father Photos (14 files)
  day2: {
    popupSalarymanSuit: "/assets/popup_salaryman_suit_real.jpg",
    failTokyoTraffic: "/assets/fail_tokyo_traffic_real.jpg",
    trainFact1Frequency: "/assets/train_fact_1_frequency.jpg",
    trainFact2Lineup: "/assets/train_fact_2_lineup.jpg",
    trainFact3PackedQuiet: "/assets/train_fact_3_packed_quiet.jpg",
    trainFact4DelayCert: "/assets/train_fact_4_delay_cert.jpg",
    revealOfficeKnock: "/assets/reveal_office_knock_real.jpg",
    revealHumilityProverbs: "/assets/reveal_humility_proverbs.jpg",
    descZangyoOvertime: "/assets/desc_zangyo_overtime.jpg",
    revealKamizaShimoza: "/assets/reveal_kamiza_shimoza.jpg",
    descOtoshiNomihodai: "/assets/desc_otoshi_nomihodai.jpg",
    popupLastTrain: "/assets/popup_last_train_real.jpg",
    descKaraokeKaikatsu: "/assets/desc_karaoke_kaikatsu.jpg",
    descStreetDrinkingChaos: "/assets/desc_street_drinking_chaos.jpg",
  },

  // 6. Day 3: University Brother Photos & Video (9 files)
  day3: {
    descUniNoDorms: "/assets/desc_uni_no_dorms.jpg",
    descUniStemSchedule: "/assets/desc_uni_stem_schedule.jpg",
    shinjukuCrowdVideo: "/assets/shinjuku_crowd_video.mp4",
    shinjukuCrowdFallback: "/assets/shinjuku_crowd_fallback.jpg",
    revealTokyoCrowdIgnore: "/assets/reveal_tokyo_crowd_ignore.jpg",
    popupKonbiniServices: "/assets/popup_konbini_services.jpg",
    revealNoTrashCan: "/assets/reveal_no_trash_can.jpg",
    revealBeautifulMoon: "/assets/reveal_beautiful_moon.jpg",
    revealStationWaveGoodbye: "/assets/reveal_station_wave_goodbye.jpg",
  },
};
