// ============================================================================
// GAME_SCRIPT — Master Script Data for "3 Days in Tokyo"
// ============================================================================

const GAME_SCRIPT = {
  prologue: [
    {
      id: 'p_01',
      type: 'narration',
      bg: '/assets/prologue_globe_tokyo.jpg',
      title: 'WORLD, THE PLACE OF —',
      text: 'Out in the vast silence of space, billions of stories unfold every single second...'
    },
    {
      id: 'p_02',
      type: 'narration',
      bg: '/assets/prologue_globe_tokyo.jpg',
      text: 'On one small blue planet called Earth, seven billion lives spin in endless motion.'
    },
    {
      id: 'p_03',
      type: 'narration',
      bg: '/assets/prologue_globe_tokyo.jpg',
      text: "Zooming in across the Pacific Ocean, an island nation stretches along the eastern edge of Asia—Japan. Nearly the exact same land size as the entire state of Montana, yet home to 124 million people—more than 110 times Montana's entire population.",
      dataLabels: [
        "Population: 124 Million — Over 110x Montana's 1.1 Million",
        "Land Area: 145,900 sq mi — Almost the Exact Same Size as Montana's 147,000 sq mi"
      ]
    },
    {
      id: 'p_04',
      type: 'narration',
      bg: '/assets/prologue_globe_tokyo.jpg',
      text: "At its beating heart lies Tokyo—the world's largest metropolis. Greater Tokyo alone packs 37 million people into an area smaller than Flathead County, over 33 times the population of the entire state of Montana.",
      dataLabels: [
        'Greater Tokyo Population: 37 Million — Over 33x All of Montana',
        'Tokyo Metropolis Area: 847 sq mi — Over 170x Smaller Than Montana'
      ]
    },
    {
      id: 'p_05',
      type: 'narration',
      bg: '/assets/bg_residential_street_morning.jpg',
      text: 'Step away from the towering skyscrapers, and the roar of the city softens into narrow, peaceful residential streets.'
    },
    {
      id: 'p_06',
      type: 'narration',
      bg: '/assets/bg_residential_street_morning.jpg',
      text: 'Tucked neatly along one of these quiet blocks stands an ordinary apartment building—just like thousands of others across the city.'
    },
    {
      id: 'p_07',
      type: 'narration',
      bg: '/assets/bg_sato_living_morning.jpg',
      text: 'Pass through the front door, and a warm, lived-in home comes into focus.'
    },
    {
      id: 'p_08',
      type: 'narration',
      bg: '/assets/bg_sato_living_morning.jpg',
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
      bg: '/assets/bg_sato_floorplan.jpg',
      text: "Inside this compact Japanese floor plan, three very different daily journeys are about to begin. Let's step into their shoes—one day at a time."
    }
  ],
  day1: [
    {
      id: 'd1_01',
      type: 'dialogue',
      bg: '/assets/bg_home_room.png',
      speaker: 'Yui',
      character: { id: 'yui', assetKey: '/assets/sister_happy.png' },
      secondaryCharacter: { id: 'kaori', assetKey: '/assets/char_mother_happy.jpg' },
      text: "Good morning! I'm all packed and ready for school!"
    },
    {
      id: 'd1_02',
      type: 'dialogue',
      bg: '/assets/bg_home_room.png',
      speaker: 'Mother',
      character: { id: 'kaori', assetKey: '/assets/char_mother_happy.jpg' },
      secondaryCharacter: { id: 'yui', assetKey: '/assets/sister_happy.png' },
      text: "Have a great day, Yui! Don't forget your yellow safety hat!"
    },
    {
      id: 'd1_03',
      type: 'dialogue',
      bg: '/assets/bg_home_room.png',
      speaker: 'Yui',
      character: { id: 'yui', assetKey: '/assets/sister_happy.png' },
      text: "I'm heading out!"
    },
    {
      id: 'd1_04',
      type: 'quiz',
      bg: '/assets/bg_school_classroom.png',
      speaker: 'Yui',
      character: { id: 'yui', assetKey: '/assets/sister_sleepy.png' },
      text: 'Look, my neighborhood group is already waiting at the corner!',
      quiz: {
        question: 'How do elementary school students in Tokyo usually get to school?',
        options: [
          { text: 'Walk in a group', correct: true, explanation: 'Elementary students walk to school together in organized neighborhood groups led by older students.' },
          { text: 'Yellow school bus', correct: false, explanation: 'Japanese public elementary schools almost never use yellow school buses.' },
          { text: 'Driven by parents', correct: false, explanation: 'Most parents do not drive their kids to school in Tokyo—kids walk together.' }
        ]
      }
    },
    {
      id: 'd1_05',
      type: 'telop',
      bg: '/assets/bg_black.png',
      title: 'Arriving at School'
    },
    {
      id: 'd1_06',
      type: 'quiz',
      bg: '/assets/bg_school_classroom.png',
      speaker: 'Yui',
      character: { id: 'yui', assetKey: '/assets/sister_happy.png' },
      text: 'Made it to school! Okay, first thing inside the entrance...',
      quiz: {
        question: 'What is the very first thing students do at the school entrance?',
        options: [
          { text: 'Change shoes', correct: true, explanation: 'Every student removes outdoor sneakers at the entrance locker and puts on white indoor slippers called Uwabaki.' },
          { text: 'Keep sneakers on', correct: false, explanation: 'Wearing outdoor sneakers inside a Japanese school building is a big no-no.' },
          { text: 'Walk in socks', correct: false, explanation: 'Every student keeps a special pair of indoor shoes in their locker.' }
        ]
      }
    },
    {
      id: 'd1_07',
      type: 'dialogue',
      bg: '/assets/bg_school_classroom.png',
      speaker: 'Teacher',
      character: { id: 'teacher', assetKey: '/assets/char_teacher_normal.jpg' },
      secondaryCharacter: { id: 'yui', assetKey: '/assets/sister_happy.png' },
      text: 'Everyone, take out your Kanji drill notebooks for morning practice!'
    },
    {
      id: 'd1_08',
      type: 'quiz',
      bg: '/assets/bg_school_classroom.png',
      speaker: 'Yui',
      character: { id: 'yui', assetKey: '/assets/sister_happy.png' },
      secondaryCharacter: { id: 'teacher', assetKey: '/assets/char_teacher_normal.jpg' },
      text: "Time for [Kanji] practice! Let's see how many characters I remember today.",
      quiz: {
        question: 'How many Kanji characters do Japanese students learn by the end of elementary school?',
        options: [
          { text: '1,026 characters', correct: true, explanation: 'Students master 1,026 Kanji characters across the 6 grades of elementary school.' },
          { text: '100 characters', correct: false, explanation: 'First graders alone learn 80 characters!' },
          { text: '5,000 characters', correct: false, explanation: 'Not quite 5,000 in elementary school, though adults know a few thousand.' }
        ]
      }
    },
    {
      id: 'd1_09',
      type: 'telop',
      bg: '/assets/bg_black.png',
      title: 'After School'
    },
    {
      id: 'd1_10',
      type: 'quiz',
      bg: '/assets/bg_school_classroom.png',
      speaker: 'Yui',
      character: { id: 'yui', assetKey: '/assets/sister_happy.png' },
      text: "Regular school is over, so now I'm heading straight to [Juku]!",
      quiz: {
        question: 'What is Juku, where many Tokyo kids go after regular school ends?',
        options: [
          { text: 'Private cram school', correct: true, explanation: 'Many Tokyo elementary students attend private evening cram schools called Juku.' },
          { text: 'Soccer practice', correct: false, explanation: 'Not sports—Juku is academic cram school.' },
          { text: 'Video game arcade', correct: false, explanation: 'Juku is an intense after-school study academy.' }
        ]
      }
    },
    {
      id: 'd1_11',
      type: 'quiz',
      bg: '/assets/bg_shinjuku.png',
      speaker: 'Yui',
      character: { id: 'yui', assetKey: '/assets/sister_sleepy.png' },
      text: 'Juku finally ended at 9:00 PM... Time to catch the train home!',
      quiz: {
        question: 'How do elementary school kids in Tokyo usually get home from evening cram school?',
        options: [
          { text: 'Ride train alone', correct: true, explanation: 'Thanks to Tokyo\'s safety, kids as young as 7 or 8 routinely ride trains alone.' },
          { text: 'Wait for parents', correct: false, explanation: 'Parents rarely pick them up by car.' },
          { text: 'Take a taxi', correct: false, explanation: 'Taxis are way too expensive for daily commutes.' }
        ]
      }
    },
    {
      id: 'd1_12',
      type: 'telop',
      bg: '/assets/bg_black.png',
      title: 'Back Home'
    },
    {
      id: 'd1_13',
      type: 'dialogue',
      bg: '/assets/bg_home_room.png',
      speaker: 'Yui',
      character: { id: 'yui', assetKey: '/assets/sister_sleepy.png' },
      text: "Finally made it home... It's already 10:00 PM! What a long day."
    },
    {
      id: 'd1_14',
      type: 'dialogue',
      bg: '/assets/bg_home_room.png',
      speaker: 'SFX',
      text: '*Clack...*'
    },
    {
      id: 'd1_15',
      type: 'dialogue',
      bg: '/assets/bg_home_room.png',
      speaker: 'Yui',
      character: { id: 'yui', assetKey: '/assets/sister_happy.png' },
      secondaryCharacter: { id: 'kaori', assetKey: '/assets/char_mother_happy.jpg' },
      text: "I'm home!!"
    },
    {
      id: 'd1_16',
      type: 'dialogue',
      bg: '/assets/bg_home_room.png',
      speaker: 'Mother',
      character: { id: 'kaori', assetKey: '/assets/char_mother_happy.jpg' },
      secondaryCharacter: { id: 'yui', assetKey: '/assets/sister_happy.png' },
      text: 'Welcome home!'
    },
    {
      id: 'd1_end',
      type: 'day_end',
      bg: '/assets/bg_black.png',
      title: 'DAY 1 END'
    }
  ],
  day2: [
    {
      id: 'd2_01',
      type: 'dialogue',
      bg: '/assets/bg_home_room.png',
      speaker: 'Kenji',
      character: { id: 'kenji', assetKey: '/assets/dad_suit.png' },
      secondaryCharacter: { id: 'kaori', assetKey: '/assets/char_mother_happy.jpg' },
      text: 'Alright, time to head to the office. Have a good day!'
    },
    {
      id: 'd2_02',
      type: 'dialogue',
      bg: '/assets/bg_home_room.png',
      speaker: 'Mother',
      character: { id: 'kaori', assetKey: '/assets/char_mother_happy.jpg' },
      secondaryCharacter: { id: 'kenji', assetKey: '/assets/dad_suit.png' },
      text: "Have a safe trip! Don't forget your commuter pass!"
    },
    {
      id: 'd2_03',
      type: 'telop',
      bg: '/assets/bg_black.png',
      title: 'Morning Rush Hour'
    },
    {
      id: 'd2_04',
      type: 'quiz',
      bg: '/assets/bg_shinjuku.png',
      speaker: 'Kenji',
      character: { id: 'kenji', assetKey: '/assets/dad_panic.png' },
      text: "Oof, packed like sardines again... Welcome to Tokyo's morning rush hour.",
      quiz: {
        question: "What is a famous feature of Tokyo's rush-hour trains?",
        options: [
          { text: 'Station pushers', correct: true, explanation: 'White-gloved station staff called Oshiya often push passengers inside so doors can close.' },
          { text: 'Free breakfast', correct: false, explanation: 'Eating on commuter trains is generally avoided.' },
          { text: 'Assigned seats', correct: false, explanation: 'Commuter trains are standing-room only during rush hour.' }
        ]
      }
    },
    {
      id: 'd2_05',
      type: 'telop',
      bg: '/assets/bg_black.png',
      title: 'Arriving at the Office'
    },
    {
      id: 'd2_06',
      type: 'quiz',
      bg: '/assets/bg_office.png',
      speaker: 'Kenji',
      character: { id: 'kenji', assetKey: '/assets/dad_panic.png' },
      text: "Phew, I barely made it in time! My meeting starts right now—let's head into the conference room!",
      quiz: {
        question: 'How many times do you knock on a meeting room door in Japanese business etiquette?',
        options: [
          { text: 'Three times', correct: true, explanation: 'Knocking three times is the formal standard before entering a meeting room or boss\'s office.' },
          { text: 'Twice', correct: false, explanation: 'Knocking twice is reserved for checking if a restroom stall is occupied.' },
          { text: 'Once', correct: false, explanation: 'One knock is too abrupt.' }
        ]
      }
    },
    {
      id: 'd2_07',
      type: 'telop',
      bg: '/assets/bg_black.png',
      title: 'After the Meeting'
    },
    {
      id: 'd2_08',
      type: 'dialogue',
      bg: '/assets/bg_office.png',
      speaker: 'Kenji',
      character: { id: 'kenji', assetKey: '/assets/dad_suit.png' },
      text: 'That presentation actually went pretty well!'
    },
    {
      id: 'd2_09',
      type: 'quiz',
      bg: '/assets/bg_office.png',
      speaker: 'Boss',
      character: { id: 'boss', assetKey: '/assets/char_boss_normal.jpg' },
      secondaryCharacter: { id: 'kenji', assetKey: '/assets/dad_suit.png' },
      text: 'Your presentation was excellent today, Sato-kun!',
      quiz: {
        question: 'How does a Japanese worker typically respond when praised by their boss?',
        options: [
          { text: 'Humble thanks', correct: true, explanation: 'When praised, workers typically bow slightly and give credit to team support or express gratitude.' },
          { text: 'High-five', correct: false, explanation: 'A high-five would shock a traditional Japanese manager.' },
          { text: 'Brag about skill', correct: false, explanation: 'Bragging openly goes against workplace humility.' }
        ]
      }
    },
    {
      id: 'd2_10',
      type: 'telop',
      bg: '/assets/bg_black.png',
      title: '5:30 PM — Official Closing Time'
    },
    {
      id: 'd2_11',
      type: 'dialogue',
      bg: '/assets/bg_office.png',
      speaker: 'Kenji',
      character: { id: 'kenji', assetKey: '/assets/dad_sleepy.png' },
      text: "It's already closing time, yet I'm nowhere near done... Nobody else around me is leaving either. Looks like I'm working [Zangyo] again tonight.",
      keywordPopup: {
        keyword: 'Zangyo',
        slides: [
          {
            mediaKey: '/assets/bg_office.png',
            title: 'Overtime Work — Zangyo',
            bullets: [
              { heading: 'Lingering Work Culture', body: 'Working late past official closing time called Zangyo remains a deeply rooted habit in Japan.' },
              { heading: 'Black Companies', body: 'Exploitative workplaces that force unpaid overtime are known as Black Kigyo.' }
            ]
          }
        ]
      }
    },
    {
      id: 'd2_12',
      type: 'telop',
      bg: '/assets/bg_black.png',
      title: '3 Hours Later'
    },
    {
      id: 'd2_13',
      type: 'dialogue',
      bg: '/assets/bg_office.png',
      speaker: 'Kenji',
      character: { id: 'kenji', assetKey: '/assets/dad_suit.png' },
      text: 'Finally finished! I can head home at last!'
    },
    {
      id: 'd2_14',
      type: 'dialogue',
      bg: '/assets/bg_office.png',
      speaker: 'Boss',
      character: { id: 'boss', assetKey: '/assets/char_boss_normal.jpg' },
      secondaryCharacter: { id: 'kenji', assetKey: '/assets/dad_suit.png' },
      text: 'Heading out already? A few of us from the team are going out for drinks right now—care to join us?'
    },
    {
      id: 'd2_15',
      type: 'dialogue',
      bg: '/assets/bg_office.png',
      speaker: 'Kenji',
      character: { id: 'kenji', assetKey: '/assets/dad_panic.png' },
      text: "I'm exhausted today so I should probably just go home... Then again, talk of my promotion has been going around lately, so grabbing a quick drink won't hurt."
    },
    {
      id: 'd2_16',
      type: 'dialogue',
      bg: '/assets/bg_office.png',
      speaker: 'Kenji',
      character: { id: 'kenji', assetKey: '/assets/dad_suit.png' },
      secondaryCharacter: { id: 'boss', assetKey: '/assets/char_boss_normal.jpg' },
      text: 'I would love to join you!'
    },
    {
      id: 'd2_17',
      type: 'dialogue',
      bg: '/assets/bg_office.png',
      speaker: 'Boss',
      character: { id: 'boss', assetKey: '/assets/char_boss_normal.jpg' },
      text: "Great! Let's go!"
    },
    {
      id: 'd2_18',
      type: 'telop',
      bg: '/assets/bg_black.png',
      title: 'Heading to the Izakaya'
    },
    {
      id: 'd2_19',
      type: 'dialogue',
      bg: '/assets/bg_izakaya.png',
      speaker: 'Kenji',
      character: { id: 'kenji', assetKey: '/assets/dad_suit.png' },
      secondaryCharacter: { id: 'boss', assetKey: '/assets/char_boss_drunk.jpg' },
      text: 'We made it to the [Izakaya]!',
      keywordPopup: {
        keyword: 'Izakaya',
        slides: [
          {
            mediaKey: '/assets/bg_izakaya.png',
            title: 'Japanese Pub Culture — Izakaya',
            bullets: [
              { heading: 'Casual Bar & Restaurant', body: 'Combines the relaxed atmosphere of a bar with shared dishes.' },
              { heading: 'Nomihodai', body: 'All-you-can-drink courses are very popular for company parties.' }
            ]
          }
        ]
      }
    },
    {
      id: 'd2_20',
      type: 'dialogue',
      bg: '/assets/bg_izakaya.png',
      speaker: 'Kenji',
      character: { id: 'kenji', assetKey: '/assets/dad_suit.png' },
      text: "Phew, the food was great and I've got a nice buzz going. Alright, time to head home."
    },
    {
      id: 'd2_21',
      type: 'dialogue',
      bg: '/assets/bg_izakaya.png',
      speaker: 'Boss',
      character: { id: 'boss', assetKey: '/assets/char_boss_drunk.jpg' },
      secondaryCharacter: { id: 'kenji', assetKey: '/assets/dad_hangover.png' },
      text: "Kenji! Let's head to [Nikenme]!",
      keywordPopup: {
        keyword: 'Nikenme',
        slides: [
          {
            mediaKey: '/assets/bg_izakaya.png',
            title: 'Bar Hopping Culture — Nikenme',
            bullets: [
              { heading: 'Second Bar', body: 'Because Izakaya courses have strict time limits, moving to a second place is common.' }
            ]
          }
        ]
      }
    },
    {
      id: 'd2_22',
      type: 'dialogue',
      bg: '/assets/bg_izakaya.png',
      speaker: 'Kenji',
      character: { id: 'kenji', assetKey: '/assets/dad_panic.png' },
      text: 'A second bar?! ... ... ... Yes, sir!'
    },
    {
      id: 'd2_23',
      type: 'telop',
      bg: '/assets/bg_black.png',
      title: 'After the Second Bar'
    },
    {
      id: 'd2_24',
      type: 'dialogue',
      bg: '/assets/bg_shinjuku.png',
      speaker: 'Kenji',
      character: { id: 'kenji', assetKey: '/assets/dad_hangover.png' },
      text: 'Oh no... I missed the [Shuden]!!',
      keywordPopup: {
        keyword: 'Shuden',
        slides: [
          {
            mediaKey: '/assets/bg_shinjuku.png',
            title: 'The Last Train — Shuden',
            bullets: [
              { heading: 'No 24-Hour Trains', body: 'Most Japanese trains stop running around 1:00 AM until 5:00 AM.' },
              { heading: 'Stranded Until Morning', body: 'Missing the final train means staying out until dawn in internet cafes or capsule hotels.' }
            ]
          }
        ]
      }
    },
    {
      id: 'd2_25',
      type: 'dialogue',
      bg: '/assets/bg_park_night.png',
      speaker: 'Kenji',
      character: { id: 'kenji', assetKey: '/assets/dad_sleepy.png' },
      text: "No choice... I don't have enough cash on me anyway, so I guess I'm spending the night at the park."
    },
    {
      id: 'd2_end',
      type: 'day_end',
      bg: '/assets/bg_black.png',
      title: 'DAY 2 END'
    }
  ],
  day3: [
    {
      id: 'd3_01',
      type: 'dialogue',
      bg: '/assets/bg_home_room.png',
      speaker: 'Sora',
      character: { id: 'sora', assetKey: '/assets/brother_sleepy.png' },
      text: 'Ugh... I have an 8:50 AM lecture today. Time to catch the train to [campus].'
    },
    {
      id: 'd3_02',
      type: 'quiz',
      bg: '/assets/bg_home_room.png',
      speaker: 'Sora',
      character: { id: 'sora', assetKey: '/assets/brother_cool.png' },
      text: "I'm heading out!",
      quiz: {
        question: 'Where do most university students in Tokyo live while attending college?',
        options: [
          { text: 'Commute by train', correct: true, explanation: 'Most universities in urban Tokyo do not have on-campus dormitories, so students commute by train.' },
          { text: 'On-campus dorms', correct: false, explanation: 'Unlike US campuses, urban Tokyo universities have almost no dorms.' },
          { text: 'Fraternity houses', correct: false, explanation: 'Fraternity houses are not a thing in Japan.' }
        ]
      }
    },
    {
      id: 'd3_03',
      type: 'telop',
      bg: '/assets/bg_black.png',
      title: 'At the University'
    },
    {
      id: 'd3_04',
      type: 'dialogue',
      bg: '/assets/bg_school_classroom.png',
      speaker: 'Sora',
      character: { id: 'sora', assetKey: '/assets/brother_cool.png' },
      text: 'Lucky me—I only have [1st Period] today!',
      keywordPopup: {
        keyword: '1st Period',
        slides: [
          {
            mediaKey: '/assets/bg_school_classroom.png',
            title: 'University Class Schedule — 1st Period',
            bullets: [
              { heading: 'Flexible Schedule', body: 'Students freely choose lectures across 90 to 100 minute periods.' }
            ]
          }
        ]
      }
    },
    {
      id: 'd3_05',
      type: 'telop',
      bg: '/assets/bg_black.png',
      title: 'After Class'
    },
    {
      id: 'd3_06',
      type: 'dialogue',
      bg: '/assets/bg_school_classroom.png',
      speaker: 'Sora',
      character: { id: 'sora', assetKey: '/assets/brother_cool.png' },
      text: "Class is finally over! Now I'm heading to Shinjuku for a date with my girlfriend—I can't wait!"
    },
    {
      id: 'd3_07',
      type: 'telop',
      bg: '/assets/bg_black.png',
      title: 'Shinjuku'
    },
    {
      id: 'd3_08',
      type: 'dialogue',
      bg: '/assets/bg_shinjuku.png',
      speaker: 'Sora',
      character: { id: 'sora', assetKey: '/assets/brother_panic.png' },
      text: 'Man, [Shinjuku] is way too huge and complicated—I totally got lost!',
      keywordPopup: {
        keyword: 'Shinjuku',
        slides: [
          {
            mediaKey: '/assets/bg_shinjuku.png',
            title: 'The Ultimate Labyrinth — Shinjuku Station',
            bullets: [
              { heading: 'Massive Rail Hub', body: 'Handles roughly 3.5 million passengers a day across 10+ train lines.' },
              { heading: 'Over 200 Exits', body: 'With more than 200 exits, even lifelong Tokyo locals get lost.' }
            ]
          },
          {
            mediaKey: '/assets/shinjuku_crowd_video.mp4',
            mediaType: 'video',
            title: 'Inside Shinjuku Station',
            bullets: [
              { heading: 'Nonstop Commuter Flow', body: 'Millions of riders weave past each other smoothly.' }
            ]
          }
        ]
      }
    },
    {
      id: 'd3_09',
      type: 'dialogue',
      bg: '/assets/bg_shinjuku.png',
      speaker: 'Sora',
      character: { id: 'sora', assetKey: '/assets/brother_cool.png' },
      text: 'Finally made it to the meetup spot! Five minutes early—barely safe, though it is packed out here.'
    },
    {
      id: 'd3_10',
      type: 'quiz',
      bg: '/assets/bg_shinjuku.png',
      speaker: 'Sora',
      character: { id: 'sora', assetKey: '/assets/brother_shy.png' },
      text: 'Huh? Look over there—that woman just tripped and fell. Should I rush over and help her up?',
      quiz: {
        question: 'In Japan, how do bystanders usually react when someone trips in public without serious injury?',
        options: [
          { text: 'Leave them alone', correct: true, explanation: 'Passersby give them space to avoid public embarrassment (Enryo).' },
          { text: 'Crowd around', correct: false, explanation: 'Swarming someone makes them feel even more embarrassed.' },
          { text: 'Loudly ask if okay', correct: false, explanation: 'Shouting across a crowd draws unwanted attention.' }
        ]
      }
    },
    {
      id: 'd3_11',
      type: 'dialogue',
      bg: '/assets/bg_shinjuku.png',
      speaker: 'Sora',
      character: { id: 'sora', assetKey: '/assets/brother_cool.png' },
      text: "Right, I shouldn't draw unnecessary attention to her. She looks okay, so I'll give her space."
    },
    {
      id: 'd3_12',
      type: 'dialogue',
      bg: '/assets/bg_shinjuku.png',
      speaker: 'Sora',
      character: { id: 'sora', assetKey: '/assets/brother_cool.png' },
      secondaryCharacter: { id: 'girlfriend', assetKey: '/assets/char_girlfriend_happy.jpg' },
      text: "Oh! There's my girlfriend! Over here!!"
    },
    {
      id: 'd3_13',
      type: 'dialogue',
      bg: '/assets/bg_shinjuku.png',
      speaker: 'Girlfriend',
      character: { id: 'girlfriend', assetKey: '/assets/char_girlfriend_happy.jpg' },
      secondaryCharacter: { id: 'sora', assetKey: '/assets/brother_cool.png' },
      text: 'Sorry to keep you waiting!'
    },
    {
      id: 'd3_14',
      type: 'dialogue',
      bg: '/assets/bg_shinjuku.png',
      speaker: 'Sora',
      character: { id: 'sora', assetKey: '/assets/brother_cool.png' },
      secondaryCharacter: { id: 'girlfriend', assetKey: '/assets/char_girlfriend_happy.jpg' },
      text: 'Not at all! I actually just got here myself!'
    },
    {
      id: 'd3_15',
      type: 'dialogue',
      bg: '/assets/bg_shinjuku.png',
      speaker: 'Girlfriend',
      character: { id: 'girlfriend', assetKey: '/assets/char_girlfriend_happy.jpg' },
      secondaryCharacter: { id: 'sora', assetKey: '/assets/brother_cool.png' },
      text: "So, right off the bat—I'm feeling a little peckish. Mind if we stop by a [Konbini]?"
    },
    {
      id: 'd3_16',
      type: 'telop',
      bg: '/assets/bg_black.png',
      title: 'At the Konbini'
    },
    {
      id: 'd3_17',
      type: 'dialogue',
      bg: '/assets/bg_park_night.png',
      speaker: 'Sora',
      character: { id: 'sora', assetKey: '/assets/brother_cool.png' },
      secondaryCharacter: { id: 'girlfriend', assetKey: '/assets/char_girlfriend_happy.jpg' },
      text: 'We made it to the [Konbini]! Hmm, what should I grab?',
      keywordPopup: {
        keyword: 'Konbini',
        slides: [
          {
            mediaKey: '/assets/bg_park_night.png',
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
      bg: '/assets/bg_park_night.png',
      speaker: 'Sora',
      character: { id: 'sora', assetKey: '/assets/brother_cool.png' },
      secondaryCharacter: { id: 'girlfriend', assetKey: '/assets/char_girlfriend_happy.jpg' },
      text: "Konbini fried chicken is seriously unbeatable—I can't believe it's only $1.50! I could eat this every day. What did you get?"
    },
    {
      id: 'd3_19',
      type: 'dialogue',
      bg: '/assets/bg_park_night.png',
      speaker: 'Girlfriend',
      character: { id: 'girlfriend', assetKey: '/assets/char_girlfriend_happy.jpg' },
      secondaryCharacter: { id: 'sora', assetKey: '/assets/brother_cool.png' },
      text: 'I got bubble tea!'
    },
    {
      id: 'd3_20',
      type: 'dialogue',
      bg: '/assets/bg_park_night.png',
      speaker: 'Sora',
      character: { id: 'sora', assetKey: '/assets/brother_cool.png' },
      secondaryCharacter: { id: 'girlfriend', assetKey: '/assets/char_girlfriend_happy.jpg' },
      text: 'Nice! Want to take a walk while we finish these?'
    },
    {
      id: 'd3_21',
      type: 'telop',
      bg: '/assets/bg_black.png',
      title: '1 Hour Later'
    },
    {
      id: 'd3_22',
      type: 'quiz',
      bg: '/assets/bg_shinjuku.png',
      speaker: 'Sora',
      character: { id: 'sora', assetKey: '/assets/brother_cool.png' },
      secondaryCharacter: { id: 'girlfriend', assetKey: '/assets/char_girlfriend_happy.jpg' },
      text: 'This is fun! Oh, by the way—these empty wrappers are getting annoying to carry around.',
      quiz: {
        question: 'Why is it so hard to find public trash cans on Japanese streets, even though the cities are spotless?',
        options: [
          { text: 'Carry trash home', correct: true, explanation: 'Trash cans were widely removed from stations and public spaces to prevent suspicious or dangerous items from being hidden inside.' },
          { text: 'Robots collect it', correct: false, explanation: 'No robots yet—people actually carry their own trash all the way home!' },
          { text: 'Littering is legal', correct: false, explanation: 'No way! The streets stay spotless because everyone takes their trash home!' }
        ],
        revealSlides: [
          {
            mediaKey: '/assets/bg_shinjuku.png',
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
      bg: '/assets/bg_shinjuku.png',
      speaker: 'Sora',
      character: { id: 'sora', assetKey: '/assets/brother_cool.png' },
      secondaryCharacter: { id: 'girlfriend', assetKey: '/assets/char_girlfriend_happy.jpg' },
      text: "Here, give me your trash—I'll carry it home in my bag."
    },
    {
      id: 'd3_24',
      type: 'dialogue',
      bg: '/assets/bg_shinjuku.png',
      speaker: 'Girlfriend',
      character: { id: 'girlfriend', assetKey: '/assets/char_girlfriend_happy.jpg' },
      secondaryCharacter: { id: 'sora', assetKey: '/assets/brother_cool.png' },
      text: 'Thank you! Oh, look at the time—our dinner reservation is coming right up!'
    },
    {
      id: 'd3_25',
      type: 'telop',
      bg: '/assets/bg_black.png',
      title: 'After Dinner'
    },
    {
      id: 'd3_26',
      type: 'dialogue',
      bg: '/assets/bg_shinjuku.png',
      speaker: 'Sora',
      character: { id: 'sora', assetKey: '/assets/brother_cool.png' },
      secondaryCharacter: { id: 'girlfriend', assetKey: '/assets/char_girlfriend_happy.jpg' },
      text: "Dinner was so good! Hey, there's a park nearby with a really pretty night view—want to check it out?"
    },
    {
      id: 'd3_27',
      type: 'dialogue',
      bg: '/assets/bg_shinjuku.png',
      speaker: 'Girlfriend',
      character: { id: 'girlfriend', assetKey: '/assets/char_girlfriend_happy.jpg' },
      secondaryCharacter: { id: 'sora', assetKey: '/assets/brother_cool.png' },
      text: "Sounds great! Let's go!"
    },
    {
      id: 'd3_28',
      type: 'telop',
      bg: '/assets/bg_black.png',
      title: 'At the Park'
    },
    {
      id: 'd3_29',
      type: 'quiz',
      bg: '/assets/bg_park_night.png',
      speaker: 'Girlfriend',
      character: { id: 'girlfriend', assetKey: '/assets/char_girlfriend_blush.jpg' },
      secondaryCharacter: { id: 'sora', assetKey: '/assets/brother_cool.png' },
      text: 'Wow, it really is gorgeous here! There is so much nature too—I never knew a spot like this existed!',
      quiz: {
        question: 'The mood is romantic and Sora wants to tell his girlfriend she looks beautiful—what does he say in classic Japanese style?',
        options: [
          { text: 'The moon is pretty', correct: true, explanation: 'Saying "The moon is beautiful" (Tsuki ga kirei desu ne) is a famous poetic indirect way to express affection in Japanese.' },
          { text: 'You are gorgeous', correct: false, explanation: "Too direct for a shy Japanese guy—there's a much more poetic phrase!" },
          { text: 'Say nothing at all', correct: false, explanation: "Don't chicken out completely! There's a famous indirect way to say it!" }
        ],
        revealSlides: [
          {
            mediaKey: '/assets/bg_park_night.png',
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
      bg: '/assets/bg_park_night.png',
      speaker: 'Girlfriend',
      character: { id: 'girlfriend', assetKey: '/assets/char_girlfriend_blush.jpg' },
      secondaryCharacter: { id: 'sora', assetKey: '/assets/brother_cool.png' },
      text: 'Saying the moon is pretty... You sure know how to be romantic!'
    },
    {
      id: 'd3_31',
      type: 'telop',
      bg: '/assets/bg_black.png',
      title: '1 Hour Later'
    },
    {
      id: 'd3_32',
      type: 'dialogue',
      bg: '/assets/bg_shinjuku.png',
      speaker: 'Girlfriend',
      character: { id: 'girlfriend', assetKey: '/assets/char_girlfriend_happy.jpg' },
      secondaryCharacter: { id: 'sora', assetKey: '/assets/brother_cool.png' },
      text: "Well, this is my train line, so I'll head off here today!"
    },
    {
      id: 'd3_33',
      type: 'quiz',
      bg: '/assets/bg_shinjuku.png',
      speaker: 'Sora',
      character: { id: 'sora', emotion: 'normal' },
      secondaryCharacter: { id: 'girlfriend', assetKey: '/assets/char_girlfriend_happy.jpg' },
      text: 'Alright, see you soon!',
      quiz: {
        question: "Why don't Japanese couples usually hug or kiss goodbye at a crowded train station?",
        options: [
          { text: 'Avoid public PDA', correct: true, explanation: 'Public displays of affection like kissing or hugging at stations are generally discouraged.' },
          { text: 'Illegal on trains', correct: false, explanation: "It's not against the law—it's all about social manners and avoiding stares!" },
          { text: 'Blocked by gates', correct: false, explanation: "Ticket gates aren't in the way—it's cultural modesty in public spaces!" }
        ],
        revealSlides: [
          {
            mediaKey: '/assets/bg_shinjuku.png',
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
      bg: '/assets/bg_shinjuku.png',
      speaker: 'Sora',
      character: { id: 'sora', assetKey: '/assets/brother_cool.png' },
      text: 'See you next time!'
    },
    {
      id: 'd3_35',
      type: 'dialogue',
      bg: '/assets/bg_shinjuku.png',
      speaker: 'Sora',
      isMonologue: true,
      character: { id: 'sora', assetKey: '/assets/brother_cool.png' },
      text: "Today was so much fun—I'm already looking forward to our next date."
    },
    {
      id: 'd3_36',
      type: 'dialogue',
      bg: '/assets/bg_shinjuku.png',
      speaker: 'Sora',
      character: { id: 'sora', assetKey: '/assets/brother_cool.png' },
      text: 'Now then, time for me to head home too.'
    },
    {
      id: 'd3_end',
      type: 'day_end',
      bg: '/assets/bg_black.png',
      title: 'END'
    }
  ],

  finale: [
    {
      id: 'f_01',
      type: 'summary',
      bg: '/assets/prologue_globe_tokyo.jpg',
      title: 'Life in Tokyo — A Place of Contrasts',
      dataLabels: [
        'A Little Weird at First: Especially in Tokyo, life can look pretty strange compared to the US—huge crowds, tons of rules, and unique daily habits everywhere you look.',
        'Amazing Tech, Food & Order: At the same time, behind all those rules is an awesome country powered by high-tech innovation, incredible food, and a super smooth, organized system.'
      ]
    },
    {
      id: 'f_02',
      type: 'thank_you',
      bg: '/assets/prologue_globe_tokyo.jpg',
      title: 'THANK YOU FOR PLAYING!'
    }
  ]
};
