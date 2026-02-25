export interface Session {
  id: string;
  title: string;
  description: string;
  category: string;
  tags: string[];
  durations: number[];
  structure_profile: string;
  premium?: boolean;
}

export interface Plan {
  id: string;
  title: string;
  days: number;
  description: string;
  tags: string[];
  daily_session_ids: string[];
  premium?: boolean;
}

const FREE_SESSION_IDS = new Set([
  'bb01', 'bb02', 'bb03', 'bb04', 'bb05',
  'jp01', 'jp02', 'jp07',
  'ps01', 'ps02',
  'sl01', 'sl02',
  'ps16', 'ps17',
  'rh01',
  'fs01',
]);

export function isSessionFree(id: string): boolean {
  return FREE_SESSION_IDS.has(id);
}

export interface Category {
  id: string;
  name: string;
  icon: string;
  iconFamily: 'Ionicons' | 'MaterialCommunityIcons' | 'Feather';
  color: string;
  sessionCount: number;
}

export const CATEGORIES: Category[] = [
  { id: 'beginner', name: 'Beginner Basics', icon: 'candle', iconFamily: 'MaterialCommunityIcons', color: '#C9A84C', sessionCount: 20 },
  { id: 'jesus-prayer', name: 'Jesus Prayer', icon: 'hands-pray', iconFamily: 'MaterialCommunityIcons', color: '#7C6AC4', sessionCount: 25 },
  { id: 'psalms', name: 'Psalms as Prayer', icon: 'book-open-variant', iconFamily: 'MaterialCommunityIcons', color: '#4A6FA5', sessionCount: 15 },
  { id: 'peace', name: 'Peace & Strength', icon: 'peace', iconFamily: 'MaterialCommunityIcons', color: '#3FB950', sessionCount: 15 },
  { id: 'repentance', name: 'Repentance & Healing', icon: 'heart-pulse', iconFamily: 'MaterialCommunityIcons', color: '#E06C75', sessionCount: 15 },
  { id: 'feasts', name: 'Feasts & Seasons', icon: 'church', iconFamily: 'MaterialCommunityIcons', color: '#D29922', sessionCount: 10 },
];

