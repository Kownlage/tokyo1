// ============================================================================
// ASSETS — single source of truth for all media paths (61 files)
// Game: "3 Days in Tokyo: Everyday Life Through One Family"
// Put all media files inside `public/assets/` with these exact filenames.
// Every <img> and <video> MUST reference `ASSETS.<category>.<key>` and include
// an `onError` fallback card showing the expected filename & description.
// Maiko never pastes this object — OpenCode reads this file.
// Do NOT rename any file here; swap the file instead.
// ============================================================================

export const ASSETS = {
  // 1. Common Backgrounds (6 files)
  backgrounds: {
    homeRoom: "/assets/bg_home_room.png",
    schoolClassroom: "/assets/bg_school_classroom.png",
    office: "/assets/bg_office.png",
    izakaya: "/assets/bg_izakaya.png",
    shinjuku: "/assets/bg_shinjuku.png",
    parkNight: "/assets/bg_park_night.png",
    jukuNight: "/assets/bg_juku_night.png",
    trainInterior: "/assets/bg_train_interior.png",
    universityCampus: "/assets/bg_university_campus.png",
    dirtyStreetNight: "/assets/bg_dirty_street_night.png",
  },

  // 2. Character Sprites (Character cut-outs)
  characters: {
    sister: {
      sleepy: "/assets/sister_sleepy.png",
      happy: "/assets/sister_happy.png",
      panic: "/assets/sister_panic.png",
      randoseru: "/assets/sister_randoseru.png",
      tired: "/assets/sister_tired.png",
    },
    dad: {
      sleepy: "/assets/dad_sleepy.png",
      panic: "/assets/dad_panic.png",
      suit: "/assets/dad_suit.png",
      bow: "/assets/dad_bow.png",
      hangover: "/assets/dad_hangover.png",
      tired: "/assets/dad_tired.png",
    },
    brother: {
      sleepy: "/assets/brother_sleepy.png",
      cool: "/assets/brother_cool.png",
      panic: "/assets/brother_panic.png",
      shy: "/assets/brother_shy.png",
      tired: "/assets/brother_tired.png",
    },
    mochi: {
      happy: "/assets/mochi_happy.png",
      happyJpg: "/assets/mochi_happy.png.jpg", // original white-background source; mochi_happy.png is its transparent cutout
    },
    girlfriend: {
      happy: "/assets/girlfriend_happy.png",
      blush: "/assets/girlfriend_blush.png",
    },
    boss: {
      normal: "/assets/boss_normal.png",
      drunk: "/assets/boss_drunk.png",
    },
    mother: {
      happy: "/assets/mother_happy.png",
    },
    teacher: {
      normal: "/assets/teacher_normal.png",
    },
  },

  // 3. Prologue Photos & Floor Plans (5 files)
  prologue: {
    globeTokyo: "/assets/prologue_globe_tokyo.jpg",
    tokyoAerial: "/assets/prologue_tokyo_aerial.jpg",
    madoriBase: "/assets/prologue_madori_base.jpg",
    madoriBathHighlight: "/assets/prologue_madori_bath_highlight.jpg",
    bunkBedReal: "/assets/prologue_bunk_bed_real.jpg",
    zoom1Earth: "/assets/prologue_zoom_1_earth.jpg",
    zoom2Japan: "/assets/prologue_zoom_2_japan.jpg",
    zoom3Tokyo: "/assets/prologue_zoom_3_tokyo.jpg",
    zoom4Apartment: "/assets/prologue_zoom_4_apartment.png",
    titleCard: "/assets/title_card.png",
  },

  // 4. Day 1: Elementary School Sister Photos
  day1: {
    popupRandoseru: "/assets/popup_randoseru_real.jpg",
    descSeifuku: "/assets/desc_seifuku_real.jpg",
    revealShudanToko: "/assets/reveal_shudan_toko_real.jpg",
    revealUwabaki: "/assets/reveal_uwabaki_real.jpg",
    descNafuda: "/assets/desc_nafuda_real.jpg",
    popupAssemblyTaiikuzuwari: "/assets/popup_assembly_taiikuzuwari.jpg",
    popupAssemblyScene: "/assets/popup_assembly_scene.jpg",
    scheduleElementary: "/assets/schedule_elementary_real.jpg",
    descSchoolTimetable: "/assets/desc_school_timetable.jpg",
    descChalkboard: "/assets/desc_chalkboard_fudebako.jpg",
    popupFudebako: "/assets/popup_fudebako_real.jpg",
    revealKyushoku: "/assets/reveal_kyushoku_real.jpg",
    descSojiCleaning: "/assets/desc_soji_cleaning.jpg",
    revealKanjiDrill: "/assets/reveal_kanji_drill_real.jpg",
    popupKanjiKeyword: "/assets/popup_kanji_keyword.png",
    popupJukuExam: "/assets/popup_juku_exam_real.jpg",
    revealKidTrain: "/assets/bg_train_interior.png",
    popupJuku9pm: "/assets/popup_juku_9pm_real.jpg",
    descJukuNight: "/assets/bg_juku_night.png",
  },

  // 5. Day 2: Salaryman Father Photos
  day2: {
    popupSalarymanSuit: "/assets/popup_salaryman_suit_real.jpg",
    failTokyoTraffic: "/assets/fail_tokyo_traffic_real.jpg",
    revealTokyoTrainNetwork: "/assets/train_fact_1_frequency.png",
    trainFact1Frequency: "/assets/train_fact_1_frequency.png",
    trainFact2Lineup: "/assets/train_fact_2_lineup.jpg",
    trainFact3PackedQuiet: "/assets/train_fact_3_packed_quiet.jpg",
    trainFact4DelayCert: "/assets/train_fact_4_delay_cert.jpg",
    revealOfficeKnock: "/assets/reveal_office_knock_real.jpg",
    revealBusinessKnock: "/assets/reveal_office_knock_real.jpg",
    revealHumilityProverbs: "/assets/reveal_humility_proverbs.jpg",
    revealHumbleBow: "/assets/reveal_humility_proverbs.jpg",
    descZangyoOvertime: "/assets/desc_zangyo_overtime.jpg",
    popupZangyo: "/assets/desc_zangyo_overtime.jpg",
    revealKamizaShimoza: "/assets/reveal_kamiza_shimoza.jpg",
    popupIzakayaEtiquette: "/assets/reveal_kamiza_shimoza.jpg",
    descOtoshiNomihodai: "/assets/desc_otoshi_nomihodai.jpg",
    popupIzakayaNomihodai: "/assets/desc_otoshi_nomihodai.jpg",
    popupLastTrain: "/assets/popup_last_train_real.jpg",
    popupShudenGate: "/assets/popup_last_train_real.jpg",
    popupMissedLastTrain: "/assets/desc_street_drinking_chaos.jpg",
    descKaraokeKaikatsu: "/assets/desc_karaoke_kaikatsu.jpg",
    popupNikenme: "/assets/popup_second_bar_real.jpg",
    popupSecondBar: "/assets/popup_second_bar_real.jpg",
    descStreetDrinkingChaos: "/assets/desc_street_drinking_chaos.jpg",
  },

  // 6. Day 3: University Brother Photos & Video
  day3: {
    descUniNoDorms: "/assets/desc_uni_no_dorms.jpg",
    revealCommuterCampus: "/assets/bg_university_campus.png",
    descUniStemSchedule: "/assets/desc_uni_stem_schedule.jpg",
    popupUniversitySchedule: "/assets/desc_uni_stem_schedule.jpg",
    popupUniversityWorkload: "/assets/desc_uni_stem_schedule.jpg",
    shinjukuCrowdVideo: "/assets/shinjuku_crowd_video.mp4",
    videoShinjukuCrowd: "/assets/shinjuku_crowd_video.mp4",
    shinjukuCrowdFallback: "/assets/shinjuku_crowd_fallback.jpg",
    revealTokyoCrowdIgnore: "/assets/reveal_tokyo_crowd_ignore.jpg",
    revealPublicPrivacy: "/assets/reveal_tokyo_crowd_ignore.jpg",
    popupKonbiniServices: "/assets/popup_konbini_services.jpg",
    popupKonbini: "/assets/popup_konbini_services.jpg",
    revealNoTrashCan: "/assets/reveal_no_trash_can.jpg",
    revealNoTrashCans: "/assets/reveal_no_trash_can.jpg",
    revealBeautifulMoon: "/assets/reveal_beautiful_moon.jpg",
    revealMoonIsPretty: "/assets/reveal_beautiful_moon.jpg",
    revealStationWaveGoodbye: "/assets/reveal_station_wave_goodbye.jpg",
    revealNoPublicPda: "/assets/reveal_station_wave_goodbye.jpg",
    popupShinjukuMaze: "/assets/shinjuku_crowd_fallback.jpg",
  },

  // 7. Finale Summary
  finale: {
    summaryTokyo: "/assets/prologue_tokyo_aerial.jpg",
  },
} as const;
