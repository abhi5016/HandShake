import type { UniverseConfig } from '../types/universe';

/**
 * ============================================================================
 * CENTRALIZED PERSONALIZATION CONFIGURATION — OUR LITTLE UNIVERSE
 * ============================================================================
 *
 * Every personalized detail in the application reads from this single file.
 *
 * HOW TO PERSONALIZE BEFORE PUBLISHING TO REPLIT & HANDSHAKE:
 * 1. Replace `recipientNickname` with her real nickname and set
 *    `recipientNicknameIsPlaceholder: false`.
 * 2. Optionally set `relationshipStartDate` to `"YYYY-MM-DD"` (e.g., `"2024-05-14"`)
 *    ONLY if she is happy having that date visible on a public link; otherwise keep `null`.
 * 3. Replace each `[Template]` entry in `memories`, `letters`, `appreciationNotes`,
 *    `quizQuestions`, `insideJokes`, `bucketListItems`, `dailyMessages`, and
 *    `finalSurprise` with your authentic shared memories and set `isPlaceholder: false`.
 * 4. Optional photos: drop public-safe photos in `public/images/memories/` and set
 *    `photo: { src: "/images/memories/your-photo.jpg", alt: "...", caption: "..." }`
 *    on any memory star. Original SVG illustrations appear automatically if omitted.
 *
 * PRIVACY CHECKLIST:
 * - Remember the published Replit link and Handshake Showcase entry are PUBLIC.
 * - Never put home addresses, phone numbers, emails, passwords, or private info here.
 */