export const SESSIONS: Session[] = [
  { id: "bb01", title: "How to Begin Prayer (3 Steps)", description: "A simple Orthodox way to start: stand, invoke Christ, and offer a few honest words.", category: "Beginner Basics", tags: ["beginner", "how-to", "foundation"], durations: [3, 5, 10, 15], structure_profile: "standard" },
  { id: "bb02", title: "The Prayer Corner Habit", description: "Build a small daily place and time for prayer without making it complicated.", category: "Beginner Basics", tags: ["beginner", "habit"], durations: [3, 5, 10, 15], structure_profile: "standard" },
  { id: "bb03", title: "A Short Morning Prayer Rule", description: "A realistic morning rule for busy days: gratitude, invocation, one psalm line, and a small offering.", category: "Beginner Basics", tags: ["morning", "rule", "beginner"], durations: [3, 5, 10, 15], structure_profile: "morning_rule" },
  { id: "bb04", title: "A Short Evening Prayer Rule", description: "A gentle way to end the day: review, repentance, forgiveness, and surrender to God.", category: "Beginner Basics", tags: ["evening", "rule", "beginner"], durations: [3, 5, 10, 15], structure_profile: "evening_rule" },
  { id: "bb05", title: "When You Feel Nothing in Prayer", description: "What to do when prayer feels dry: keep it small, keep it honest, keep it steady.", category: "Beginner Basics", tags: ["dryness", "perseverance", "beginner"], durations: [3, 5, 10, 15], structure_profile: "standard" },
  { id: "bb06", title: "Distraction: Returning Without Shame", description: "A practical way to return your attention to Christ again and again without self-accusation.", category: "Beginner Basics", tags: ["attention", "distraction", "beginner"], durations: [3, 5, 10, 15], structure_profile: "jesus_prayer_focus" },
  { id: "bb07", title: "A First Week of Prayer (Set a Rule)", description: "Choose a tiny daily rule you can keep, and learn how to restart when you miss a day.", category: "Beginner Basics", tags: ["habit", "rule", "beginner"], durations: [3, 5, 10, 15], structure_profile: "standard" },
  { id: "bb08", title: "Standing Before God (Reverence)", description: "Learn stillness and reverence: prayer as presence before God, not performance.", category: "Beginner Basics", tags: ["reverence", "foundation"], durations: [3, 5, 10, 15], structure_profile: "silence_heavy" },
  { id: "bb09", title: "The Sign of the Cross (Meaning + Focus)", description: "Use the sign of the Cross to gather your mind and confess Christ with your body.", category: "Beginner Basics", tags: ["practice", "body", "focus"], durations: [3, 5, 10, 15], structure_profile: "instructional" },
  { id: "bb10", title: "Praying With Your Body", description: "A gentle introduction to posture, stillness, and attention without turning prayer into technique.", category: "Beginner Basics", tags: ["practice", "attention"], durations: [3, 5, 10, 15], structure_profile: "instructional" },
  { id: "bb11", title: "Praying With One Line", description: "A simple method: one short prayer, repeated slowly, with attention and humility.", category: "Beginner Basics", tags: ["simple", "repetition", "attention"], durations: [3, 5, 10, 15], structure_profile: "jesus_prayer_focus" },
  { id: "bb12", title: "Repentance as Returning Home", description: "Repentance as turning back toward Christ\u2014small, honest, and hopeful.", category: "Beginner Basics", tags: ["repentance", "beginner", "hope"], durations: [3, 5, 10, 15], structure_profile: "standard" },
  { id: "bb13", title: "Forgiving in Prayer (First Steps)", description: "Begin forgiveness in prayer: ask for mercy, release small resentments, and take one step.", category: "Beginner Basics", tags: ["forgiveness", "beginner"], durations: [3, 5, 10, 15], structure_profile: "standard" },
  { id: "bb14", title: "After You Miss a Day", description: "How to restart without guilt: make a tiny rule and return immediately.", category: "Beginner Basics", tags: ["habit", "restart"], durations: [3, 5, 10, 15], structure_profile: "standard" },
  { id: "bb15", title: "Prayer in a Busy House", description: "Short, realistic prayer when life is noisy: the 'small offering' approach.", category: "Beginner Basics", tags: ["busy", "habit", "practical"], durations: [3, 5, 10, 15], structure_profile: "instructional" },
  { id: "bb16", title: "Prayer in the Car (Travel Rule)", description: "A safe, short travel prayer: invocation, gratitude, and one request for mercy.", category: "Beginner Basics", tags: ["travel", "practical", "rule"], durations: [3, 5, 10, 15], structure_profile: "travel_rule" },
  { id: "bb17", title: "Prayer When You're Ashamed", description: "Approach Christ honestly when you feel unworthy: humility without despair.", category: "Beginner Basics", tags: ["shame", "mercy", "beginner"], durations: [3, 5, 10, 15], structure_profile: "standard" },
  { id: "bb18", title: "Gratitude: The First Offering", description: "A short guided prayer of gratitude that softens the heart and steadies the mind.", category: "Beginner Basics", tags: ["gratitude", "foundation"], durations: [3, 5, 10, 15], structure_profile: "standard" },
  { id: "bb19", title: "Asking for Help Without Many Words", description: "Bring your need to Christ simply\u2014no speeches, just trust and humility.", category: "Beginner Basics", tags: ["supplication", "simple"], durations: [3, 5, 10, 15], structure_profile: "standard" },
  { id: "bb20", title: "End the Day in Peace", description: "Release the day to God: review, repentance, forgiveness, and rest.", category: "Beginner Basics", tags: ["evening", "peace", "sleep"], durations: [3, 5, 10, 15], structure_profile: "evening_rule" },

  { id: "jp01", title: "Jesus Prayer: 3 Minutes (Simple)", description: "A short guided Jesus Prayer for beginners: slow, humble, attentive.", category: "Jesus Prayer", tags: ["jesus-prayer", "beginner", "timed"], durations: [3, 5, 10, 15], structure_profile: "jesus_prayer_focus" },
  { id: "jp02", title: "Jesus Prayer: 5 Minutes (Steady)", description: "Build steadiness: return to the words with gentle attention.", category: "Jesus Prayer", tags: ["jesus-prayer", "timed", "attention"], durations: [3, 5, 10, 15], structure_profile: "jesus_prayer_focus" },
  { id: "jp03", title: "Jesus Prayer: 10 Minutes (Quiet)", description: "A longer sit in stillness: invocation, repetition, silence, return.", category: "Jesus Prayer", tags: ["jesus-prayer", "timed", "silence"], durations: [3, 5, 10, 15], structure_profile: "silence_heavy" },
  { id: "jp04", title: "Jesus Prayer: 15 Minutes (Watchfulness)", description: "Practice watchfulness: notice thoughts, do not follow them, return to Christ.", category: "Jesus Prayer", tags: ["jesus-prayer", "watchfulness", "timed"], durations: [3, 5, 10, 15], structure_profile: "watchfulness" },
  { id: "jp05", title: "Jesus Prayer With a Counter (50)", description: "A counted practice: 50 repetitions with calm pacing and gentle guidance.", category: "Jesus Prayer", tags: ["jesus-prayer", "counter", "50"], durations: [3, 5, 10, 15], structure_profile: "counted_50" },
  { id: "jp06", title: "Jesus Prayer With a Counter (100)", description: "A counted practice: 100 repetitions with quiet endurance and humility.", category: "Jesus Prayer", tags: ["jesus-prayer", "counter", "100"], durations: [5, 10, 15], structure_profile: "counted_100" },
  { id: "jp07", title: "Jesus Prayer for Anxiety", description: "Bring anxious thoughts into the light: name them, release them, return to the prayer.", category: "Jesus Prayer", tags: ["jesus-prayer", "anxiety", "peace"], durations: [3, 5, 10, 15], structure_profile: "comfort" },
  { id: "jp08", title: "Jesus Prayer for Anger", description: "A steadying prayer when you feel hot and reactive: humility, mercy, restraint.", category: "Jesus Prayer", tags: ["jesus-prayer", "anger", "self-control"], durations: [3, 5, 10, 15], structure_profile: "steadying" },
  { id: "jp09", title: "Jesus Prayer for Shame", description: "A gentle return to Christ when you feel unworthy: humility without despair.", category: "Jesus Prayer", tags: ["jesus-prayer", "shame", "mercy"], durations: [3, 5, 10, 15], structure_profile: "comfort" },
  { id: "jp10", title: "Jesus Prayer for Distraction", description: "A practical session: learn to notice distraction and return without force.", category: "Jesus Prayer", tags: ["jesus-prayer", "distraction", "attention"], durations: [3, 5, 10, 15], structure_profile: "watchfulness" },
  { id: "jp11", title: "Jesus Prayer for Temptation", description: "When temptation is strong: short prayer, watchfulness, and asking for help.", category: "Jesus Prayer", tags: ["jesus-prayer", "temptation", "watchfulness"], durations: [3, 5, 10, 15], structure_profile: "watchfulness" },
  { id: "jp12", title: "Jesus Prayer for Fear", description: "Stand before God with fear present: return to Christ and ask for mercy.", category: "Jesus Prayer", tags: ["jesus-prayer", "fear", "peace"], durations: [3, 5, 10, 15], structure_profile: "comfort" },
  { id: "jp13", title: "Jesus Prayer for Grief", description: "A soft session for sorrow: short invocation, gentle tears, and hope.", category: "Jesus Prayer", tags: ["jesus-prayer", "grief", "comfort"], durations: [3, 5, 10, 15], structure_profile: "comfort" },
  { id: "jp14", title: "Jesus Prayer for Overwhelm", description: "When everything feels too much: one prayer, one breath, one return.", category: "Jesus Prayer", tags: ["jesus-prayer", "overwhelm", "simplicity"], durations: [3, 5, 10, 15], structure_profile: "steadying" },
  { id: "jp15", title: "Jesus Prayer for Resentment", description: "Bring bitterness to God: ask for mercy, soften the heart, release slowly.", category: "Jesus Prayer", tags: ["jesus-prayer", "resentment", "forgiveness"], durations: [3, 5, 10, 15], structure_profile: "healing" },
  { id: "jp16", title: "Jesus Prayer: Humility", description: "Let the words sink in: not self-hatred, but truthful humility before God.", category: "Jesus Prayer", tags: ["jesus-prayer", "humility"], durations: [3, 5, 10, 15], structure_profile: "standard" },
  { id: "jp17", title: "Jesus Prayer: Gratitude", description: "Join invocation with gratitude: mercy received, mercy remembered.", category: "Jesus Prayer", tags: ["jesus-prayer", "gratitude"], durations: [3, 5, 10, 15], structure_profile: "standard" },
  { id: "jp18", title: "Jesus Prayer: Patience", description: "A steady practice: do not rush; remain; return.", category: "Jesus Prayer", tags: ["jesus-prayer", "patience"], durations: [3, 5, 10, 15], structure_profile: "steadying" },
  { id: "jp19", title: "Jesus Prayer: Self-Control", description: "Ask for mercy in the moment you want to react; choose restraint.", category: "Jesus Prayer", tags: ["jesus-prayer", "self-control"], durations: [3, 5, 10, 15], structure_profile: "steadying" },
  { id: "jp20", title: "Jesus Prayer: Inner Peace", description: "A quiet session aimed at calm attention and gentle stillness.", category: "Jesus Prayer", tags: ["jesus-prayer", "peace", "stillness"], durations: [3, 5, 10, 15], structure_profile: "silence_heavy" },
  { id: "jp21", title: "Jesus Prayer: Before Work", description: "Start the day with invocation and a small offering of your labor to God.", category: "Jesus Prayer", tags: ["jesus-prayer", "work", "morning"], durations: [3, 5, 10, 15], structure_profile: "morning_rule" },
  { id: "jp22", title: "Jesus Prayer: After Work", description: "Release the day: lay down burdens, ask mercy, return to stillness.", category: "Jesus Prayer", tags: ["jesus-prayer", "work", "evening"], durations: [3, 5, 10, 15], structure_profile: "evening_rule" },
  { id: "jp23", title: "Jesus Prayer: In Conflict", description: "Pray before you speak: ask mercy, soften the heart, seek peace.", category: "Jesus Prayer", tags: ["jesus-prayer", "conflict", "peace"], durations: [3, 5, 10, 15], structure_profile: "healing" },
  { id: "jp24", title: "Jesus Prayer: Forgiveness Practice", description: "A guided session that slowly releases resentment through mercy and humility.", category: "Jesus Prayer", tags: ["jesus-prayer", "forgiveness"], durations: [3, 5, 10, 15], structure_profile: "healing" },
  { id: "jp25", title: "Jesus Prayer: For Sleep", description: "A gentle wind-down: slow repetition, quiet breathing, and surrender to God.", category: "Jesus Prayer", tags: ["jesus-prayer", "sleep", "calm"], durations: [3, 5, 10, 15], structure_profile: "sleep" },

  { id: "ps01", title: "Psalm 50/51: A Prayer of Repentance", description: "A guided repentance session shaped by Psalm 50/51: honesty, mercy, and hope.", category: "Psalms as Prayer", tags: ["psalms", "repentance", "lent"], durations: [3, 5, 10, 15], structure_profile: "psalm_guided" },
  { id: "ps02", title: "Psalm 23: Trust", description: "A guided prayer of trust: God's care, guidance, and presence.", category: "Psalms as Prayer", tags: ["psalms", "trust", "peace"], durations: [3, 5, 10, 15], structure_profile: "psalm_guided" },
  { id: "ps03", title: "Psalm 90/91: Protection", description: "A guided prayer for protection and courage in fear.", category: "Psalms as Prayer", tags: ["psalms", "protection", "fear"], durations: [3, 5, 10, 15], structure_profile: "psalm_guided" },
  { id: "ps04", title: "A Psalm for Morning", description: "Begin the day with one psalm theme: gratitude, hope, and attention.", category: "Psalms as Prayer", tags: ["psalms", "morning"], durations: [3, 5, 10, 15], structure_profile: "morning_rule" },
  { id: "ps05", title: "A Psalm for Evening", description: "End the day with one psalm theme: release, mercy, and rest.", category: "Psalms as Prayer", tags: ["psalms", "evening"], durations: [3, 5, 10, 15], structure_profile: "evening_rule" },
  { id: "ps06", title: "Psalm 102: In Distress", description: "A guided psalm prayer for hard seasons: cry out, trust, wait.", category: "Psalms as Prayer", tags: ["psalms", "distress", "patience"], durations: [3, 5, 10, 15], structure_profile: "psalm_guided" },
  { id: "ps07", title: "Psalm 33: Rejoice in the Lord", description: "A psalm of quiet joy and gratitude.", category: "Psalms as Prayer", tags: ["psalms", "joy", "gratitude"], durations: [3, 5, 10, 15], structure_profile: "psalm_guided" },
  { id: "ps08", title: "Psalm 50/51: Create in Me a Clean Heart", description: "A deeper repentance session with slow repetition.", category: "Psalms as Prayer", tags: ["psalms", "repentance", "depth"], durations: [5, 10, 15], structure_profile: "psalm_guided" },
  { id: "ps09", title: "Psalm 103: Bless the Lord, O My Soul", description: "A prayer of wonder and mercy received.", category: "Psalms as Prayer", tags: ["psalms", "gratitude", "mercy"], durations: [3, 5, 10, 15], structure_profile: "psalm_guided" },
  { id: "ps10", title: "Psalm 69: Out of the Depths", description: "A guided psalm for sorrow and crying out.", category: "Psalms as Prayer", tags: ["psalms", "sorrow", "cry"], durations: [3, 5, 10, 15], structure_profile: "psalm_guided" },
  { id: "ps11", title: "A Psalm a Day (Habit Builder)", description: "A short session to help you pray with one psalm daily.", category: "Psalms as Prayer", tags: ["psalms", "habit"], durations: [3, 5, 10, 15], structure_profile: "instructional" },
  { id: "ps12", title: "Psalm 1: The Blessed Life", description: "A guided prayer on the blessed path: attention, roots, steadiness.", category: "Psalms as Prayer", tags: ["psalms", "foundation"], durations: [3, 5, 10, 15], structure_profile: "psalm_guided" },
  { id: "ps13", title: "Psalm 145: Praise", description: "A short prayer of praise: greatness, goodness, nearness.", category: "Psalms as Prayer", tags: ["psalms", "praise"], durations: [3, 5, 10, 15], structure_profile: "psalm_guided" },
  { id: "ps14", title: "Psalm 26: Integrity", description: "A psalm prayer for honesty before God: examine and trust.", category: "Psalms as Prayer", tags: ["psalms", "honesty", "integrity"], durations: [3, 5, 10, 15], structure_profile: "psalm_guided" },
  { id: "ps15", title: "Psalm 117: The Shortest Psalm", description: "The shortest psalm as a model: simple, total praise.", category: "Psalms as Prayer", tags: ["psalms", "simple", "praise"], durations: [3, 5, 10, 15], structure_profile: "psalm_guided" },

  { id: "rh01", title: "Forgiveness: Releasing Others", description: "A guided prayer for releasing others: not condoning, but offering mercy.", category: "Repentance & Healing", tags: ["forgiveness", "mercy"], durations: [3, 5, 10, 15], structure_profile: "healing" },
  { id: "rh02", title: "Forgiveness: Releasing Yourself", description: "Offer yourself the same mercy you ask from God.", category: "Repentance & Healing", tags: ["forgiveness", "self"], durations: [3, 5, 10, 15], structure_profile: "healing" },
  { id: "rh03", title: "Softening the Heart", description: "A prayer for the hard-hearted: ask God to break through gently.", category: "Repentance & Healing", tags: ["heart", "healing"], durations: [3, 5, 10, 15], structure_profile: "healing" },
  { id: "rh04", title: "Temptation: Staying Watchful", description: "A prayer for the moment of choice: slow down, ask help, choose mercy.", category: "Repentance & Healing", tags: ["temptation", "watchfulness"], durations: [3, 5, 10, 15], structure_profile: "watchfulness" },
  { id: "rh05", title: "Restarting After Falling", description: "A practical prayer for the morning after: no despair, just return.", category: "Repentance & Healing", tags: ["restart", "hope"], durations: [3, 5, 10, 15], structure_profile: "standard" },
  { id: "rh06", title: "Confession Preparation (Part 1)", description: "A gentle guided review of conscience: honest, calm, practical.", category: "Repentance & Healing", tags: ["confession", "prep"], durations: [5, 10, 15], structure_profile: "standard" },
  { id: "rh07", title: "Confession Preparation (Part 2)", description: "Deeper examination: patterns, relationships, and areas of growth.", category: "Repentance & Healing", tags: ["confession", "prep"], durations: [5, 10, 15], structure_profile: "standard" },
  { id: "rh08", title: "Confession Preparation (Part 3)", description: "Final prep: approaching the Mystery with humility and trust.", category: "Repentance & Healing", tags: ["confession", "prep"], durations: [5, 10, 15], structure_profile: "standard" },
  { id: "rh09", title: "After Confession: Gratitude", description: "A short prayer of gratitude after confession: receive mercy, walk forward.", category: "Repentance & Healing", tags: ["confession", "gratitude"], durations: [3, 5, 10, 15], structure_profile: "standard" },
  { id: "rh10", title: "Healing from Resentment", description: "A guided session for deep-rooted bitterness: slow, honest, patient.", category: "Repentance & Healing", tags: ["resentment", "healing"], durations: [5, 10, 15], structure_profile: "healing" },
  { id: "rh11", title: "Mercy for the World", description: "A short prayer of intercession: mercy for others, mercy for the world.", category: "Repentance & Healing", tags: ["intercession", "mercy"], durations: [3, 5, 10, 15], structure_profile: "standard" },
  { id: "rh12", title: "Breaking a Habit (Prayer Support)", description: "A guided prayer for anyone trying to stop something: humility, patience, daily return.", category: "Repentance & Healing", tags: ["habit", "struggle"], durations: [3, 5, 10, 15], structure_profile: "steadying" },
  { id: "rh13", title: "When You Feel Far from God", description: "A prayer for spiritual distance: keep coming, keep asking, keep standing.", category: "Repentance & Healing", tags: ["distance", "perseverance"], durations: [3, 5, 10, 15], structure_profile: "standard" },
  { id: "rh14", title: "A Prayer for Those Who Hurt You", description: "A guided intercession for someone who caused pain: hard, honest, merciful.", category: "Repentance & Healing", tags: ["intercession", "forgiveness"], durations: [5, 10, 15], structure_profile: "healing" },
  { id: "rh15", title: "Humility: The First Step", description: "A prayer for humility: not self-abasement, but truth before God.", category: "Repentance & Healing", tags: ["humility", "foundation"], durations: [3, 5, 10, 15], structure_profile: "standard" },

  { id: "ps16", title: "Peace: When You're Afraid", description: "A guided prayer for fear: stand, breathe, invoke Christ, and release.", category: "Peace & Strength", tags: ["fear", "peace"], durations: [3, 5, 10, 15], structure_profile: "comfort" },
  { id: "ps17", title: "Peace: When You're Worried", description: "A prayer for anxious thoughts: name them, offer them, return to Christ.", category: "Peace & Strength", tags: ["worry", "peace"], durations: [3, 5, 10, 15], structure_profile: "comfort" },
  { id: "ps18", title: "Peace: When You're Lonely", description: "A gentle prayer for loneliness: Christ's presence, stillness, and trust.", category: "Peace & Strength", tags: ["loneliness", "peace"], durations: [3, 5, 10, 15], structure_profile: "comfort" },
  { id: "ps19", title: "Strength: When You're Overwhelmed", description: "A prayer for heavy days: one step, one prayer, one moment.", category: "Peace & Strength", tags: ["overwhelm", "strength"], durations: [3, 5, 10, 15], structure_profile: "steadying" },
  { id: "ps20", title: "Strength: Patience in Suffering", description: "A prayer for endurance: not resignation, but trust in God's timing.", category: "Peace & Strength", tags: ["patience", "suffering"], durations: [3, 5, 10, 15], structure_profile: "steadying" },
  { id: "ps21", title: "Gratitude: Noticing Small Mercies", description: "A guided prayer of attention: notice what God has given today.", category: "Peace & Strength", tags: ["gratitude", "attention"], durations: [3, 5, 10, 15], structure_profile: "standard" },
  { id: "ps22", title: "Self-Control: Before You React", description: "A short prayer for restraint: pause, breathe, ask mercy.", category: "Peace & Strength", tags: ["self-control", "restraint"], durations: [3, 5, 10, 15], structure_profile: "steadying" },
  { id: "ps23", title: "Trust: When the Future Is Unclear", description: "A prayer for uncertainty: release planning, trust God's provision.", category: "Peace & Strength", tags: ["trust", "future"], durations: [3, 5, 10, 15], structure_profile: "standard" },
  { id: "ps24", title: "Courage: Facing Hard Things", description: "A prayer for the day you dread: stand, invoke Christ, and go forward.", category: "Peace & Strength", tags: ["courage", "strength"], durations: [3, 5, 10, 15], structure_profile: "steadying" },
  { id: "ps25", title: "Peace: For Relationships", description: "A guided prayer for difficult relationships: mercy, patience, peace.", category: "Peace & Strength", tags: ["relationships", "peace"], durations: [3, 5, 10, 15], structure_profile: "healing" },
  { id: "ps26", title: "Strength: For Parents", description: "A short prayer for tired parents: patience, love, mercy.", category: "Peace & Strength", tags: ["parents", "strength"], durations: [3, 5, 10, 15], structure_profile: "standard" },
  { id: "ps27", title: "Peace: After Bad News", description: "A prayer for shock and sorrow: stand still, breathe, ask mercy.", category: "Peace & Strength", tags: ["sorrow", "peace"], durations: [3, 5, 10, 15], structure_profile: "comfort" },
  { id: "ps28", title: "Gratitude: For the Body", description: "A prayer of gratitude for health, breath, and the gift of the body.", category: "Peace & Strength", tags: ["gratitude", "body"], durations: [3, 5, 10, 15], structure_profile: "standard" },
  { id: "ps29", title: "Strength: Daily Perseverance", description: "A prayer for the ordinary hard day: keep going with Christ.", category: "Peace & Strength", tags: ["perseverance", "daily"], durations: [3, 5, 10, 15], structure_profile: "steadying" },
  { id: "ps30", title: "Peace: Resting in God", description: "A gentle session to let go and rest in God's care.", category: "Peace & Strength", tags: ["rest", "peace", "stillness"], durations: [3, 5, 10, 15], structure_profile: "silence_heavy" },

  { id: "fs01", title: "Great Lent: Entering the Fast", description: "A gentle beginning: what Lent asks of us and how to start small.", category: "Feasts and Seasons", tags: ["lent", "beginning"], durations: [3, 5, 10, 15], structure_profile: "seasonal" },
  { id: "fs02", title: "Great Lent: Watchfulness", description: "A guided session on watchfulness: noticing thoughts and returning to prayer.", category: "Feasts and Seasons", tags: ["lent", "watchfulness"], durations: [3, 5, 10, 15], structure_profile: "watchfulness" },
  { id: "fs03", title: "Great Lent: Forgiveness", description: "A Lent-centered prayer for forgiveness: soften the heart, release resentment.", category: "Feasts and Seasons", tags: ["lent", "forgiveness"], durations: [3, 5, 10, 15], structure_profile: "healing" },
  { id: "fs04", title: "Holy Week: Stillness", description: "A quiet Holy Week session: fewer words, deeper attention, reverence.", category: "Feasts and Seasons", tags: ["holy-week", "stillness"], durations: [3, 5, 10, 15], structure_profile: "silence_heavy" },
  { id: "fs05", title: "Holy Week: Repentance", description: "A guided prayer of repentance: honest turning back toward Christ.", category: "Feasts and Seasons", tags: ["holy-week", "repentance"], durations: [3, 5, 10, 15], structure_profile: "seasonal" },
  { id: "fs06", title: "Holy Week: Mercy", description: "A guided session on mercy: receiving it and giving it.", category: "Feasts and Seasons", tags: ["holy-week", "mercy"], durations: [3, 5, 10, 15], structure_profile: "seasonal" },
  { id: "fs07", title: "Pascha: Quiet Joy", description: "A Pascha session for steady joy: gratitude, humility, peace.", category: "Feasts and Seasons", tags: ["pascha", "joy"], durations: [3, 5, 10, 15], structure_profile: "seasonal" },
  { id: "fs08", title: "Bright Week: Thanksgiving", description: "A guided thanksgiving session after Pascha: receive joy with humility.", category: "Feasts and Seasons", tags: ["bright-week", "gratitude"], durations: [3, 5, 10, 15], structure_profile: "seasonal" },
  { id: "fs09", title: "Nativity: Humility", description: "A Nativity-themed prayer: simplicity, humility, and peace.", category: "Feasts and Seasons", tags: ["nativity", "humility"], durations: [3, 5, 10, 15], structure_profile: "seasonal" },
  { id: "fs10", title: "Theotokos: Trust and Refuge", description: "A guided prayer seeking refuge and trust, with a Marian Orthodox tone.", category: "Feasts and Seasons", tags: ["theotokos", "trust"], durations: [3, 5, 10, 15], structure_profile: "seasonal" },

  { id: "sl01", title: "Sleep: Release the Day", description: "A gentle bedtime session: review the day, ask mercy, release control.", category: "Sleep", tags: ["sleep", "evening", "calm"], durations: [3, 5, 10, 15], structure_profile: "sleep" },
  { id: "sl02", title: "Sleep: Jesus Prayer Wind-Down", description: "Slow repetition to calm the mind and rest in God's mercy.", category: "Sleep", tags: ["sleep", "jesus-prayer"], durations: [3, 5, 10, 15], structure_profile: "sleep" },
  { id: "sl03", title: "Sleep: Peace in Thoughts", description: "A watchfulness-based sleep session: notice thoughts and let them pass.", category: "Sleep", tags: ["sleep", "watchfulness"], durations: [3, 5, 10, 15], structure_profile: "sleep" },
  { id: "sl04", title: "Sleep: Gratitude", description: "End with gratitude for small mercies; rest with a softened heart.", category: "Sleep", tags: ["sleep", "gratitude"], durations: [3, 5, 10, 15], structure_profile: "sleep" },
  { id: "sl05", title: "Sleep: Forgiveness", description: "A bedtime forgiveness practice: release others, ask mercy, rest.", category: "Sleep", tags: ["sleep", "forgiveness"], durations: [3, 5, 10, 15], structure_profile: "sleep" },
  { id: "sl06", title: "Sleep: For Anxiety", description: "A calm bedtime session for anxious nights: short prayer, slow return.", category: "Sleep", tags: ["sleep", "anxiety", "peace"], durations: [3, 5, 10, 15], structure_profile: "sleep" },
  { id: "sl07", title: "Sleep: For Fear", description: "A soft session to meet fear with trust and mercy.", category: "Sleep", tags: ["sleep", "fear", "trust"], durations: [3, 5, 10, 15], structure_profile: "sleep" },
  { id: "sl08", title: "Sleep: Psalm-Shaped Rest", description: "A psalm-themed bedtime prayer: protection, trust, and stillness.", category: "Sleep", tags: ["sleep", "psalms", "protection"], durations: [3, 5, 10, 15], structure_profile: "sleep" },
  { id: "sl09", title: "Sleep: Surrender", description: "Offer tomorrow to God: let go of planning and rest in mercy.", category: "Sleep", tags: ["sleep", "surrender"], durations: [3, 5, 10, 15], structure_profile: "sleep" },
  { id: "sl10", title: "Sleep: Quiet Silence", description: "A silence-heavy bedtime session with minimal guidance and slow return.", category: "Sleep", tags: ["sleep", "silence", "stillness"], durations: [3, 5, 10, 15], structure_profile: "sleep_silence_heavy" },
];

