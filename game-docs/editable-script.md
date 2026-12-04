// ============================================================================
// 3 Days in Tokyo: Everyday Life Through One Family — Master Script Data
// ※既存アセットキー（bg_*, キャラ名_*, reveal*, popup*）は一切変更せず再利用
// ※新規追加サブキャラ4体（後ほど画像追加）:
//   - teacher_normal
//   - boss_normal
//   - girlfriend_happy
//   - mother_happy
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
  // DAY 1: 妹・Yui編（東京の小学生の1日 — 全訂正反映・完全版）
  // ==========================================================================
  day1: [
    // --- Scene 1-1 〜 1-8: 自宅リビングの朝〜登校クイズ ---
    {
      id: 'd1_01',
      type: 'dialogue',
      bg: 'bg_home_room',
      speaker: 'Yui',
      character: { id: 'yui', emotion: 'sleepy' },
      text: "Ugh... I'm so sleepy, but I have to go to school. Good morning, Mom."
    },
    {
      id: 'd1_02',
      type: 'dialogue',
      bg: 'bg_home_room',
      speaker: 'Mom',
      text: "Morning! Here's your breakfast—rice, miso soup, and grilled fish."
    },
    {
      id: 'd1_03',
      type: 'dialogue',
      bg: 'bg_home_room',
      speaker: 'Yui',
      character: { id: 'yui', emotion: 'happy' },
      text: 'Thank you! Munch, munch... That was so good!'
    },
    {
      id: 'd1_04',
      type: 'dialogue',
      bg: 'bg_home_room',
      speaker: 'Mom',
      text: 'Look at the clock! You only have five minutes left—hurry up!'
    },
    {
      id: 'd1_05',
      type: 'dialogue',
      bg: 'bg_home_room',
      speaker: 'Yui',
      character: { id: 'yui', emotion: 'panic' },
      text: "Oh no, I'm gonna be late! Okay, I'll hurry!"
    },
    {
      id: 'd1_06',
      type: 'dialogue',
      bg: 'bg_home_room',
      speaker: 'Mom',
      text: 'Make sure you grab your backpack before you run out!'
    },
    {
      id: 'd1_07',
      type: 'dialogue',
      bg: 'bg_home_room',
      speaker: 'Yui',
      character: { id: 'yui', assetKey: 'sister_randoseru.png' },
      text: 'Got it! I really love this color on my [Randoseru]!',
      keywordPopup: {
        keyword: 'Randoseru',
        slides: [
          {
            mediaKey: 'day1.popupRandoseru',
            title: 'Randoseru — Japanese Elementary School Backpack',
            bullets: [
              {
                heading: 'Built for 6 Years',
                body: 'A sturdy, handcrafted leather backpack used every day from Grade 1 through Grade 6, typically costing $350 to $450.'
              },
              {
                heading: 'High Functionality & Capacity',
                body: 'Engineered to hold heavy textbooks, notebooks, a pencil case, and water bottles neatly inside a rigid box frame.'
              },
              {
                heading: 'Ergonomic Shoulder Support',
                body: "Specially designed padded straps and back cushions distribute weight evenly so it does not strain a child's shoulders or posture."
              }
            ]
          },
          {
            mediaKey: 'day1.descSeifuku',
            title: 'School Uniforms — Seifuku',
            bullets: [
              {
                heading: 'Casual Clothes in Public Elementary School',
                body: 'Public elementary school students in Japan generally do not wear uniforms, while standardized uniforms called Seifuku become mandatory starting in junior high school at age 12.'
              },
              {
                heading: 'Active Play & Easy Washing',
                body: 'Elementary kids run around and get dirty every day, so comfortable, washable everyday clothes are far more practical.'
              },
              {
                heading: 'Rapid Growth Spurts',
                body: 'Children grow out of their clothes quickly between ages 6 and 12, making expensive tailored uniforms hard to keep up with.'
              }
            ]
          }
        ]
      }
    },
    {
      id: 'd1_08',
      type: 'quiz',
      bg: 'bg_home_room',
      speaker: 'Yui',
      character: { id: 'yui', assetKey: 'sister_randoseru.png' },
      text: "Alright, I'm off! Ittekimasu!",
      quiz: {
        question: 'How does Yui get to her elementary school?',
        options: ['Walk in a group', 'Train alone', 'School bus'],
        correctIndex: 0,
        wrongFeedback: {
          1: 'My public elementary school is right in my neighborhood—no train needed!',
          2: 'Public elementary schools don\'t have school buses, and parent drop-offs are usually against the rules!'
        },
        revealSlides: [
          {
            mediaKey: 'day1.revealShudanToko',
            title: 'Correct! Shudan Toko — Group Walking',
            bullets: [
              {
                heading: 'Strict School Districts',
                body: 'Kids attend assigned neighborhood elementary schools within a 5-to-20-minute walk.'
              },
              {
                heading: 'Grade 1–6 Walking Groups',
                body: 'Neighborhood students form mixed-grade groups and walk together with no parents.'
              },
              {
                heading: 'Protecting Younger Kids',
                body: 'Older students walk at the front and back with 1st-graders safely in the middle.'
              },
              {
                heading: 'Core Values',
                body: 'Builds teamwork, responsibility, and mutual support from age six.'
              }
            ]
          }
        ]
      }
    },

    // --- 学校到着後テロップ & Quiz #2: 上履き＆名札（2枚スライド） ---
    {
      id: 'd1_09',
      type: 'telop',
      bg: 'bg_black',
      title: 'Arriving at School'
    },
    {
      id: 'd1_10',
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
            title: 'Correct! Indoor Shoes — Uwabaki',
            bullets: [
              {
                heading: 'Mandatory Indoor Shoes',
                body: 'Every student must prepare their own pair of indoor shoes called Uwabaki and switch into them at the entrance lockers.'
              },
              {
                heading: 'Matching Design',
                body: 'Almost all students wear the exact same plain white slip-on design, avoiding competition over brand-name sneakers.'
              },
              {
                heading: 'Separate Gym Shoes',
                body: 'On top of regular Uwabaki, students keep a separate pair of athletic indoor shoes strictly for the gymnasium.'
              },
              {
                heading: 'Cleanliness & Discipline',
                body: 'Keeps classrooms spotless and builds daily respect for shared spaces.'
              }
            ]
          },
          {
            mediaKey: 'day1.descNafuda',
            title: 'School Name Tags — Nafuda',
            bullets: [
              {
                heading: 'Daily Name Tags',
                body: 'Besides changing shoes, students must pin a cloth name tag called Nafuda showing their grade, class, and name onto their shirt every morning.'
              },
              {
                heading: 'Large Tokyo Student Bodies',
                body: "Tokyo elementary schools often have hundreds of students per grade, so name tags help classmates and teachers quickly learn everyone's names."
              },
              {
                heading: 'Building Good Habits',
                body: 'Putting on Uwabaki and Nafuda every day instills responsibility, routine, and a sense of belonging.'
              }
            ]
          }
        ]
      }
    },

    // --- 始業チャイム（独立シーン）→ ギリギリ到着 → 全校集会 ---
    {
      id: 'd1_11a',
      type: 'dialogue',
      bg: 'bg_school_classroom',
      sfx: 'chime',
      text: 'Kin-kon-kan-kon...'
    },
    {
      id: 'd1_11b',
      type: 'dialogue',
      bg: 'bg_school_classroom',
      speaker: 'Yui',
      character: { id: 'yui', emotion: 'panic' },
      text: 'Phew, I barely made it in time!!'
    },
    {
      id: 'd1_12',
      type: 'dialogue',
      bg: 'bg_school_classroom',
      speaker: 'Teacher',
      text: 'Everyone, line up in the hallway right now—we have [Zenkoshukai] today!',
      keywordPopup: {
        keyword: 'Zenkoshukai',
        slides: [
          {
            mediaKey: 'day1.popupAssemblyTaiikuzuwari',
            title: 'School Assembly — Zenkoshukai',
            bullets: [
              {
                heading: 'Standing While Listening',
                body: 'When the principal or teachers speak during an assembly, students are generally expected to stand straight and pay attention.'
              },
              {
                heading: 'Sitting Style — Taiiku-zuwari',
                body: 'While waiting for teachers or during longer announcements on the gym floor, students must sit with their knees hugged to their chest in a formal posture called Taiiku-zuwari.'
              },
              {
                heading: 'Group Discipline',
                body: 'Practiced from age six so hundreds of students stay organized and focused without chairs.'
              }
            ]
          }
        ]
      }
    },
    {
      id: 'd1_13',
      type: 'dialogue',
      bg: 'bg_school_classroom',
      speaker: 'Yui',
      character: { id: 'yui', emotion: 'tired' },
      text: 'Ugh, Zenkoshukai was the absolute worst... Sitting on that hard gym floor is so boring.'
    },

    // --- 授業開始チャイム → 結衣セリフ → 時間割紙のみ表示 ---
    {
      id: 'd1_14a',
      type: 'dialogue',
      bg: 'bg_school_classroom',
      sfx: 'chime',
      text: 'Kin-kon-kan-kon...'
    },
    {
      id: 'd1_14b',
      type: 'dialogue',
      bg: 'bg_school_classroom',
      speaker: 'Yui',
      character: { id: 'yui', emotion: 'happy' },
      text: "Alright, time for class! Let's check today's schedule."
    },
    {
      id: 'd1_15',
      type: 'dialogue',
      bg: 'day1.scheduleElementary',
      speaker: 'Yui',
      text: "Each period is 45 minutes long! Looks like we have Moral Education first today. I can't wait!"
    },

    // --- 授業後テロップ（背景そのまま）→ 4時間目終了チャイム → Quiz #3: 給食＆掃除（2枚スライド） ---
    {
      id: 'd1_16',
      type: 'telop',
      bg: 'bg_school_classroom',
      title: 'After Class'
    },
    {
      id: 'd1_17a',
      type: 'dialogue',
      bg: 'bg_school_classroom',
      sfx: 'chime',
      text: 'Kin-kon-kan-kon...'
    },
    {
      id: 'd1_17b',
      type: 'quiz',
      bg: 'bg_school_classroom',
      speaker: 'Yui',
      character: { id: 'yui', emotion: 'happy' },
      text: "Phew, 4th period is finally over! Next up is lunchtime—I'm starving!",
      quiz: {
        question: 'What is lunch like at a Japanese public elementary school?',
        options: ['School-provided meal', 'Lunchbox every day', 'School cafeteria'],
        correctIndex: 0,
        wrongFeedback: {
          1: 'Actually, everyone eats the exact same school-provided meal!',
          2: "Japanese public elementary schools don't even have cafeterias!"
        },
        revealSlides: [
          {
            mediaKey: 'day1.revealKyushoku',
            title: 'Correct! School Lunch — Kyushoku',
            bullets: [
              {
                heading: 'Nutritionally Balanced Meals',
                body: 'Instead of bringing lunch from home, students eat hot, balanced meals planned by a school nutritionist.'
              },
              {
                heading: 'Rotating Lunch Duty — Kyushoku Toban',
                body: 'Every student takes turns on lunch duty, wearing white aprons, caps, and masks to serve the food brought from the school kitchen to their classmates.'
              }
            ]
          },
          {
            mediaKey: 'day1.descSojiCleaning',
            title: 'School Cleaning Time — Soji',
            bullets: [
              {
                heading: 'Daily Cleaning Routine',
                body: 'Every day after lunch, students use brooms and damp rags to clean their own classrooms and nearby hallways during Soji.'
              },
              {
                heading: 'Responsibility & Teamwork',
                body: 'Both serving lunch and cleaning shared spaces are designed to teach kids responsibility for what they eat and use, as well as how to cooperate with others.'
              }
            ]
          }
        ]
      }
    },

    // --- 午後授業チャイム → 先生 → 漢字青字解説 → Quiz #4: 漢字1,026字 ---
    {
      id: 'd1_18a',
      type: 'dialogue',
      bg: 'bg_school_classroom',
      sfx: 'chime',
      text: 'Kin-kon-kan-kon...'
    },
    {
      id: 'd1_18b',
      type: 'dialogue',
      bg: 'bg_school_classroom',
      speaker: 'Teacher',
      text: "Next up is Japanese class—we're starting with a Kanji quiz today!"
    },
    {
      id: 'd1_19',
      type: 'quiz',
      bg: 'bg_school_classroom',
      speaker: 'Yui',
      character: { id: 'yui', emotion: 'panic' },
      text: "A [Kanji] quiz?! Ugh, I'm so bad at Kanji—I can never remember how to write them!",
      keywordPopup: {
        keyword: 'Kanji',
        slides: [
          {
            mediaKey: 'day1.revealKanjiDrill',
            title: 'Japanese Writing System — Kanji',
            bullets: [
              {
                heading: 'Three Writing Systems',
                body: 'Japanese uses three scripts together—Hiragana, Katakana, and complex characters adopted from Chinese called Kanji.'
              },
              {
                heading: 'Daily Handwriting Drills',
                body: 'Unlike alphabets, each Kanji has its own meaning, multiple readings, and strict stroke order that students memorize by writing repeatedly in grid notebooks.'
              }
            ]
          }
        ]
      },
      quiz: {
        question: 'How many Kanji characters do students learn in elementary school alone?',
        options: ['100', '500', '1,026'],
        correctIndex: 2,
        wrongFeedback: {
          0: 'Way more than 100!',
          1: 'Keep going higher!'
        },
        revealSlides: [
          {
            mediaKey: 'day1.revealKanjiDrill',
            title: 'Correct! 1,026 Elementary Kanji',
            bullets: [
              {
                heading: '1,026 Characters by Grade 6',
                body: 'Elementary students learn 1,026 specific Kanji between ages 6 and 12.'
              },
              {
                heading: 'Repetitive Kanji Drills',
                body: 'Students use dedicated practice workbooks called Kanji Drills, writing the exact same character hundreds of times until muscle memory takes over.'
              },
              {
                heading: 'Lifelong Foundation',
                body: 'Those 1,026 characters make up nearly half of the 2,136 Joyo Kanji required to read newspapers and books in daily adult life.'
              }
            ]
          }
        ]
      }
    },

    // --- 下校チャイム → 疲れセリフ → Quiz #5: 放課後の塾＆夜のひとり電車（2枚スライド） ---
    {
      id: 'd1_20a',
      type: 'dialogue',
      bg: 'bg_school_classroom',
      sfx: 'chime',
      text: 'Kin-kon-kan-kon...'
    },
    {
      id: 'd1_20b',
      type: 'quiz',
      bg: 'bg_school_classroom',
      speaker: 'Yui',
      character: { id: 'yui', emotion: 'tired' },
      text: "School's finally over for today! Phew, I'm exhausted!",
      quiz: {
        question: 'What do many elementary school students in Tokyo do right after school?',
        options: ['Go to cram school', 'Play at the park', 'Go straight home'],
        correctIndex: 0,
        wrongFeedback: {
          1: 'I wish! In Tokyo, lots of kids head straight to cram school instead of the park!',
          2: 'Not yet—my day is only half over! I still have evening classes at Juku!'
        },
        revealSlides: [
          {
            mediaKey: 'day1.descJukuNight',
            title: 'Correct! Cram School — Juku',
            bullets: [
              {
                heading: 'After-School Study',
                body: 'Many Tokyo elementary students head straight to private cram schools called Juku to prepare for competitive junior high entrance exams.'
              },
              {
                heading: 'Long Evening Hours',
                body: 'Classes often run from 5:00 PM until 9:00 PM, meaning kids eat boxed dinners during short breaks between lessons.'
              }
            ]
          },
          {
            mediaKey: 'day1.revealKidTrain',
            title: 'Commuting Alone at Night',
            bullets: [
              {
                heading: 'Solo Train Rides',
                body: 'Even late at night around 9:00 PM, it is very common in Tokyo for elementary school kids to ride crowded commuter trains completely alone without parents.'
              },
              {
                heading: 'High Public Safety & Independence',
                body: "Reflects Tokyo's remarkably low street crime rate and a culture that encourages children to navigate public transit independently from a young age."
              }
            ]
          }
        ]
      }
    },

    // --- 帰宅後テロップ → 22時帰宅 → ガチャ → ただいま／おかえり → END ---
    {
      id: 'd1_21',
      type: 'telop',
      bg: 'bg_black',
      title: 'Back Home'
    },
    {
      id: 'd1_22',
      type: 'dialogue',
      bg: 'bg_sato_entrance_night',
      speaker: 'Yui',
      character: { id: 'yui', emotion: 'tired' },
      text: "Finally made it home... It's already 10:00 PM! What a long day."
    },
    {
      id: 'd1_23',
      type: 'dialogue',
      bg: 'bg_sato_entrance_night',
      sfx: 'door_open',
      text: '*Clack...*'
    },
    {
      id: 'd1_24',
      type: 'dialogue',
      bg: 'bg_sato_living_night',
      speaker: 'Yui',
      character: { id: 'yui', emotion: 'happy' },
      text: "I'm home!!"
    },
    {
      id: 'd1_25',
      type: 'dialogue',
      bg: 'bg_sato_living_night',
      speaker: 'Mom',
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
  // DAY 2: 父・Kenji編（東京の会社員の1日 — 全訂正反映・完全版）
  // ==========================================================================
  day2: [
    // --- Scene 2-1 〜 2-3: 朝の玄関＆満員電車クイズ（5枚スライド） ---
    {
      id: 'd2_01',
      type: 'dialogue',
      bg: 'bg_sato_entrance_morning',
      speaker: 'Kenji',
      character: { id: 'kenji', emotion: 'normal' },
      secondaryCharacter: { id: 'kaori', assetKey: 'mother_happy.png' },
      text: 'Alright, time to head to the office. Have a good day!'
    },
    {
      id: 'd2_02',
      type: 'dialogue',
      bg: 'bg_sato_entrance_morning',
      speaker: 'Mother',
      character: { id: 'kaori', assetKey: 'mother_happy.png' },
      secondaryCharacter: { id: 'kenji', assetKey: 'dad_suit.png' },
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
            mediaKey: 'day2.revealTokyoTrainNetwork',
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
            mediaKey: 'day2.revealTrainFrequency',
            title: 'Trains Arrive Every 3 Minutes',
            bullets: [
              {
                heading: 'Ultra-Frequent Service',
                body: 'During peak hours, major Tokyo train lines arrive every 2 to 3 minutes, so commuters rarely need to check a timetable.'
              }
            ]
          },
          {
            mediaKey: 'day2.revealTrainQueue',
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
            mediaKey: 'day2.revealDelayCertificate',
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

    // --- Scene 2-4 〜 2-5: オフィス到着テロップ＆ノッククイズ ---
    {
      id: 'd2_05',
      type: 'telop',
      bg: 'bg_black',
      title: 'Arriving at the Office'
    },
    {
      id: 'd2_06',
      type: 'quiz',
      bg: 'bg_office_door',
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
            mediaKey: 'day2.revealBusinessKnock',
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

    // --- Scene 2-6 〜 2-7: 会議終了テロップ＆謙遜クイズ ---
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
      character: { id: 'boss', assetKey: 'boss_normal.png' },
      secondaryCharacter: { id: 'kenji', assetKey: 'dad_suit.png' },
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
            mediaKey: 'day2.revealHumbleBow',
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

    // --- Scene 2-8 〜 2-9: 定時テロップ＆残業（ブラック企業解説） ---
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
      character: { id: 'kenji', emotion: 'tired' },
      text: "It's already closing time, yet I'm nowhere near done... Nobody else around me is leaving either. Looks like I'm working [Zangyo] again tonight.",
      keywordPopup: {
        keyword: 'Zangyo',
        slides: [
          {
            mediaKey: 'day2.popupZangyo',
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

    // --- Scene 2-10 〜 2-12: 3時間後テロップ＆飲み会への誘い ---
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
      character: { id: 'boss', assetKey: 'boss_normal.png' },
      secondaryCharacter: { id: 'kenji', assetKey: 'dad_suit.png' },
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
      secondaryCharacter: { id: 'boss', assetKey: 'boss_normal.png' },
      text: 'I would love to join you!'
    },
    {
      id: 'd2_17',
      type: 'dialogue',
      bg: 'bg_office_night',
      speaker: 'Boss',
      character: { id: 'boss', assetKey: 'boss_normal.png' },
      text: "Great! Let's go!"
    },
    {
      id: 'd2_18',
      type: 'telop',
      bg: 'bg_black',
      title: 'Heading to the Izakaya'
    },

    // --- Scene 2-13 〜 2-14: 居酒屋（2枚スライド）＆二軒目 ---
    {
      id: 'd2_19',
      type: 'dialogue',
      bg: 'bg_izakaya_night',
      speaker: 'Kenji',
      character: { id: 'kenji', emotion: 'happy' },
      text: 'We made it to the [Izakaya]!',
      keywordPopup: {
        keyword: 'Izakaya',
        slides: [
          {
            mediaKey: 'day2.popupIzakayaNomihodai',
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
            mediaKey: 'day2.popupIzakayaEtiquette',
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
      character: { id: 'boss', assetKey: 'boss_normal.png' },
      secondaryCharacter: { id: 'kenji', assetKey: 'dad_panic.png' },
      text: "Kenji! Let's head to [Nikenme]!",
      keywordPopup: {
        keyword: 'Nikenme',
        slides: [
          {
            mediaKey: 'day2.popupNikenme',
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

    // --- Scene 2-15 〜 2-17: 二軒目終わり〜終電逃し（2枚スライド）〜公園で夜明かし ---
    {
      id: 'd2_23',
      type: 'telop',
      bg: 'bg_black',
      title: 'After the Second Bar'
    },
    {
      id: 'd2_24',
      type: 'dialogue',
      bg: 'bg_tokyo_station_midnight',
      speaker: 'Kenji',
      character: { id: 'kenji', emotion: 'panic' },
      text: 'Oh no... I missed the [Shuden]!!',
      keywordPopup: {
        keyword: 'Shuden',
        slides: [
          {
            mediaKey: 'day2.popupShudenGate',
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
            mediaKey: 'day2.popupMissedLastTrain',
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
      bg: 'bg_dirty_street_night',
      speaker: 'Kenji',
      character: { id: 'kenji', emotion: 'hangover' },
      text: "No choice... I don't have enough cash on me anyway, so I guess I'm spending the night on the street."
    },
    {
      id: 'd2_end',
      type: 'day_end',
      bg: 'bg_black',
      title: 'END'
    }
  ],

  // ==========================================================================
  // DAY 3: 兄・Sora編（東京の大学生の1日 — 全訂正反映・完全版）
  // ==========================================================================
  day3: [
    // --- Scene 3-1 〜 3-5: 朝の出発・通学クイズ〜大学1限（2枚スライド）〜授業後 ---
    {
      id: 'd3_01',
      type: 'dialogue',
      bg: 'bg_sato_entrance_morning',
      speaker: 'Sora',
      character: { id: 'sora', emotion: 'tired' },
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
            mediaKey: 'day3.revealCommuterCampus',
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
            mediaKey: 'day3.popupUniversitySchedule',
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
            mediaKey: 'day3.popupUniversityWorkload',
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

    // --- Scene 3-6 〜 3-10: 新宿駅（アメリカ比較＋動画）〜転んだ女性クイズ〜彼女と合流 ---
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
            mediaKey: 'day3.popupShinjukuMaze',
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
      bg: 'bg_shinjuku_meetup',
      speaker: 'Sora',
      character: { id: 'sora', emotion: 'panic' },
      text: 'Finally made it to the meetup spot! Five minutes early—barely safe, though it is packed out here.'
    },
    {
      id: 'd3_10',
      type: 'quiz',
      bg: 'bg_shinjuku_woman_trip',
      speaker: 'Sora',
      character: { id: 'sora', emotion: 'normal' },
      text: 'Huh? Look over there—that woman just tripped and fell. Should I rush over and help her up?',
      quiz: {
        question: 'In Japan, how do bystanders usually react when someone trips in public without serious injury?',
        options: ['Leave them alone', 'Crowd around', 'Loudly ask if okay'],
        correctIndex: 0,
        wrongFeedback: {
          1: 'Actually, swarming someone in Japan usually makes them feel even more embarrassed!',
          2: 'Shouting across a quiet crowd draws way too much unwanted attention!'
        },
        revealSlides: [
          {
            mediaKey: 'day3.revealPublicPrivacy',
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
      bg: 'bg_shinjuku_meetup',
      speaker: 'Sora',
      character: { id: 'sora', emotion: 'happy' },
      text: "Right, I shouldn't draw unnecessary attention to her. She looks okay, so I'll give her space."
    },
    {
      id: 'd3_12',
      type: 'dialogue',
      bg: 'bg_shinjuku_meetup',
      speaker: 'Sora',
      character: { id: 'sora', emotion: 'happy' },
      text: "Oh! There's my girlfriend! Over here!!"
    },
    {
      id: 'd3_13',
      type: 'dialogue',
      bg: 'bg_shinjuku_meetup',
      speaker: 'Girlfriend',
      character: { id: 'girlfriend', assetKey: 'girlfriend_happy.png' },
      secondaryCharacter: { id: 'sora', assetKey: 'brother_cool.png' },
      text: 'Sorry to keep you waiting!'
    },
    {
      id: 'd3_14',
      type: 'dialogue',
      bg: 'bg_shinjuku_meetup',
      speaker: 'Sora',
      character: { id: 'sora', emotion: 'happy' },
      secondaryCharacter: { id: 'girlfriend', assetKey: 'girlfriend_happy.png' },
      text: 'Not at all! I actually just got here myself!'
    },
    {
      id: 'd3_15',
      type: 'dialogue',
      bg: 'bg_shinjuku_meetup',
      speaker: 'Girlfriend',
      character: { id: 'girlfriend', assetKey: 'girlfriend_happy.png' },
      secondaryCharacter: { id: 'sora', assetKey: 'brother_cool.png' },
      text: "So, right off the bat—I'm feeling a little peckish. Mind if we stop by a [Konbini]?"
    },

    // --- Scene 3-11 〜 3-16: コンビニ〜1時間後・ゴミ箱クイズ ---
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
      secondaryCharacter: { id: 'girlfriend', assetKey: 'girlfriend_happy.png' },
      text: 'We made it to the [Konbini]! Hmm, what should I grab?',
      keywordPopup: {
        keyword: 'Konbini',
        slides: [
          {
            mediaKey: 'day3.popupKonbini',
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
      secondaryCharacter: { id: 'girlfriend', assetKey: 'girlfriend_happy.png' },
      text: "Konbini fried chicken is seriously unbeatable—I can't believe it's only $1.50! I could eat this every day. What did you get?"
    },
    {
      id: 'd3_19',
      type: 'dialogue',
      bg: 'bg_konbini_night',
      speaker: 'Girlfriend',
      character: { id: 'girlfriend', assetKey: 'girlfriend_happy.png' },
      secondaryCharacter: { id: 'sora', assetKey: 'brother_cool.png' },
      text: 'I got bubble tea!'
    },
    {
      id: 'd3_20',
      type: 'dialogue',
      bg: 'bg_konbini_night',
      speaker: 'Sora',
      character: { id: 'sora', emotion: 'happy' },
      secondaryCharacter: { id: 'girlfriend', assetKey: 'girlfriend_happy.png' },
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
      bg: 'bg_shinjuku_street_night',
      speaker: 'Sora',
      character: { id: 'sora', emotion: 'normal' },
      secondaryCharacter: { id: 'girlfriend', assetKey: 'girlfriend_happy.png' },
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
            mediaKey: 'day3.revealNoTrashCans',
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
      bg: 'bg_shinjuku_street_night',
      speaker: 'Sora',
      character: { id: 'sora', emotion: 'happy' },
      secondaryCharacter: { id: 'girlfriend', assetKey: 'girlfriend_happy.png' },
      text: "Here, give me your trash—I'll carry it home in my bag."
    },
    {
      id: 'd3_24',
      type: 'dialogue',
      bg: 'bg_shinjuku_street_night',
      speaker: 'Girlfriend',
      character: { id: 'girlfriend', assetKey: 'girlfriend_happy.png' },
      secondaryCharacter: { id: 'sora', assetKey: 'brother_cool.png' },
      text: 'Thank you! Oh, look at the time—our dinner reservation is coming right up!'
    },

    // --- Scene 3-17 〜 3-24: 夕飯後〜公園「月がきれいですね」〜駅改札の別れ〜Day 3 END ---
    {
      id: 'd3_25',
      type: 'telop',
      bg: 'bg_black',
      title: 'After Dinner'
    },
    {
      id: 'd3_26',
      type: 'dialogue',
      bg: 'bg_shinjuku_street_night',
      speaker: 'Sora',
      character: { id: 'sora', emotion: 'happy' },
      secondaryCharacter: { id: 'girlfriend', assetKey: 'girlfriend_happy.png' },
      text: "Dinner was so good! Hey, there's a park nearby with a really pretty night view—want to check it out?"
    },
    {
      id: 'd3_27',
      type: 'dialogue',
      bg: 'bg_shinjuku_street_night',
      speaker: 'Girlfriend',
      character: { id: 'girlfriend', assetKey: 'girlfriend_happy.png' },
      secondaryCharacter: { id: 'sora', assetKey: 'brother_cool.png' },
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
      bg: 'bg_tokyo_park_view_night',
      speaker: 'Girlfriend',
      character: { id: 'girlfriend', assetKey: 'girlfriend_happy.png' },
      secondaryCharacter: { id: 'sora', assetKey: 'brother_cool.png' },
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
            mediaKey: 'day3.revealMoonIsPretty',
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
      bg: 'bg_tokyo_park_view_night',
      speaker: 'Girlfriend',
      character: { id: 'girlfriend', assetKey: 'girlfriend_happy.png' },
      secondaryCharacter: { id: 'sora', assetKey: 'brother_cool.png' },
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
      bg: 'bg_station_gate_night',
      speaker: 'Girlfriend',
      character: { id: 'girlfriend', assetKey: 'girlfriend_happy.png' },
      secondaryCharacter: { id: 'sora', assetKey: 'brother_cool.png' },
      text: "Well, this is my train line, so I'll head off here today!"
    },
    {
      id: 'd3_33',
      type: 'quiz',
      bg: 'bg_station_gate_night',
      speaker: 'Sora',
      character: { id: 'sora', emotion: 'normal' },
      secondaryCharacter: { id: 'girlfriend', assetKey: 'girlfriend_happy.png' },
      text: 'Alright, see you soon!',
      quiz: {
        question: "Why don't Japanese couples usually hug or kiss goodbye at a crowded train station?",
        options: ['Avoid public PDA', 'Illegal on trains', 'Blocked by gates'],
        correctIndex: 0,
        wrongFeedback: {
          1: "It's not against the law—it's all about social manners and avoiding stares!",
          2: "Ticket gates aren't in the way—it's cultural modesty in public spaces!"
        },
        revealSlides: [
          {
            mediaKey: 'day3.revealNoPublicPda',
            title: 'Correct! Public Restraint & Reading the Room',
            bullets: [
              {
                heading: 'Low Public Affection',
                body: 'Public displays of affection like kissing or hugging at stations are generally discouraged, and many people feel shy saying I love you out loud in public.'
              },
              {
                heading: 'Reading the Air — Kuuki wo Yomu',
                body: "Japanese culture assumes partners can sense each other's feelings without exaggerated gestures or overt words."
              }
            ]
          }
        ]
      }
    },
    {
      id: 'd3_34',
      type: 'dialogue',
      bg: 'bg_station_gate_night',
      speaker: 'Sora',
      character: { id: 'sora', emotion: 'happy' },
      text: 'See you next time!'
    },
    {
      id: 'd3_35',
      type: 'dialogue',
      bg: 'bg_station_gate_night',
      speaker: 'Sora',
      isMonologue: true,
      character: { id: 'sora', emotion: 'happy' },
      text: "Today was so much fun—I'm already looking forward to our next date."
    },
    {
      id: 'd3_36',
      type: 'dialogue',
      bg: 'bg_station_gate_night',
      speaker: 'Sora',
      character: { id: 'sora', emotion: 'happy' },
      text: 'Now then, time for me to head home too.'
    },
    {
      id: 'd3_end',
      type: 'day_end',
      bg: 'bg_black',
      title: 'END'
    }
  ],

  // ==========================================================================
  // FINALE: まとめスライド（2項目確定版）＆ THANK YOU
  // ==========================================================================
  finale: [
    {
      id: 'f_01',
      type: 'summary',
      bg: 'finale.summaryTokyo',
      title: 'Life in Tokyo — A Place of Contrasts',
      dataLabels: [
        'A Little Weird at First: Especially in Tokyo, life can look pretty strange compared to the US—huge crowds, tons of rules, and unique daily habits everywhere you look.',
        'Amazing Tech, Food & Order: At the same time, behind all those rules is an awesome country powered by high-tech innovation, incredible food, and a super smooth, organized system.'
      ]
    },
    {
      id: 'f_02',
      type: 'thank_you',
      bg: 'bg_zoom_earth',
      title: 'THANK YOU FOR PLAYING!'
    }
  ]
};