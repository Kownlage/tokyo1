// ============================================================================
// 3 Days in Tokyo: Everyday Life Through One Family — Master Script Data
// ※既存アセットキー（bg_*, char_*, reveal*, popup*）は一切変更せず再利用
// ※新規追加サブキャラ4体（後ほど画像追加）:
//   - char_teacher_normal
//   - char_boss_normal
//   - char_girlfriend_happy
//   - char_mother_happy
// ============================================================================

export type Emotion = 'normal' | 'happy' | 'panic' | 'sleepy';

export interface SlidePage {
  mediaKey: string;
  mediaType?: 'image' | 'video';
  title: string;
  bullets: {
    heading: string;
    body: string;
  }[];
}

export interface QuizData {
  question: string;
  options: [string, string, string]; // 括弧なし・短文3択
  correctIndex: number;
  wrongFeedback: {
    [optionIndex: number]: string;
  };
  revealSlides: SlidePage[];
}

export interface KeywordPopup {
  keyword: string;
  slides: SlidePage[];
}

export interface SceneStep {
  id: string;
  type: 'narration' | 'dialogue' | 'telop' | 'quiz' | 'day_end' | 'summary' | 'thank_you';
  bg: string;
  speaker?: string;
  isMonologue?: boolean;
  character?: {
    id: 'kenji' | 'kaori' | 'sora' | 'yui' | 'boss' | 'girlfriend' | 'teacher';
    emotion?: Emotion;
    assetKey?: string; // 既存キーまたは新規サブキャラ4体キー
  };
  secondaryCharacter?: {
    id: 'kenji' | 'kaori' | 'sora' | 'yui' | 'boss' | 'girlfriend' | 'teacher';
    assetKey: string;
  };
  text?: string;
  title?: string;
  dataLabels?: string[];
  sfx?: string;
  keywordPopup?: KeywordPopup;
  quiz?: QuizData;
}