export const PLANS: Plan[] = [
  {
    id: "plan_beginner_7",
    title: "7 Days: Beginner Orthodox Prayer",
    days: 7,
    description: "A gentle first week: short morning and evening, plus simple guidance for attention and consistency.",
    tags: ["beginner", "habit"],
    daily_session_ids: ["bb01", "bb02", "bb03", "bb04", "bb05", "bb06", "bb07"],
    premium: false
  },
  {
    id: "plan_jesus_30",
    title: "30 Days: The Jesus Prayer",
    days: 30,
    description: "Daily guided Jesus Prayer in gradually deepening themes: attention, humility, peace, repentance, endurance.",
    tags: ["jesus-prayer", "habit"],
    daily_session_ids: [
      "jp01","jp02","jp03","jp04","jp05","jp06","jp07","jp08","jp09","jp10",
      "jp11","jp12","jp13","jp14","jp15","jp16","jp17","jp18","jp19","jp20",
      "jp21","jp22","jp23","jp24","jp25","jp01","jp02","jp03","jp04","jp05"
    ],
    premium: true
  },
  {
    id: "plan_lent_21",
    title: "21 Days: Great Lent Starter Journey",
    days: 21,
    description: "A practical on-ramp into Lent: watchfulness, repentance, mercy, forgiveness, steadiness.",
    tags: ["lent", "seasonal"],
    daily_session_ids: [
      "fs01","fs02","fs03","rh01","rh02","rh03","rh04",
      "ps01","ps02","ps03","ps04","ps05","ps06",
      "jp11","jp12","jp13","jp14","jp15",
      "bb12","bb13","bb14"
    ],
    premium: true
  },
  {
    id: "plan_sleep_10",
    title: "10 Nights: Peaceful Sleep",
    days: 10,
    description: "Evening calm: short prayer, release the day, Jesus Prayer, stillness.",
    tags: ["sleep", "evening"],
    daily_session_ids: ["sl01","sl02","sl03","sl04","sl05","sl06","sl07","sl08","sl09","sl10"],
    premium: true
  }
];

export const SESSION_STEPS = [
  { name: "Settle", description: "Quiet reverent grounding; invite stillness." },
  { name: "Invocation", description: "Short Orthodox invocation." },
  { name: "Guided Prayer", description: "Teaching and prompts with Orthodox framing." },
  { name: "Silence", description: "Timed Jesus Prayer or quiet." },
  { name: "Closing", description: "Short doxology." },
];

export function getSessionById(id: string): Session | undefined {
  return SESSIONS.find(s => s.id === id);
}

export function getSessionsByCategory(category: string): Session[] {
  return SESSIONS.filter(s => s.category === category);
}

export function getSleepSessions(): Session[] {
  return SESSIONS.filter(s => s.category === "Sleep");
}

export function searchSessions(query: string): Session[] {
  const lower = query.toLowerCase();
  return SESSIONS.filter(s =>
    s.title.toLowerCase().includes(lower) ||
    s.description.toLowerCase().includes(lower) ||
    s.tags.some(t => t.toLowerCase().includes(lower))
  );
}