export const universeConfig: UniverseConfig = {
  appName: 'Our Little Universe',
  appTitle: 'Our Little Universe — A Personalized Interactive Digital Gift',
  tagline: 'Every little moment, a star in our story.',
  senderName: 'Abhishek',

  // EDIT_ME: Replace with her real nickname & flip recipientNicknameIsPlaceholder to false
  recipientNickname: 'My Starlight',
  recipientNicknameIsPlaceholder: true,

  openingHeadline: 'A little universe, made just for you.',
  openingWelcomeMessage:
    'I tucked our favorite moments, quiet inside jokes, and notes for every kind of day inside a sky of your own. Take your time exploring—every star glows whenever you tap it.',

  /**
   * EDIT_ME: Set to "YYYY-MM-DD" ONLY if approved for public sharing (e.g. "2024-06-15").
   * When set to `null`, the live relationship counter gracefully hides itself so no
   * unapproved or fabricated relationship date is ever displayed.
   */
  relationshipStartDate: null,
  timeZone: 'Asia/Kolkata',

  /**
   * EDIT_ME: Adjust hex colors to match her favorite palette.
   * Midnight celestial defaults provide WCAG-friendly contrast with Warm Cream & Soft White text.
   */
  themeColors: {
    midnightNavy: '#0B1026',
    deepPurple: '#17102F',
    royalPlum: '#301B49',
    lavender: '#C4A7E7',
    rosePink: '#F4A7BB',
    roseGold: '#D8A47F',
    warmCream: '#FFF5E9',
    softWhite: '#FAF7FF',
  },

  recipientProfile: {
    favoriteColors: ['Midnight Navy', 'Soft Lavender', 'Rose Gold'],
    favoriteFoods: ['[Template] Her go-to comfort meal or café drink'],
    hobbies: ['[Template] Her favorite creative or cozy hobbies'],
    interests: ['Stargazing', 'Handwritten Notes', '[Template] Her favorite music or books'],
    favoritePlaces: ['[Template] Your favorite hangout spot or dream getaway'],
    isPlaceholder: true,
  },

  approvedPhotos: [],

  memories: [
    {
      id: 'star-spark',
      title: 'The Day Our Story Sparked',
      dateLabel: 'Chapter I · [Template Date]',
      category: 'Beginning',
      description:
        'Replace this template note with the real moment you first clicked—where you were, what surprised you most about her, and the detail you still replay.',
      x: 16,
      y: 62,
      magnitude: 'bright',
      illustrationId: 'spark',
      isPlaceholder: true,
    },
    {
      id: 'star-comfort-table',
      title: 'Her Go-To Order & Our Table',
      dateLabel: 'Chapter II · [Template Ritual]',
      category: 'Favorite Food',
      description:
        'Replace with the meal, coffee, or midnight snack she never gets tired of ordering—plus the small joke around your favorite table.',
      x: 27,
      y: 36,
      magnitude: 'medium',
      illustrationId: 'coffee-table',
      isPlaceholder: true,
    },
    {
      id: 'star-rainy-walk',
      title: 'The Unplanned Detour',
      dateLabel: 'Chapter III · [Template Season]',
      category: 'Adventure',
      description:
        'Replace with an ordinary outing, rainy walk, or wrong turn that somehow turned into one of your warmest shared stories.',
      x: 41,
      y: 23,
      magnitude: 'bright',
      illustrationId: 'rainy-walk',
      isPlaceholder: true,
    },
    {
      id: 'star-laughter',
      title: 'Laughing Until We Forgot Why',
      dateLabel: 'Chapter IV · [Template Inside Joke]',
      category: 'Inside Joke',
      description:
        'Replace with the inside joke that still makes both of you burst out laughing from across a crowded room.',
      x: 50,
      y: 44,
      magnitude: 'bright',
      illustrationId: 'laughter',
      isPlaceholder: true,
    },
    {
      id: 'star-late-night',
      title: 'The Conversation That Kept Us Up',
      dateLabel: 'Chapter V · [Template Night]',
      category: 'Deep Talk',
      description:
        'Replace with the late-night talk, playlist, or quiet car ride where time disappeared while listening to her talk about what she loves.',
      x: 61,
      y: 21,
      magnitude: 'medium',
      illustrationId: 'late-night-sky',
      isPlaceholder: true,
    },
    {
      id: 'star-little-ritual',
      title: 'Her Signature Little Habit',
      dateLabel: 'Chapter VI · [Template Detail]',
      category: 'Little Things',
      description:
        'Replace with something only someone who truly pays attention to her notices—her expression when excited, a song she hums, or a tiny daily habit.',
      x: 75,
      y: 35,
      magnitude: 'medium',
      illustrationId: 'little-ritual',
      isPlaceholder: true,
    },
    {
      id: 'star-adventure',
      title: 'A Favorite Place Together',
      dateLabel: 'Chapter VII · [Template Place]',
      category: 'Favorite Place',
      description:
        'Replace with a park, rooftop, shoreline, bookstore, or neighborhood corner that instantly reminds you of her.',
      x: 84,
      y: 60,
      magnitude: 'bright',
      illustrationId: 'adventure',
      isPlaceholder: true,
    },
    {
      id: 'star-quiet-moment',
      title: 'The Quiet Moment Worth Keeping',
      dateLabel: 'Chapter VIII · [Template Moment]',
      category: 'Gratitude',
      description:
        'Replace with a gentle everyday moment when simply being near her felt like home—no big occasion required.',
      x: 50,
      y: 72,
      magnitude: 'bright',
      illustrationId: 'quiet-moment',
      isPlaceholder: true,
    },
  ],

  insideJokes: [
    {
      id: 'joke-1',
      title: '[Template Joke #1]',
      punchline: 'Add the short catchphrase only the two of you understand.',
      context: 'Replace with the one-line backstory behind why it still makes you smile.',
      isPlaceholder: true,
    },
    {
      id: 'joke-2',
      title: '[Template Joke #2]',
      punchline: 'Add a funny food habit, misheard lyric, or memorable autocorrect moment.',
      context: 'Replace with when it happened and why it lives rent-free in your story.',
      isPlaceholder: true,
    },
  ],

  letters: [
    {
      id: 'letter-miss-me',
      prompt: 'Open when you miss me',
      category: 'Distance & Warmth',
      salutation: 'Hey you,',
      paragraphs: [
        '[Template Letter] Replace this with a reassuring note mentioning a real ritual you share—what you look forward to doing the next time you are together.',
        'Even on busy days when the hours stretch out, you are still my favorite thought between every task.',
      ],
      signOff: 'Always yours, Abhishek',
      sealAccent: 'rose',
      isPlaceholder: true,
    },
    {
      id: 'letter-sad',
      prompt: 'Open when you feel sad',
      category: 'Gentle Comfort',
      salutation: 'My favorite person,',
      paragraphs: [
        '[Template Letter] Replace with specific things that always comfort her—her favorite warm drink, show, or walk—and remind her she never has to carry a heavy day alone.',
        'Take a slow breath. Let today be gentle; I am always in your corner.',
      ],
      signOff: 'With all my warmth, Abhishek',
      sealAccent: 'lavender',
      isPlaceholder: true,
    },
    {
      id: 'letter-stressed',
      prompt: 'Open when you feel stressed',
      category: 'Steady Ground',
      salutation: 'Pause here for a minute,',
      paragraphs: [
        '[Template Letter] Replace with a reminder of a tough challenge she already conquered and why you admire how thoughtfully she handles pressure.',
        'Drop your shoulders, unclench your jaw, take one small step—and let me handle the cheering section.',
      ],
      signOff: 'Right beside you, Abhishek',
      sealAccent: 'gold',
      isPlaceholder: true,
    },
    {
      id: 'letter-motivation',
      prompt: 'Open when you need motivation',
      category: 'Spark & Courage',
      salutation: 'To my brilliant human,',
      paragraphs: [
        '[Template Letter] Replace with a real strength or talent of hers that leaves you amazed every time you watch her in her element.',
        'You do not have to see the whole staircase today—just trust the spark you already carry.',
      ],
      signOff: 'Your biggest fan, Abhishek',
      sealAccent: 'gold',
      isPlaceholder: true,
    },
    {
      id: 'letter-sleep',
      prompt: 'Open when you cannot sleep',
      category: 'Midnight Sky',
      salutation: 'Late-night stargazer,',
      paragraphs: [
        '[Template Letter] Replace with a calm memory or peaceful place you picture visiting together when everything slows down.',
        'Let tomorrow wait until morning. Close your eyes and let this little sky keep watch.',
      ],
      signOff: 'Goodnight, Abhishek',
      sealAccent: 'lavender',
      isPlaceholder: true,
    },
    {
      id: 'letter-happy',
      prompt: 'Open when you feel happy',
      category: 'Celebration',
      salutation: 'Celebrate this moment,',
      paragraphs: [
        '[Template Letter] Replace with how much you love seeing her light up over her favorite wins, big or small.',
        'Hold onto this exact brightness—and text me so I can celebrate right alongside you.',
      ],
      signOff: 'Smiling with you, Abhishek',
      sealAccent: 'rose',
      isPlaceholder: true,
    },
    {
      id: 'letter-smile',
      prompt: 'Open when you need a smile',
      category: 'Inside Joke',
      salutation: 'Emergency smile delivery,',
      paragraphs: [
        '[Template Letter] Drop your funniest shared memory or signature inside joke right here so she grins immediately.',
        'Consider this your official reminder that nobody makes ordinary days brighter than you do.',
      ],
      signOff: 'Grinning already, Abhishek',
      sealAccent: 'rose',
      isPlaceholder: true,
    },
    {
      id: 'letter-appreciation',
      prompt: 'Open when you need appreciation',
      category: 'Gratitude',
      salutation: 'Just because you deserve to hear it,',
      paragraphs: [
        '[Template Letter] Replace with three honest, specific ways she makes your life gentler, funnier, and more meaningful.',
        'Thank you for every small kindness you think goes unnoticed—I notice them all.',
      ],
      signOff: 'Forever grateful, Abhishek',
      sealAccent: 'gold',
      isPlaceholder: true,
    },
  ],

  appreciationNotes: [
    {
      id: 'jar-1',
      text: '[Template Note] The way your whole face lights up when you talk about the things you genuinely care about.',
      tag: 'Warmth',
      isPlaceholder: true,
    },
    {
      id: 'jar-2',
      text: '[Template Note] Replace with a tiny everyday kindness she does for people without asking for credit.',
      tag: 'Kindness',
      isPlaceholder: true,
    },
    {
      id: 'jar-3',
      text: '[Template Note] How effortless it feels just to sit together and talk about nothing at all.',
      tag: 'Presence',
      isPlaceholder: true,
    },
    {
      id: 'jar-4',
      text: '[Template Note] Replace with her laugh or a specific expression that immediately fixes a long day.',
      tag: 'Joy',
      isPlaceholder: true,
    },
    {
      id: 'jar-5',
      text: '[Template Note] Replace with how thoughtfully she remembers small details other people overlook.',
      tag: 'Thoughtfulness',
      isPlaceholder: true,
    },
    {
      id: 'jar-6',
      text: '[Template Note] Replace with her curiosity, creativity, or how dedicated she gets over her favorite hobby.',
      tag: 'Spark',
      isPlaceholder: true,
    },
    {
      id: 'jar-7',
      text: '[Template Note] Replace with a moment she made you proud with her quiet strength and grace.',
      tag: 'Strength',
      isPlaceholder: true,
    },
    {
      id: 'jar-8',
      text: '[Template Note] Replace with her unmatched taste in snacks, playlists, or spontaneous plans.',
      tag: 'Vibe',
      isPlaceholder: true,
    },
    {
      id: 'jar-9',
      text: '[Template Note] Even an ordinary errand feels like a miniature adventure whenever you tag along.',
      tag: 'Adventure',
      isPlaceholder: true,
    },
    {
      id: 'jar-10',
      text: '[Template Note] Replace with the reassurance and honesty she brings whenever things feel uncertain.',
      tag: 'Trust',
      isPlaceholder: true,
    },
    {
      id: 'jar-11',
      text: '[Template Note] Your patience, gentleness, and the quiet comfort of being completely myself with you.',
      tag: 'Home',
      isPlaceholder: true,
    },
    {
      id: 'jar-12',
      text: '[Template Note] Replace with one playful compliment or nickname only the two of you share.',
      tag: 'Us',
      isPlaceholder: true,
    },
  ],

  quizQuestions: [
    {
      id: 'quiz-1',
      category: 'Favorite Foods',
      question:
        '[Template Question 1] What is the undisputed comfort order that instantly brightens a long day?',
      options: [
        'Our signature go-to comfort order [Edit in universeConfig.ts]',
        'Plain sparkling water with zero snacks',
        'A three-hour formal tasting menu',
        'Dry toast at midnight',
      ],
      correctIndex: 0,
      feedbackCorrect: 'Spot on—you never miss when comfort food is on the line.',
      feedbackWarm: 'Close enough—either way, next round is officially on me!',
      isPlaceholder: true,
    },
    {
      id: 'quiz-2',
      category: 'Shared Memories',
      question:
        '[Template Question 2] Which moment in our constellation turned an ordinary day into a core memory?',
      options: [
        'Watching paint dry in silence',
        'Our unplanned detour & favorite shared memory [Edit in config]',
        'Waiting in an airport baggage line for 5 hours',
        'Forgetting our umbrellas on purpose',
      ],
      correctIndex: 1,
      feedbackCorrect: 'Yes! One of those stories that gets even better every time we tell it.',
      feedbackWarm: 'Every chapter with you is worth re-telling—including that one!',
      isPlaceholder: true,
    },
    {
      id: 'quiz-3',
      category: 'Inside Jokes',
      question:
        '[Template Question 3] Which inside joke can make us burst out laughing with just two words?',
      options: [
        'Tax audit spreadsheets',
        'Morning traffic alerts',
        'Our signature inside-joke catchphrase [Edit in config]',
        'Reading appliance manuals aloud',
      ],
      correctIndex: 2,
      feedbackCorrect: 'You didn’t even hesitate—certified inside-joke keeper.',
      feedbackWarm: 'Clearly we need to add ten more inside jokes to the list!',
      isPlaceholder: true,
    },
    {
      id: 'quiz-4',
      category: 'Favorite Places',
      question:
        '[Template Question 4] Which kind of spot feels most like our favorite hideaway together?',
      options: [
        'Our favorite cozy café, park, or scenic corner [Edit in config]',
        'A fluorescent grocery aisle at 6 a.m.',
        'The DMV waiting lounge',
        'A silent elevator',
      ],
      correctIndex: 0,
      feedbackCorrect: 'Always our favorite backdrop for good conversations.',
      feedbackWarm: 'Anywhere with good company counts as our favorite place.',
      isPlaceholder: true,
    },
    {
      id: 'quiz-5',
      category: 'Hobbies & Interests',
      question:
        '[Template Question 5] What lights up your ideal cozy weekend afternoon?',
      options: [
        'Sorting paperclips by size',
        'Your favorite hobby, playlist, and unhurried time together [Edit in config]',
        'Reading terms and conditions',
        'Setting six Monday alarms',
      ],
      correctIndex: 1,
      feedbackCorrect: 'You know your own cozy ritual down to a science.',
      feedbackWarm: 'Sounds like we should schedule a cozy weekend test run soon.',
      isPlaceholder: true,
    },
    {
      id: 'quiz-6',
      category: 'Future Dreams',
      question:
        '[Template Question 6] What belongs right near the top of our future bucket list together?',
      options: [
        'A dream trip & stargazing weekend together [Edit in config]',
        'Never trying a new dessert again',
        'Skipping every sunset',
        'Losing our favorite playlist',
      ],
      correctIndex: 0,
      feedbackCorrect: 'Consider it pinned to the top of our sky.',
      feedbackWarm: 'Good thing our bucket list has plenty of room for both!',
      isPlaceholder: true,
    },
  ],

  bucketListItems: [
    {
      id: 'bucket-1',
      title: '[Template Dream] Watch a real meteor shower far away from city lights',
      category: 'Adventure',
      note: 'Thermos of warm drinks, thick blanket, zero rush.',
      completed: false,
      isPlaceholder: true,
    },
    {
      id: 'bucket-2',
      title: '[Template Dream] Recreate our favorite café or comfort meal from scratch at home',
      category: 'Food',
      note: 'Replace with the specific dish or bakery treat you want to try making together.',
      completed: false,
      isPlaceholder: true,
    },
    {
      id: 'bucket-3',
      title: '[Template Dream] Take a weekend getaway to your dream spot',
      category: 'Travel',
      note: 'Replace with the coastal town, mountain cabin, or city on her wishlist.',
      completed: false,
      isPlaceholder: true,
    },
    {
      id: 'bucket-4',
      title: '[Template Dream] Build a rainy-day movie & handwritten-postcards evening',
      category: 'Cozy',
      note: 'Phones off, favorite snacks stocked, zero alarms the next morning.',
      completed: false,
      isPlaceholder: true,
    },
    {
      id: 'bucket-5',
      title: '[Template Dream] Try a brand-new creative workshop or class together',
      category: 'Milestone',
      note: 'Pottery, cooking, stargazing—whatever makes both of us laugh while learning.',
      completed: false,
      isPlaceholder: true,
    },
    {
      id: 'bucket-6',
      title: '[Template Dream] Sunrise breakfast in our favorite quiet place',
      category: 'Travel',
      note: 'Replace with a local viewpoint or trail you want to catch early one weekend.',
      completed: false,
      isPlaceholder: true,
    },
  ],

  dailyMessages: [
    {
      id: 'daily-1',
      title: 'Starlight Check-In',
      message:
        '[Template Daily Note] Replace with a short morning reminder celebrating one quality you adore in her.',
      reflection: 'Save this note if today deserves an extra little keepsake.',
      isPlaceholder: true,
    },
    {
      id: 'daily-2',
      title: 'Small Gratitude',
      message:
        '[Template Daily Note] Thank you for making ordinary weekdays feel worth looking forward to.',
      reflection: 'A gentle reminder that your kindness leaves ripples everywhere.',
      isPlaceholder: true,
    },
    {
      id: 'daily-3',
      title: 'Treat Yourself Reminder',
      message:
        '[Template Daily Note] Have you had water and your favorite warm drink today? Consider this your official excuse for a sweet treat.',
      reflection: 'Take five slow minutes just for yourself.',
      isPlaceholder: true,
    },
    {
      id: 'daily-4',
      title: 'Favorite Laugh',
      message:
        '[Template Daily Note] Still thinking about how effortlessly you turn small moments into my favorite stories.',
      reflection: 'Drop an inside joke in our shared memories whenever you want.',
      isPlaceholder: true,
    },
    {
      id: 'daily-5',
      title: 'Rooting For You',
      message:
        '[Template Daily Note] Whatever is on your plate today, remember how capable, thoughtful, and resilient you are.',
      reflection: 'One step at a time—you have got this.',
      isPlaceholder: true,
    },
    {
      id: 'daily-6',
      title: 'Our Next Adventure',
      message:
        '[Template Daily Note] Add one new wish to Our Future Together today—no dream is too small or too big.',
      reflection: 'The best chapters are still ahead of us.',
      isPlaceholder: true,
    },
    {
      id: 'daily-7',
      title: 'Quiet Evening Sky',
      message:
        '[Template Daily Note] Whenever the day feels noisy, come back to our constellation and pick a star to revisit.',
      reflection: 'Every little moment stays bright here.',
      isPlaceholder: true,
    },
  ],

  memoryMatchSymbols: [
    { id: 'pair-star', label: 'North Star', iconKey: 'star', accent: '#D8A47F' },
    { id: 'pair-moon', label: 'Crescent Moon', iconKey: 'moon', accent: '#C4A7E7' },
    { id: 'pair-coffee', label: 'Warm Café', iconKey: 'coffee', accent: '#F4A7BB' },
    { id: 'pair-heart', label: 'Sealed Heart', iconKey: 'heart', accent: '#F4A7BB' },
    { id: 'pair-book', label: 'Story Pages', iconKey: 'book', accent: '#FFF5E9' },
    { id: 'pair-music', label: 'Our Song', iconKey: 'music', accent: '#C4A7E7' },
    { id: 'pair-compass', label: 'Next Trip', iconKey: 'compass', accent: '#D8A47F' },
    { id: 'pair-sparkle', label: 'Stardust', iconKey: 'sparkle', accent: '#FAF7FF' },
  ],

  finalSurprise: {
    title: 'Every Star Points Back to You',
    subtitle: 'Secret Final Letter · Unlocked in Our Little Universe',
    paragraphs: [
      '[Template Final Surprise] Replace this closing letter with your own words from the heart—why you built this digital gift, what she means to you, and what makes your story unmistakably hers.',
      'Even in a sky filled with thousands of stars, the smallest shared moments—your laugh, your warmth, your patience, and the ordinary days we turn into memories—are the ones that shine the brightest.',
      'Whenever you need a reminder of how deeply you are appreciated, come right back to this little universe.',
    ],
    closingPromise: 'Here is to every star we have already mapped—and all the constellations still waiting for us.',
    signOff: 'Always made for you, Abhishek',
    isPlaceholder: true,
  },
};