export const GAME_SCRIPT: {
  prologue: SceneStep[];
  day1: SceneStep[];
  day2: SceneStep[];
  day3: SceneStep[];
  finale: SceneStep[];
} = {
  // ==========================================================================
  // PROLOGUE: プラネタリウム風ズームイン導入
  // ==========================================================================
  prologue: [
    {
      id: 'p_01',
      type: 'narration',
      bg: 'bg_space_stars',
      title: 'WORLD, THE PLACE OF —',
      text: 'Out in the vast silence of space, billions of stories unfold every single second...'
    },
    {
      id: 'p_02',
      type: 'narration',
      bg: 'bg_zoom_earth',
      text: 'On one small blue planet called Earth, seven billion lives spin in endless motion.'
    },
    {
      id: 'p_03',
      type: 'narration',
      bg: 'bg_zoom_japan', // 時間があれば bg_zoom_japan_montana_overlay に差し替え可
      text: "Zooming in across the Pacific Ocean, an island nation stretches along the eastern edge of Asia—Japan. Nearly the exact same land size as the entire state of Montana, yet home to 124 million people—more than 110 times Montana's entire population.",
      dataLabels: [
        "Population: 124 Million — Over 110x Montana's 1.1 Million",
        "Land Area: 145,900 sq mi — Almost the Exact Same Size as Montana's 147,000 sq mi"
      ]
    },
    {
      id: 'p_04',
      type: 'narration',
      bg: 'bg_zoom_tokyo',
      text: "At its beating heart lies Tokyo—the world's largest metropolis. Greater Tokyo alone packs 37 million people into an area smaller than Flathead County, over 33 times the population of the entire state of Montana.",
      dataLabels: [
        'Greater Tokyo Population: 37 Million — Over 33x All of Montana',
        'Tokyo Metropolis Area: 847 sq mi — Over 170x Smaller Than Montana'
      ]
    },
    {
      id: 'p_05',
      type: 'narration',
      bg: 'bg_zoom_neighborhood',
      text: 'Step away from the towering skyscrapers, and the roar of the city softens into narrow, peaceful residential streets.'
    },
    {
      id: 'p_06',
      type: 'narration',
      bg: 'bg_zoom_building',
      text: 'Tucked neatly along one of these quiet blocks stands an ordinary apartment building—just like thousands of others across the city.'
    },
    {
      id: 'p_07',
      type: 'narration',
      bg: 'bg_sato_living_morning',
      text: 'Pass through the front door, and a warm, lived-in home comes into focus.'
    },
    {
      id: 'p_08',
      type: 'narration',
      bg: 'bg_sato_family_lineup', // 既存キャラ並べ表示でも代用可
      text: 'Meet the Sato family—four ordinary people and one beloved pet sharing life under a single roof.',
      dataLabels: [
        'Kenji — The Salaryman Father',
        'Kaori — The Mother',
        'Sora — The University Student Brother',
        'Yui — The Elementary School Sister',
        'Mochi — The Family Pet'
      ]
    },
    {
      id: 'p_09',
      type: 'narration',
      bg: 'bg_sato_floorplan',
      text: "Inside this compact Japanese floor plan, three very different daily journeys are about to begin. Let's step into their shoes—one day at a time."
    }
  ],

  // ==========================================================================
  // DAY 1: 妹・Yui編（東京の小学生の1日）
  // ==========================================================================
  day1: [
    {
      id: 'd1_01',
      type: 'dialogue',
      bg: 'bg_sato_entrance_morning',
      speaker: 'Yui',
      character: { id: 'yui', emotion: 'happy' },
      secondaryCharacter: { id: 'kaori', assetKey: 'char_mother_happy' },
      text: "Good morning! I'm all packed and ready for school!"
    },
    {
      id: 'd1_02',
      type: 'dialogue',
      bg: 'bg_sato_entrance_morning',
      speaker: 'Mother',
      character: { id: 'kaori', assetKey: 'char_mother_happy' },
      secondaryCharacter: { id: 'yui', assetKey: 'yui_happy' },
      text: "Have a great day, Yui! Don't forget your yellow safety hat!"
    },
    {
      id: 'd1_03',
      type: 'dialogue',
      bg: 'bg_sato_entrance_morning',
      speaker: 'Yui',
      character: { id: 'yui', emotion: 'happy' },
      text: "I'm heading out!"
    },
    {
      id: 'd1_04',
      type: 'quiz',
      bg: 'bg_residential_street_morning',
      speaker: 'Yui',
      character: { id: 'yui', emotion: 'normal' },
      text: 'Look, my neighborhood group is already waiting at the corner!',
      quiz: {
        question: 'How do elementary school students in Tokyo usually get to school?',
        options: ['Walk in a group', 'Yellow school bus', 'Driven by parents'],
        correctIndex: 0,
        wrongFeedback: {
          1: 'Actually, Japanese public elementary schools almost never use yellow school buses!',
          2: 'Most parents do not drive their kids to school in Tokyo—kids walk together!'
        },
        revealSlides: [
          {
            mediaKey: 'day1.revealShudanToko',
            title: 'Correct! Group Walking — Shudan Toko',
            bullets: [
              {
                heading: 'Neighborhood Walking Groups',
                body: 'Elementary students walk to school together in organized neighborhood groups led by older 5th and 6th graders.'
              },
              {
                heading: 'Safe & Independent Commutes',
                body: 'Drivers stop carefully at crosswalks where crossing guards wave yellow flags, helping young kids build independence early.'
              }
            ]
          }
        ]
      }
    },
    {
      id: 'd1_05',
      type: 'telop',
      bg: 'bg_black',
      title: 'Arriving at School'
    },
    {
      id: 'd1_06',
      type: 'quiz',
      bg: 'bg_school_entrance',
      speaker: 'Yui',
      character: { id: 'yui', emotion: 'happy' },
      text: 'Made it to school! Okay, first thing inside the entrance...',
      quiz: {
        question: 'What is the very first thing students do at the school entrance?',
        options: ['Change shoes', 'Keep sneakers on', 'Walk in socks'],
        correctIndex: 0,
        wrongFeedback: {
          1: 'Wearing outdoor sneakers inside a Japanese school building is a big no-no!',
          2: 'Not just socks—every student keeps a special pair of indoor shoes in their locker!'
        },
        revealSlides: [
          {
            mediaKey: 'day1.revealUwabaki',
            title: 'Correct! Indoor School Shoes — Uwabaki',
            bullets: [
              {
                heading: 'Keeping Classrooms Spotless',
                body: 'Every student removes outdoor sneakers at the entrance locker and puts on white indoor slippers called Uwabaki.'
              },
              {
                heading: 'Shared Responsibility',
                body: 'Because students clean their own classrooms every day without janitors, keeping outdoor dirt out is essential.'
              }
            ]
          },
          {
            mediaKey: 'day1.revealNafuda',
            title: 'School Uniforms & Name Tags — Nafuda',
            bullets: [
              {
                heading: 'Mandatory Name Badges',
                body: 'Public elementary students wear pinned name badges called Nafuda showing their grade, class, and full name while inside the school building.'
              },
              {
                heading: 'Safety Outside Campus',
                body: 'For child safety, students remove or flip their name tags inside their pockets before walking home so strangers cannot read their names on the street.'
              }
            ]
          }
        ]
      }
    },
    {
      id: 'd1_07',
      type: 'dialogue',
      bg: 'bg_school_classroom',
      speaker: 'Teacher',
      character: { id: 'teacher', assetKey: 'char_teacher_normal' },
      secondaryCharacter: { id: 'yui', assetKey: 'yui_normal' },
      text: 'Everyone, take out your Kanji drill notebooks for morning practice!'
    },
    {
      id: 'd1_08',
      type: 'quiz',
      bg: 'bg_school_classroom',
      speaker: 'Yui',
      character: { id: 'yui', emotion: 'normal' },
      secondaryCharacter: { id: 'teacher', assetKey: 'char_teacher_normal' },
      text: "Time for [Kanji] practice! Let's see how many characters I remember today.",
      quiz: {
        question: 'How many Kanji characters do Japanese students learn by the end of elementary school?',
        options: ['1,026 characters', '100 characters', '5,000 characters'],
        correctIndex: 0,
        wrongFeedback: {
          1: 'Way more than 100—first graders alone learn 80 characters!',
          2: 'Not quite 5,000 in elementary school, though adults know a few thousand!'
        },
        revealSlides: [
          {
            mediaKey: 'day1.revealKanjiDrill',
            title: 'Correct! Mastering 1,026 Kanji in Elementary School',
            bullets: [
              {
                heading: 'Grade-by-Grade Curriculum',
                body: 'First graders start with 80 basic characters, jumping to 160 in 2nd grade and 200 each in 3rd through 6th grade.'
              },
              {
                heading: 'Stroke Order & Repetition',
                body: 'Students practice writing each character dozens of times in square-grid notebooks, memorizing both stroke order and multiple readings.'
              }
            ]
          }
        ]
      }
    },
    {
      id: 'd1_09',
      type: 'telop',
      bg: 'bg_black',
      title: 'After School'
    },
    {
      id: 'd1_10',
      type: 'quiz',
      bg: 'bg_juku_classroom_evening',
      speaker: 'Yui',
      character: { id: 'yui', emotion: 'normal' },
      text: "Regular school is over, so now I'm heading straight to [Juku]!",
      quiz: {
        question: 'What is Juku, where many Tokyo kids go after regular school ends?',
        options: ['Private cram school', 'Soccer practice', 'Video game arcade'],
        correctIndex: 0,
        wrongFeedback: {
          1: 'Not sports—many Tokyo kids head straight to extra evening academic classes!',
          2: 'Wish it were an arcade, but Juku is actually an intense after-school study academy!'
        },
        revealSlides: [
          {
            mediaKey: 'day1.revealJuku',
            title: 'Correct! After-School Cram School — Juku',
            bullets: [
              {
                heading: 'Intense Exam Preparation',
                body: 'Many Tokyo elementary students attend private evening cram schools called Juku several nights a week to prepare for competitive junior high entrance exams.'
              },
              {
                heading: 'Long Study Days',
                body: 'With lessons often running until 8:00 or 9:00 PM, busy students eat packed bento dinners during short breaks between classes.'
              }
            ]
          }
        ]
      }
    },
    {
      id: 'd1_11',
      type: 'quiz',
      bg: 'bg_tokyo_train_night',
      speaker: 'Yui',
      character: { id: 'yui', emotion: 'sleepy' },
      sfx: 'train_chime',
      text: 'Juku finally ended at 9:00 PM... Time to catch the train home!',
      quiz: {
        question: 'How do elementary school kids in Tokyo usually get home from evening cram school?',
        options: ['Ride train alone', 'Wait for parents', 'Take a taxi'],
        correctIndex: 0,
        wrongFeedback: {
          1: 'Parents rarely pick them up by car—even young kids take public transit themselves!',
          2: 'Taxis are way too expensive for daily commutes—kids use IC train cards!'
        },
        revealSlides: [
          {
            mediaKey: 'day1.revealSoloCommute',
            title: 'Correct! Riding Public Transit Alone',
            bullets: [
              {
                heading: 'High Public Safety',
                body: "Thanks to Tokyo's low crime rate and punctual transit system, kids as young as 7 or 8 routinely ride trains and buses alone even at night."
              },
              {
                heading: 'IC Card Tap & Parent Alerts',
                body: "Kids tap prepaid IC cards like Suica at ticket gates, automatically sending a notification to their parents' smartphones."
              }
            ]
          }
        ]
      }
    },
    {
      id: 'd1_12',
      type: 'telop',
      bg: 'bg_black',
      title: 'Back Home'
    },
    {
      id: 'd1_13',
      type: 'dialogue',
      bg: 'bg_sato_entrance_night',
      speaker: 'Yui',
      character: { id: 'yui', emotion: 'sleepy' },
      text: "Finally made it home... It's already 10:00 PM! What a long day."
    },
    {
      id: 'd1_14',
      type: 'dialogue',
      bg: 'bg_sato_living_night',
      speaker: 'SFX',
      sfx: 'door_open',
      text: '*Clack...*'
    },
    {
      id: 'd1_15',
      type: 'dialogue',
      bg: 'bg_sato_living_night',
      speaker: 'Yui',
      character: { id: 'yui', emotion: 'happy' },
      secondaryCharacter: { id: 'kaori', assetKey: 'char_mother_happy' },
      text: "I'm home!!"
    },
    {
      id: 'd1_16',
      type: 'dialogue',
      bg: 'bg_sato_living_night',
      speaker: 'Mother',
      character: { id: 'kaori', assetKey: 'char_mother_happy' },
      secondaryCharacter: { id: 'yui', assetKey: 'yui_happy' },
      text: 'Welcome home!'
    },
    {
      id: 'd1_end',
      type: 'day_end',
      bg: 'bg_black',
      title: 'END'
    }
  ],

  // ==========================================================================
  // DAY 2: 父・Kenji編（東京の会社員の1日）
  // ==========================================================================
  day2: [
    {
      id: 'd2_01',
      type: 'dialogue',
      bg: 'bg_sato_entrance_morning',
      speaker: 'Kenji',
      character: { id: 'kenji', emotion: 'normal' },
      secondaryCharacter: { id: 'kaori', assetKey: 'char_mother_happy' },
      text: 'Alright, time to head to the office. Have a good day!'
    },
    {
      id: 'd2_02',
      type: 'dialogue',
      bg: 'bg_sato_entrance_morning',
      speaker: 'Mother',
      character: { id: 'kaori', assetKey: 'char_mother_happy' },
      secondaryCharacter: { id: 'kenji', assetKey: 'kenji_normal' },
      text: "Have a safe trip! Don't forget your commuter pass!"
    },
    {
      id: 'd2_03',
      type: 'telop',
      bg: 'bg_black',
      title: 'Morning Rush Hour'
    },
    {
      id: 'd2_04',
      type: 'quiz',
      bg: 'bg_tokyo_train_rush',
      speaker: 'Kenji',
      character: { id: 'kenji', emotion: 'panic' },
      text: "Oof, packed like sardines again... Welcome to Tokyo's morning rush hour.",
      quiz: {
        question: "What is a famous feature of Tokyo's rush-hour trains?",
        options: ['Station pushers', 'Free breakfast', 'Assigned seats'],
        correctIndex: 0,
        wrongFeedback: {
          1: 'Eating on regular commuter trains is actually frowned upon in Tokyo!',
          2: 'Most commuter trains are standing-room only—packed tightly during rush hour!'
        },
        revealSlides: [
          {
            mediaKey: 'day2.revealOshiya',
            title: "Correct! Tokyo's Incredible Train System",
            bullets: [
              {
                heading: 'Over 100 Train & Subway Lines',
                body: 'Greater Tokyo is crisscrossed by more than 100 train and subway lines, allowing you to travel completely across the entire metropolis in under an hour without ever needing a car.'
              },
              {
                heading: 'Faster & Cheaper Than Driving',
                body: 'Heavy traffic, frequent traffic lights, and scarce parking make trains much faster and cheaper than driving, so many Tokyo residents do not even own a car.'
              }
            ]
          },
          {
            mediaKey: 'bg_tokyo_train_rush',
            title: 'Trains Arrive Every 3 Minutes',
            bullets: [
              {
                heading: 'Ultra-Frequent Service',
                body: 'During peak hours, major Tokyo train lines arrive every 2 to 3 minutes, so commuters rarely need to check a timetable.'
              }
            ]
          },
          {
            mediaKey: 'bg_tokyo_train_rush',
            title: 'Always Lining Up in Neat Queues',
            bullets: [
              {
                heading: 'Orderly Boarding Lines',
                body: 'No matter how crowded the platform gets, passengers always line up neatly behind floor markings and wait for exiting riders first before boarding.'
              }
            ]
          },
          {
            mediaKey: 'day2.revealOshiya',
            title: 'Packed Cars, Yet Completely Quiet',
            bullets: [
              {
                heading: 'Rush-Hour Station Pushers',
                body: 'Trains get packed to overcapacity during morning rush hour, and white-gloved station staff called Oshiya often push passengers inside so doors can close.'
              },
              {
                heading: 'Strict Quiet Etiquette',
                body: 'Even in a packed train car, phone calls are strictly prohibited, and talking with friends is kept to a quiet whisper.'
              }
            ]
          },
          {
            mediaKey: 'bg_tokyo_train_rush',
            title: 'Official Delay Certificates',
            bullets: [
              {
                heading: '5-Minute Delay Slips',
                body: 'Because trains are expected to run on time to the second, any delay over 5 minutes prompts railway staff to hand out official delay certificates at the ticket gates.'
              },
              {
                heading: 'Valid Excuse for Tardiness',
                body: 'Submitting this slip to an employer or school officially excuses late arrival without penalty.'
              }
            ]
          }
        ]
      }
    },
    {
      id: 'd2_05',
      type: 'telop',
      bg: 'bg_black',
      title: 'Arriving at the Office'
    },
    {
      id: 'd2_06',
      type: 'quiz',
      bg: 'bg_office_day',
      speaker: 'Kenji',
      character: { id: 'kenji', emotion: 'panic' },
      text: "Phew, I barely made it in time! My meeting starts right now—let's head into the conference room!",
      quiz: {
        question: 'How many times do you knock on a meeting room door in Japanese business etiquette?',
        options: ['Three times', 'Twice', 'Once'],
        correctIndex: 0,
        wrongFeedback: {
          1: 'Knocking twice in Japan is only for checking if a bathroom stall is occupied!',
          2: 'One knock is too abrupt—business etiquette calls for three polite knocks!'
        },
        revealSlides: [
          {
            mediaKey: 'bg_office_day',
            title: 'Correct! Business Knocking Etiquette — Three Knocks',
            bullets: [
              {
                heading: 'Three Knocks for Business',
                body: "In Japanese business etiquette, knocking three times is the formal standard before entering a meeting room or boss's office."
              },
              {
                heading: 'Why Not Twice',
                body: 'Knocking twice is reserved strictly for checking if a restroom stall is occupied, so using two knocks at work is considered impolite.'
              }
            ]
          }
        ]
      }
    },
    {
      id: 'd2_07',
      type: 'telop',
      bg: 'bg_black',
      title: 'After the Meeting'
    },
    {
      id: 'd2_08',
      type: 'dialogue',
      bg: 'bg_office_day',
      speaker: 'Kenji',
      character: { id: 'kenji', emotion: 'happy' },
      text: 'That presentation actually went pretty well!'
    },
    {
      id: 'd2_09',
      type: 'quiz',
      bg: 'bg_office_day',
      speaker: 'Boss',
      character: { id: 'boss', assetKey: 'char_boss_normal' },
      secondaryCharacter: { id: 'kenji', assetKey: 'kenji_happy' },
      text: 'Your presentation was excellent today, Sato-kun!',
      quiz: {
        question: 'How does a Japanese worker typically respond when praised by their boss?',
        options: ['Humble thanks', 'High-five', 'Brag about skill'],
        correctIndex: 0,
        wrongFeedback: {
          1: 'A high-five would shock a traditional Japanese manager!',
          2: 'Bragging openly goes against Japanese workplace humility!'
        },
        revealSlides: [
          {
            mediaKey: 'day2.revealKamiza',
            title: 'Correct! Modesty & Humility — Kenkyo',
            bullets: [
              {
                heading: 'Polite Modesty',
                body: 'When praised at work, Japanese professionals typically bow slightly and give credit to team support or express gratitude rather than boasting.'
              },
              {
                heading: 'Group Harmony',
                body: 'Showing humility reinforces teamwork and respect toward superiors and colleagues.'
              }
            ]
          }
        ]
      }
    },
    {
      id: 'd2_10',
      type: 'telop',
      bg: 'bg_black',
      title: '5:30 PM — Official Closing Time'
    },
    {
      id: 'd2_11',
      type: 'dialogue',
      bg: 'bg_office_night',
      speaker: 'Kenji',
      character: { id: 'kenji', emotion: 'sleepy' },
      text: "It's already closing time, yet I'm nowhere near done... Nobody else around me is leaving either. Looks like I'm working [Zangyo] again tonight.",
      keywordPopup: {
        keyword: 'Zangyo',
        slides: [
          {
            mediaKey: 'bg_office_night',
            title: 'Overtime Work — Zangyo',
            bullets: [
              {
                heading: 'Lingering Work Culture',
                body: 'Although overtime hours have decreased in recent years, working late past official closing time called Zangyo remains a deeply rooted habit in Japan.'
              },
              {
                heading: 'Black Companies',
                body: 'Exploitative workplaces that force unpaid overtime or make employees feel unable to leave on time are known as Black Kigyo, which job seekers strongly avoid.'
              }
            ]
          }
        ]
      }
    },
    {
      id: 'd2_12',
      type: 'telop',
      bg: 'bg_black',
      title: '3 Hours Later'
    },
    {
      id: 'd2_13',
      type: 'dialogue',
      bg: 'bg_office_night',
      speaker: 'Kenji',
      character: { id: 'kenji', emotion: 'normal' },
      text: 'Finally finished! I can head home at last!'
    },
    {
      id: 'd2_14',
      type: 'dialogue',
      bg: 'bg_office_night',
      speaker: 'Boss',
      character: { id: 'boss', assetKey: 'char_boss_normal' },
      secondaryCharacter: { id: 'kenji', assetKey: 'kenji_normal' },
      text: 'Heading out already? A few of us from the team are going out for drinks right now—care to join us?'
    },
    {
      id: 'd2_15',
      type: 'dialogue',
      bg: 'bg_office_night',
      speaker: 'Kenji',
      isMonologue: true,
      character: { id: 'kenji', emotion: 'panic' },
      text: "I'm exhausted today so I should probably just go home... Then again, talk of my promotion has been going around lately, so grabbing a quick drink won't hurt."
    },
    {
      id: 'd2_16',
      type: 'dialogue',
      bg: 'bg_office_night',
      speaker: 'Kenji',
      character: { id: 'kenji', emotion: 'happy' },
      secondaryCharacter: { id: 'boss', assetKey: 'char_boss_normal' },
      text: 'I would love to join you!'
    },
    {
      id: 'd2_17',
      type: 'dialogue',
      bg: 'bg_office_night',
      speaker: 'Boss',
      character: { id: 'boss', assetKey: 'char_boss_normal' },
      text: "Great! Let's go!"
    },
    {
      id: 'd2_18',
      type: 'telop',
      bg: 'bg_black',
      title: 'Heading to the Izakaya'
    },
    {
      id: 'd2_19',
      type: 'dialogue',
      bg: 'bg_izakaya_night',
      speaker: 'Kenji',
      character: { id: 'kenji', emotion: 'happy' },
      secondaryCharacter: { id: 'boss', assetKey: 'char_boss_drunk' },
      text: 'We made it to the [Izakaya]!',
      keywordPopup: {
        keyword: 'Izakaya',
        slides: [
          {
            mediaKey: 'day2.popupNomikai',
            title: 'Japanese Pub Culture — Izakaya',
            bullets: [
              {
                heading: 'Casual Bar & Restaurant Hybrid',
                body: 'Found all across Japan, an Izakaya combines the relaxed atmosphere of a bar with a full menu of shared dishes like a restaurant.'
              },
              {
                heading: 'All-You-Can-Drink & Eat',
                body: 'Izakaya pubs famously offer 2-hour all-you-can-drink courses called Nomihodai and all-you-can-eat plans called Tabehodai.'
              },
              {
                heading: 'Surprising Affordability',
                body: 'Because many Japanese people have lower alcohol tolerance, budget-friendly spots offer 2 hours of unlimited drinks for around $8.'
              }
            ]
          },
          {
            mediaKey: 'day2.revealKamiza',
            title: 'Company Drinking Etiquette',
            bullets: [
              {
                heading: 'Strict Seating Order — Kamiza',
                body: 'Just like in meeting rooms, the seat furthest from the entrance is reserved for the highest-ranking boss.'
              },
              {
                heading: 'Toasting Glass Height — Kanpai',
                body: "When clinking glasses, you hold your glass lower than your boss's, higher than junior coworkers', and level with peers of the same rank."
              }
            ]
          }
        ]
      }
    },
    {
      id: 'd2_20',
      type: 'dialogue',
      bg: 'bg_izakaya_night',
      speaker: 'Kenji',
      character: { id: 'kenji', emotion: 'happy' },
      text: "Phew, the food was great and I've got a nice buzz going. Alright, time to head home."
    },
    {
      id: 'd2_21',
      type: 'dialogue',
      bg: 'bg_izakaya_night',
      speaker: 'Boss',
      character: { id: 'boss', assetKey: 'char_boss_drunk' },
      secondaryCharacter: { id: 'kenji', assetKey: 'kenji_panic' },
      text: "Kenji! Let's head to [Nikenme]!",
      keywordPopup: {
        keyword: 'Nikenme',
        slides: [
          {
            mediaKey: 'bg_izakaya_night',
            title: 'Bar Hopping Culture — Nikenme',
            bullets: [
              {
                heading: 'Timed Sessions Lead to Bar Hopping',
                body: 'Because most Izakaya courses have a strict 2-hour time limit, it is very common in Japan to move on to a second place called Nikenme, or even a third stop called Sankenme, in a single night.'
              }
            ]
          }
        ]
      }
    },
    {
      id: 'd2_22',
      type: 'dialogue',
      bg: 'bg_izakaya_night',
      speaker: 'Kenji',
      character: { id: 'kenji', emotion: 'panic' },
      text: 'A second bar?! ... ... ... Yes, sir!'
    },
    {
      id: 'd2_23',
      type: 'telop',
      bg: 'bg_black',
      title: 'After the Second Bar'
    },
    {
      id: 'd2_24',
      type: 'dialogue',
      bg: 'bg_tokyo_train_night',
      speaker: 'Kenji',
      character: { id: 'kenji', emotion: 'panic' },
      text: 'Oh no... I missed the [Shuden]!!',
      keywordPopup: {
        keyword: 'Shuden',
        slides: [
          {
            mediaKey: 'bg_tokyo_train_night',
            title: 'The Last Train — Shuden',
            bullets: [
              {
                heading: 'No 24-Hour Trains',
                body: 'Unlike subways in cities like New York, most Japanese trains stop running around 1:00 AM and do not resume until the first train around 5:00 AM.'
              },
              {
                heading: 'Stranded Until Morning',
                body: 'Missing the final train, called Shuden, means you have no public transit way to get home until dawn.'
              }
            ]
          },
          {
            mediaKey: 'bg_tokyo_park_night',
            title: 'Surviving Until the First Train',
            bullets: [
              {
                heading: 'Convenience Store & Park Drinks',
                body: 'Buying canned drinks at a 24-hour convenience store and hanging out at a park or on the street until morning.'
              },
              {
                heading: 'Karaoke or Internet Cafes',
                body: 'Paying to stay inside a private karaoke booth or 24-hour internet cafe like Kaikatsu Club to rest or sleep until 5:00 AM.'
              },
              {
                heading: 'Expensive Late-Night Taxis',
                body: 'Taking a taxi home, which often costs over $100 with late-night surcharges.'
              }
            ]
          }
        ]
      }
    },
    {
      id: 'd2_25',
      type: 'dialogue',
      bg: 'bg_tokyo_park_night',
      speaker: 'Kenji',
      character: { id: 'kenji', emotion: 'sleepy' },
      text: "No choice... I don't have enough cash on me anyway, so I guess I'm spending the night at the park."
    },
    {
      id: 'd2_end',
      type: 'day_end',
      bg: 'bg_black',
      title: 'END'
    }
  ],

  // ==========================================================================
  // DAY 3: 兄・Sora編（東京の大学生の1日）
  // ==========================================================================
  day3: [
    {
      id: 'd3_01',
      type: 'dialogue',
      bg: 'bg_sato_entrance_morning',
      speaker: 'Sora',
      character: { id: 'sora', emotion: 'sleepy' },
      text: 'Ugh... I have an 8:50 AM lecture today. Time to catch the train to [campus].'
    },
    {
      id: 'd3_02',
      type: 'quiz',
      bg: 'bg_sato_entrance_morning',
      speaker: 'Sora',
      character: { id: 'sora', emotion: 'normal' },
      text: "I'm heading out!",
      quiz: {
        question: 'Where do most university students in Tokyo live while attending college?',
        options: ['Commute by train', 'On-campus dorms', 'Fraternity houses'],
        correctIndex: 0,
        wrongFeedback: {
          1: 'Unlike US campuses, most urban Tokyo universities have almost no on-campus dorms!',
          2: 'Fraternity houses are not a thing in Japan—students commute by train!'
        },
        revealSlides: [
          {
            mediaKey: 'bg_university_campus',
            title: 'Correct! Commuter Campuses in Tokyo',
            bullets: [
              {
                heading: 'No On-Campus Dorms',
                body: 'Unlike American colleges, most universities in urban Tokyo do not have on-campus dormitories, so students live at home or in apartments and transfer trains to reach class.'
              },
              {
                heading: 'Epic Commutes',
                body: 'It is not unusual to have friends who spend up to 3 hours each way commuting by train just to get to campus.'
              }
            ]
          }
        ]
      }
    },
    {
      id: 'd3_03',
      type: 'telop',
      bg: 'bg_black',
      title: 'At the University'
    },
    {
      id: 'd3_04',
      type: 'dialogue',
      bg: 'bg_university_campus',
      speaker: 'Sora',
      character: { id: 'sora', emotion: 'happy' },
      text: 'Lucky me—I only have [1st Period] today!',
      keywordPopup: {
        keyword: '1st Period',
        slides: [
          {
            mediaKey: 'bg_university_campus',
            title: 'University Class Schedule — 1st Period',
            bullets: [
              {
                heading: 'Flexible Course Selection',
                body: 'Japanese universities divide the day into fixed time slots, allowing students to freely choose which lectures to take.'
              },
              {
                heading: 'Long 90 to 100 Minute Lectures',
                body: 'Each university period lasts 90 to 100 minutes—more than double an elementary school lesson.'
              }
            ]
          },
          {
            mediaKey: 'bg_university_campus',
            title: 'University Workload — Humanities vs. STEM',
            bullets: [
              {
                heading: 'Undergraduate Lab Research',
                body: 'Depending on the university, Japanese students join research laboratories and write a graduation thesis while still undergraduates, keeping STEM majors busy with required lab classes.'
              },
              {
                heading: 'Lighter Schedules in Some Majors',
                body: 'Because Japan has a high college enrollment rate, students in certain humanities departments have very few required classes and only go to campus 2 or 3 days a week.'
              }
            ]
          }
        ]
      }
    },
    {
      id: 'd3_05',
      type: 'telop',
      bg: 'bg_black',
      title: 'After Class'
    },
    {
      id: 'd3_06',
      type: 'dialogue',
      bg: 'bg_university_campus',
      speaker: 'Sora',
      character: { id: 'sora', emotion: 'happy' },
      text: "Class is finally over! Now I'm heading to Shinjuku for a date with my girlfriend—I can't wait!"
    },
    {
      id: 'd3_07',
      type: 'telop',
      bg: 'bg_black',
      title: 'Shinjuku'
    },
    {
      id: 'd3_08',
      type: 'dialogue',
      bg: 'bg_shinjuku_station',
      speaker: 'Sora',
      character: { id: 'sora', emotion: 'panic' },
      text: 'Man, [Shinjuku] is way too huge and complicated—I totally got lost!',
      keywordPopup: {
        keyword: 'Shinjuku',
        slides: [
          {
            mediaKey: 'bg_shinjuku_station',
            title: 'The Ultimate Labyrinth — Shinjuku Station',
            bullets: [
              {
                heading: 'Massive Rail Hub',
                body: "Served by over 10 train and subway lines across 5 different rail companies, handling roughly 3.5 million passengers a day—over 4 times the daily foot traffic of New York's Grand Central Terminal."
              },
              {
                heading: 'Over 200 Exits',
                body: 'With more than 200 exits spread across underground malls and multi-level platforms—compared to around 40 to 50 exits at major US hubs like Penn Station—even lifelong Tokyo locals get lost.'
              },
              {
                heading: 'Packed Concourses',
                body: 'Massive crowds flow through the corridors nonstop, making it hard to even walk in a straight line.'
              }
            ]
          },
          {
            mediaKey: 'day3.videoShinjukuCrowd',
            mediaType: 'video',
            title: "Inside Shinjuku Station — Navigating the World's Busiest Terminal",
            bullets: [
              {
                heading: 'Nonstop Commuter Flow',
                body: 'Watch how millions of riders weave past each other smoothly without bumping into anyone.'
              }
            ]
          }
        ]
      }
    },
    {
      id: 'd3_09',
      type: 'dialogue',
      bg: 'bg_shinjuku_station',
      speaker: 'Sora',
      character: { id: 'sora', emotion: 'panic' },
      text: 'Finally made it to the meetup spot! Five minutes early—barely safe, though it is packed out here.'
    },
    {
      id: 'd3_10',
      type: 'quiz',
      bg: 'bg_shinjuku_station',
      speaker: 'Sora',
      character: { id: 'sora', emotion: 'normal' },
      text: 'Huh? Look over there—that woman just tripped and fell. Should I rush over and help her up?',
      quiz: {
        question: 'In Japan, how do bystanders usually react when someone trips in public without serious injury?',
        options: ['Leave them alone', 'Crowd around', 'Loudly ask if okay'],
        correctIndex: 0,
        wrongFeedback: {
          1: 'Swarming someone in Japan usually makes them feel even more embarrassed!',
          2: 'Shouting across a quiet crowd draws way too much unwanted attention!'
        },
        revealSlides: [
          {
            mediaKey: 'bg_shinjuku_station',
            title: 'Correct! Saving Face in Public — Enryo',
            bullets: [
              {
                heading: 'Avoiding Public Embarrassment',
                body: 'In Japan, drawing sudden attention to someone who tripped in a crowd can make them feel deeply embarrassed rather than helped.'
              },
              {
                heading: 'Quiet Consideration',
                body: 'Unless someone is visibly injured or unable to get up, passersby intentionally look away and give them space so they can recover their composure quietly.'
              }
            ]
          }
        ]
      }
    },
    {
      id: 'd3_11',
      type: 'dialogue',
      bg: 'bg_shinjuku_station',
      speaker: 'Sora',
      character: { id: 'sora', emotion: 'normal' },
      text: "Right, I shouldn't draw unnecessary attention to her. She looks okay, so I'll give her space."
    },
    {
      id: 'd3_12',
      type: 'dialogue',
      bg: 'bg_shinjuku_station',
      speaker: 'Sora',
      character: { id: 'sora', emotion: 'happy' },
      secondaryCharacter: { id: 'girlfriend', assetKey: 'char_girlfriend_happy' },
      text: "Oh! There's my girlfriend! Over here!!"
    },
    {
      id: 'd3_13',
      type: 'dialogue',
      bg: 'bg_shinjuku_station',
      speaker: 'Girlfriend',
      character: { id: 'girlfriend', assetKey: 'char_girlfriend_happy' },
      secondaryCharacter: { id: 'sora', assetKey: 'sora_happy' },
      text: 'Sorry to keep you waiting!'
    },
    {
      id: 'd3_14',
      type: 'dialogue',
      bg: 'bg_shinjuku_station',
      speaker: 'Sora',
      character: { id: 'sora', emotion: 'happy' },
      secondaryCharacter: { id: 'girlfriend', assetKey: 'char_girlfriend_happy' },
      text: 'Not at all! I actually just got here myself!'
    },
    {
      id: 'd3_15',
      type: 'dialogue',
      bg: 'bg_shinjuku_station',
      speaker: 'Girlfriend',
      character: { id: 'girlfriend', assetKey: 'char_girlfriend_happy' },
      secondaryCharacter: { id: 'sora', assetKey: 'sora_happy' },
      text: "So, right off the bat—I'm feeling a little peckish. Mind if we stop by a [Konbini]?"
    },
    {
      id: 'd3_16',
      type: 'telop',
      bg: 'bg_black',
      title: 'At the Konbini'
    },
    {
      id: 'd3_17',
      type: 'dialogue',
      bg: 'bg_konbini_night',
      speaker: 'Sora',
      character: { id: 'sora', emotion: 'happy' },
      secondaryCharacter: { id: 'girlfriend', assetKey: 'char_girlfriend_happy' },
      text: 'We made it to the [Konbini]! Hmm, what should I grab?',
      keywordPopup: {
        keyword: 'Konbini',
        slides: [
          {
            mediaKey: 'bg_konbini_night',
            title: 'Japanese Convenience Stores — Konbini',
            bullets: [
              {
                heading: 'Open 24/7 Everywhere',
                body: 'Chains like 7-Eleven, FamilyMart, and Lawson sit on nearly every block, offering hot fried snacks, fresh rice balls, ATMs, and bill payments around the clock.'
              },
              {
                heading: 'Restaurant-Quality Hot Food',
                body: 'Freshly fried convenience store chicken costs only around $1.50 and rivals fast-food restaurants in taste and crispiness.'
              }
            ]
          }
        ]
      }
    },
    {
      id: 'd3_18',
      type: 'dialogue',
      bg: 'bg_konbini_night',
      speaker: 'Sora',
      character: { id: 'sora', emotion: 'happy' },
      secondaryCharacter: { id: 'girlfriend', assetKey: 'char_girlfriend_happy' },
      text: "Konbini fried chicken is seriously unbeatable—I can't believe it's only $1.50! I could eat this every day. What did you get?"
    },
    {
      id: 'd3_19',
      type: 'dialogue',
      bg: 'bg_konbini_night',
      speaker: 'Girlfriend',
      character: { id: 'girlfriend', assetKey: 'char_girlfriend_happy' },
      secondaryCharacter: { id: 'sora', assetKey: 'sora_happy' },
      text: 'I got bubble tea!'
    },
    {
      id: 'd3_20',
      type: 'dialogue',
      bg: 'bg_konbini_night',
      speaker: 'Sora',
      character: { id: 'sora', emotion: 'happy' },
      secondaryCharacter: { id: 'girlfriend', assetKey: 'char_girlfriend_happy' },
      text: 'Nice! Want to take a walk while we finish these?'
    },
    {
      id: 'd3_21',
      type: 'telop',
      bg: 'bg_black',
      title: '1 Hour Later'
    },
    {
      id: 'd3_22',
      type: 'quiz',
      bg: 'bg_shinjuku_station',
      speaker: 'Sora',
      character: { id: 'sora', emotion: 'normal' },
      secondaryCharacter: { id: 'girlfriend', assetKey: 'char_girlfriend_happy' },
      text: 'This is fun! Oh, by the way—these empty wrappers are getting annoying to carry around.',
      quiz: {
        question: 'Why is it so hard to find public trash cans on Japanese streets, even though the cities are spotless?',
        options: ['Carry trash home', 'Robots collect it', 'Littering is legal'],
        correctIndex: 0,
        wrongFeedback: {
          1: 'No robots yet—people actually carry their own trash all the way home!',
          2: 'No way! The streets stay spotless because everyone takes their trash home!'
        },
        revealSlides: [
          {
            mediaKey: 'bg_shinjuku_station',
            title: 'Correct! Why Japan Has Almost No Street Trash Cans',
            bullets: [
              {
                heading: 'Security & Anti-Terrorism',
                body: 'Trash cans were widely removed from stations and public spaces to prevent suspicious or dangerous items from being hidden inside.'
              },
              {
                heading: 'High Maintenance Costs',
                body: 'Emptying bins, paying sanitation staff, and cleaning around overflowing cans creates heavy labor and disposal costs—even convenience stores have reduced outdoor bins.'
              },
              {
                heading: 'Household Dumping & Sorting Issues',
                body: 'Public bins often attract illegal household trash, sorting violations, crows, and odor problems, so people carry trash home in a small bag.'
              }
            ]
          }
        ]
      }
    },
    {
      id: 'd3_23',
      type: 'dialogue',
      bg: 'bg_shinjuku_station',
      speaker: 'Sora',
      character: { id: 'sora', emotion: 'happy' },
      secondaryCharacter: { id: 'girlfriend', assetKey: 'char_girlfriend_happy' },
      text: "Here, give me your trash—I'll carry it home in my bag."
    },
    {
      id: 'd3_24',
      type: 'dialogue',
      bg: 'bg_shinjuku_station',
      speaker: 'Girlfriend',
      character: { id: 'girlfriend', assetKey: 'char_girlfriend_happy' },
      secondaryCharacter: { id: 'sora', assetKey: 'sora_happy' },
      text: 'Thank you! Oh, look at the time—our dinner reservation is coming right up!'
    },
    {
      id: 'd3_25',
      type: 'telop',
      bg: 'bg_black',
      title: 'After Dinner'
    },
    {
      id: 'd3_26',
      type: 'dialogue',
      bg: 'bg_shinjuku_station',
      speaker: 'Sora',
      character: { id: 'sora', emotion: 'happy' },
      secondaryCharacter: { id: 'girlfriend', assetKey: 'char_girlfriend_happy' },
      text: "Dinner was so good! Hey, there's a park nearby with a really pretty night view—want to check it out?"
    },
    {
      id: 'd3_27',
      type: 'dialogue',
      bg: 'bg_shinjuku_station',
      speaker: 'Girlfriend',
      character: { id: 'girlfriend', assetKey: 'char_girlfriend_happy' },
      secondaryCharacter: { id: 'sora', assetKey: 'sora_happy' },
      text: "Sounds great! Let's go!"
    },
    {
      id: 'd3_28',
      type: 'telop',
      bg: 'bg_black',
      title: 'At the Park'
    },
    {
      id: 'd3_29',
      type: 'quiz',
      bg: 'bg_tokyo_park_night',
      speaker: 'Girlfriend',
      character: { id: 'girlfriend', assetKey: 'char_girlfriend_happy' },
      secondaryCharacter: { id: 'sora', assetKey: 'sora_happy' },
      text: 'Wow, it really is gorgeous here! There is so much nature too—I never knew a spot like this existed!',
      quiz: {
        question: 'The mood is romantic and Sora wants to tell his girlfriend she looks beautiful—what does he say in classic Japanese style?',
        options: ['The moon is pretty', 'You are gorgeous', 'Say nothing at all'],
        correctIndex: 0,
        wrongFeedback: {
          1: "Too direct for a shy Japanese guy—there's a much more poetic phrase!",
          2: "Don't chicken out completely! There's a famous indirect way to say it!"
        },
        revealSlides: [
          {
            mediaKey: 'bg_tokyo_park_night',
            title: 'Correct! Indirect Romance — Tsuki ga Kirei Desu Ne',
            bullets: [
              {
                heading: 'High-Context Communication',
                body: 'Japanese is a deeply high-context language where people rely on shared atmosphere and subtle hints rather than spelling every feeling out directly.'
              },
              {
                heading: 'Modesty as a Virtue',
                body: 'Because humility and restraint are prized, expressing romantic affection indirectly—famously phrased as saying the moon is beautiful—is considered poetic and sincere.'
              }
            ]
          }
        ]
      }
    },
    {
      id: 'd3_30',
      type: 'dialogue',
      bg: 'bg_tokyo_park_night',
      speaker: 'Girlfriend',
      character: { id: 'girlfriend', assetKey: 'char_girlfriend_happy' },
      secondaryCharacter: { id: 'sora', assetKey: 'sora_happy' },
      text: 'Saying the moon is pretty... You sure know how to be romantic!'
    },
    {
      id: 'd3_31',
      type: 'telop',
      bg: 'bg_black',
      title: '1 Hour Later'
    },
    {
      id: 'd3_32',
      type: 'dialogue',
      bg: 'bg_tokyo_train_night',
      speaker: 'Girlfriend',
      character: { id: 'girlfriend', assetKey: 'char_girlfriend_happy' },
      secondaryCharacter: { id: 'sora', assetKey: 'sora_