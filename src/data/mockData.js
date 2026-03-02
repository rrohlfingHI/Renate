// ================================================
//  ON TRACK — Mock Data
// ================================================

// Helper: generate date strings relative to today
const daysAgo = (n) => {
  const d = new Date()
  d.setDate(d.getDate() - n)
  return d.toISOString().split('T')[0]
}

const hoursAgo = (h) => new Date(Date.now() - h * 60 * 60 * 1000).toISOString()

// ---- USERS ----
export const users = {
  students: [
    {
      id: 's1',
      name: 'Alex Chen',
      firstName: 'Alex',
      age: 16,
      grade: '11th Grade',
      avatar: 'AC',
      coachId: 'c1',
      onboarded: true,
      focusAreas: ['Getting Started', 'Managing Distractions', 'Long-term Projects'],
      streak: 7,
      totalCheckIns: 28,
      joinDate: '2024-01-15',
    },
    {
      id: 's2',
      name: 'Jordan Rivera',
      firstName: 'Jordan',
      age: 15,
      grade: '10th Grade',
      avatar: 'JR',
      coachId: 'c1',
      onboarded: true,
      focusAreas: ['Organization', 'Time Management'],
      streak: 3,
      totalCheckIns: 14,
      joinDate: '2024-02-01',
    },
    {
      id: 's3',
      name: 'Sam Patel',
      firstName: 'Sam',
      age: 17,
      grade: '12th Grade',
      avatar: 'SP',
      coachId: 'c2',
      onboarded: false,
      focusAreas: [],
      streak: 0,
      totalCheckIns: 0,
      joinDate: '2024-03-01',
    },
  ],
  coaches: [
    {
      id: 'c1',
      name: 'Maria Santos',
      firstName: 'Maria',
      avatar: 'MS',
      studentIds: ['s1', 's2'],
      bio: 'Executive function coach with 5+ years supporting teens in building focus, organization, and study habits.',
      specialties: ['Time Management', 'Study Skills', 'Reducing Overwhelm'],
    },
    {
      id: 'c2',
      name: 'David Kim',
      firstName: 'David',
      avatar: 'DK',
      studentIds: ['s3'],
      bio: 'Focus coach specializing in helping high schoolers build routines that actually stick.',
      specialties: ['Focus', 'Organization', 'Goal Setting'],
    },
  ],
  admin: {
    id: 'a1',
    name: 'Admin',
    firstName: 'Admin',
    avatar: 'AD',
    role: 'admin',
  },
}

// ---- TOOL LIBRARY ----
export const tools = [
  {
    id: 't1',
    title: 'Pomodoro Focus',
    category: 'Focus',
    duration: '25–30 min',
    emoji: '🍅',
    color: '#EF4444',
    colorLight: '#FEE2E2',
    description: 'Work in focused 25-minute bursts with 5-minute breaks. Perfect for getting through big assignments without burning out.',
    why: "Time boundaries make tasks feel less overwhelming and help your brain stay sharp across a whole study session.",
    steps: [
      'Pick ONE task to work on',
      'Set a timer for 25 minutes',
      'Work only on that task — no phone, no tab-switching',
      'When the timer goes off, take a real 5-minute break',
      'After 4 rounds, reward yourself with a longer break',
    ],
  },
  {
    id: 't2',
    title: 'Brain Dump',
    category: 'Organization',
    duration: '10 min',
    emoji: '🧠',
    color: '#6366F1',
    colorLight: '#EEF2FF',
    description: 'Get everything swirling in your head out onto paper — assignments, worries, ideas, all of it.',
    why: "Your brain can't focus well when it's trying to hold too many things at once. Emptying it out frees up mental space.",
    steps: [
      'Grab paper or open a notes app',
      'Set a timer for 5 minutes',
      'Write EVERYTHING you\'re thinking about — school, life, random stuff',
      "Don't judge or organize yet — just get it all out",
      'Now look at the list and circle the 3 most urgent things',
      'Those 3 things become your focus for today',
    ],
  },
  {
    id: 't3',
    title: 'The Big 3',
    category: 'Planning',
    duration: '5 min',
    emoji: '✅',
    color: '#10B981',
    colorLight: '#D1FAE5',
    description: 'Each day, pick only 3 things that MUST get done. Everything else is a bonus.',
    why: "Trying to do everything usually leads to doing nothing. Three focused wins beat a long list of half-done tasks.",
    steps: [
      'Look at your homework list or upcoming deadlines',
      "Ask yourself: 'If I could only finish 3 things today, what would they be?'",
      'Write those 3 things somewhere visible',
      'Start with the one that feels hardest or most urgent',
      'Cross them off as you go — celebrate each one!',
    ],
  },
  {
    id: 't4',
    title: 'Task Chunking',
    category: 'Planning',
    duration: '10 min',
    emoji: '🧩',
    color: '#F59E0B',
    colorLight: '#FEF3C7',
    description: 'Break any big assignment into small, specific steps so you always know exactly what to do next.',
    why: "Big tasks are scary because they're vague. Tiny steps are easy to start because they're concrete and clear.",
    steps: [
      "Write down the big task (e.g., 'Write history essay')",
      "Ask: 'What's the very first small thing I need to do?'",
      'Break it into 8–12 tiny steps (research, outline, intro, each body paragraph...)',
      'Estimate how long each step takes',
      'Schedule specific steps into your calendar or planner',
      'Start with step 1 — just step 1',
    ],
  },
  {
    id: 't5',
    title: 'Mindful Minute',
    category: 'Reset',
    duration: '1–3 min',
    emoji: '🌬️',
    color: '#0D9488',
    colorLight: '#CCFBF1',
    description: 'A quick breathing reset for when you feel overwhelmed, stuck, or scattered.',
    why: "Slow breathing activates your calm system and helps your thinking brain come back online when stress takes over.",
    steps: [
      'Sit comfortably and soften your gaze or close your eyes',
      'Breathe in slowly for 4 counts',
      'Hold for 4 counts',
      'Breathe out slowly for 6 counts',
      'Repeat 3–5 times',
      'Open your eyes and notice how you feel',
    ],
  },
  {
    id: 't6',
    title: 'Environment Audit',
    category: 'Focus',
    duration: '5 min',
    emoji: '🎯',
    color: '#8B5CF6',
    colorLight: '#EDE9FE',
    description: 'Set up your study space so it works with your brain, not against it.',
    why: "Your environment has a huge impact on your focus. A few small changes can dramatically reduce distractions.",
    steps: [
      'Put your phone in another room (or use Do Not Disturb + face-down)',
      'Clear your desk of anything not related to the task',
      'Get water and a snack so you won\'t need to get up',
      'Tell anyone nearby you\'re in focus mode',
      'Put on study music, white noise, or silence — whatever works for you',
      "Now you're set — start your timer",
    ],
  },
  {
    id: 't7',
    title: 'Just 2 Minutes',
    category: 'Getting Started',
    duration: '2 min+',
    emoji: '🚀',
    color: '#EC4899',
    colorLight: '#FCE7F3',
    description: "Trick your brain into starting by committing to just 2 minutes on the task you've been avoiding.",
    why: "Starting is the hardest part. Once you begin, momentum usually takes over.",
    steps: [
      "Pick the task you've been putting off the most",
      "Tell yourself: 'I only have to do this for 2 minutes'",
      'Set a timer for 2 minutes',
      'Begin — even if it feels imperfect or slow',
      'When the timer goes off, choose: stop or keep going?',
      "(Spoiler: you'll usually want to keep going)",
    ],
  },
  {
    id: 't8',
    title: 'Weekly Reset',
    category: 'Planning',
    duration: '15 min',
    emoji: '📅',
    color: '#0EA5E9',
    colorLight: '#E0F2FE',
    description: 'A weekly planning ritual to set yourself up for a less stressful week.',
    why: "Spending 15 minutes planning can prevent hours of stress and last-minute scrambling.",
    steps: [
      "Review what's coming up this week — tests, papers, events",
      'Check in on your goals — any progress to celebrate?',
      'List your Top 3 priorities for the whole week',
      'Block study time in your planner for the big stuff',
      'Prep anything you need (bag packed, materials ready)',
      "You're set — now go enjoy your weekend",
    ],
  },
]

// ---- CHECK-INS ----
export const checkIns = {
  s1: [
    {
      id: 'ci-s1-1',
      date: daysAgo(0),
      mood: 'good',
      moodEmoji: '🙂',
      moodLabel: 'Good',
      energy: 4,
      priority: 'Finish AP History essay outline',
      win: 'Completed all my math homework without procrastinating',
      note: 'Feeling pretty good today. Worried about the essay but I have a plan now.',
      flagged: false,
    },
    {
      id: 'ci-s1-2',
      date: daysAgo(1),
      mood: 'overwhelmed',
      moodEmoji: '😫',
      moodLabel: 'Overwhelmed',
      energy: 2,
      priority: 'Study for chem test',
      win: 'Made it to school on time',
      note: "I have 3 tests this week and I don't know how I'm going to get through all of it.",
      flagged: true,
    },
    {
      id: 'ci-s1-3',
      date: daysAgo(2),
      mood: 'okay',
      moodEmoji: '😐',
      moodLabel: 'Okay',
      energy: 3,
      priority: 'Finish lab report',
      win: 'Did my brain dump and feel more organized',
      note: '',
      flagged: false,
    },
    {
      id: 'ci-s1-4',
      date: daysAgo(3),
      mood: 'great',
      moodEmoji: '😄',
      moodLabel: 'Great',
      energy: 5,
      priority: 'Start college essay brainstorm',
      win: 'Got 4 pomodoros done on my history project!',
      note: 'Really productive day. The Pomodoro technique is actually helping so much.',
      flagged: false,
    },
    {
      id: 'ci-s1-5',
      date: daysAgo(4),
      mood: 'stressed',
      moodEmoji: '😕',
      moodLabel: 'Stressed',
      energy: 2,
      priority: 'Review notes from class',
      win: 'Did my morning routine without being reminded',
      note: "Didn't sleep great. Hard to focus today.",
      flagged: false,
    },
    {
      id: 'ci-s1-6',
      date: daysAgo(5),
      mood: 'good',
      moodEmoji: '🙂',
      moodLabel: 'Good',
      energy: 4,
      priority: 'Work on science project',
      win: 'Had a really helpful conversation with my coach',
      note: '',
      flagged: false,
    },
    {
      id: 'ci-s1-7',
      date: daysAgo(6),
      mood: 'great',
      moodEmoji: '😄',
      moodLabel: 'Great',
      energy: 5,
      priority: 'Review for quiz',
      win: 'Used task chunking for my big project — it actually works!',
      note: 'Feeling really proud of sticking with my habits this week.',
      flagged: false,
    },
  ],
  s2: [
    {
      id: 'ci-s2-1',
      date: daysAgo(0),
      mood: 'stressed',
      moodEmoji: '😕',
      moodLabel: 'Stressed',
      energy: 2,
      priority: 'Organize my binder',
      win: 'Turned in homework on time',
      note: 'Having trouble keeping track of everything.',
      flagged: false,
    },
    {
      id: 'ci-s2-2',
      date: daysAgo(1),
      mood: 'overwhelmed',
      moodEmoji: '😫',
      moodLabel: 'Overwhelmed',
      energy: 1,
      priority: 'Figure out what assignments I owe',
      win: 'Got to school',
      note: "I feel like I'm behind in everything and I don't know where to start.",
      flagged: true,
    },
    {
      id: 'ci-s2-3',
      date: daysAgo(2),
      mood: 'okay',
      moodEmoji: '😐',
      moodLabel: 'Okay',
      energy: 3,
      priority: 'Do homework right after school',
      win: 'Used my planner today for the first time',
      note: '',
      flagged: false,
    },
  ],
  s3: [],
}

// ---- HABITS ----
export const habits = {
  s1: {
    categories: [
      {
        name: 'Morning Routine',
        emoji: '☀️',
        items: [
          { id: 'h-s1-1', text: 'Pack bag the night before', streak: 5, completedDays: ['0', '1', '2', '3', '4', '6'] },
          { id: 'h-s1-2', text: 'Review schedule in the morning', streak: 7, completedDays: ['0', '1', '2', '3', '4', '5', '6'] },
        ],
      },
      {
        name: 'Study Habits',
        emoji: '📚',
        items: [
          { id: 'h-s1-3', text: 'Phone in another room while studying', streak: 4, completedDays: ['0', '1', '2', '3'] },
          { id: 'h-s1-4', text: 'Use Pomodoro timer for homework', streak: 6, completedDays: ['0', '1', '2', '3', '4', '6'] },
          { id: 'h-s1-5', text: 'Write all assignments in planner', streak: 7, completedDays: ['0', '1', '2', '3', '4', '5', '6'] },
        ],
      },
      {
        name: 'Wind Down',
        emoji: '🌙',
        items: [
          { id: 'h-s1-6', text: "Plan tomorrow's tasks before bed", streak: 3, completedDays: ['0', '1', '2'] },
          { id: 'h-s1-7', text: 'Phone away by 9:30pm', streak: 2, completedDays: ['0', '1'] },
        ],
      },
    ],
  },
  s2: {
    categories: [
      {
        name: 'Organization',
        emoji: '🗂️',
        items: [
          { id: 'h-s2-1', text: 'Use color-coded folders for each class', streak: 2, completedDays: ['0', '1'] },
          { id: 'h-s2-2', text: 'Write ALL assignments in planner', streak: 3, completedDays: ['0', '1', '2'] },
        ],
      },
      {
        name: 'After School',
        emoji: '🏠',
        items: [
          { id: 'h-s2-3', text: 'Check assignment list when home', streak: 3, completedDays: ['0', '1', '2'] },
          { id: 'h-s2-4', text: 'Spend 10 minutes tidying workspace', streak: 1, completedDays: ['0'] },
        ],
      },
    ],
  },
  s3: { categories: [] },
}

// ---- GOALS ----
export const goals = {
  s1: {
    shortTerm: [
      { id: 'g-s1-1', text: 'Finish AP History essay outline', dueDate: daysAgo(-3), completed: false, category: 'School' },
      { id: 'g-s1-2', text: 'Study for Chem test using task chunking', dueDate: daysAgo(-5), completed: false, category: 'School' },
      { id: 'g-s1-3', text: 'Use Pomodoro for 3 days in a row', dueDate: daysAgo(-1), completed: true, category: 'Habit' },
    ],
    longTerm: [
      { id: 'g-s1-4', text: 'Maintain a 10+ day check-in streak', dueDate: daysAgo(-28), completed: false, category: 'Habit', progress: 70 },
      { id: 'g-s1-5', text: 'Finish college essay first draft', dueDate: daysAgo(-45), completed: false, category: 'School', progress: 15 },
      { id: 'g-s1-6', text: 'Build a solid study routine for AP exams', dueDate: daysAgo(-60), completed: false, category: 'School', progress: 35 },
    ],
  },
  s2: {
    shortTerm: [
      { id: 'g-s2-1', text: 'Organize my binder by Friday', dueDate: daysAgo(-4), completed: false, category: 'Organization' },
      { id: 'g-s2-2', text: 'Use planner every day this week', dueDate: daysAgo(-4), completed: false, category: 'Habit' },
    ],
    longTerm: [
      { id: 'g-s2-3', text: 'Turn in every homework assignment this month', dueDate: daysAgo(-28), completed: false, category: 'School', progress: 40 },
      { id: 'g-s2-4', text: 'Build a consistent after-school routine', dueDate: daysAgo(-45), completed: false, category: 'Habit', progress: 25 },
    ],
  },
  s3: { shortTerm: [], longTerm: [] },
}

// ---- MESSAGES ----
export const messages = {
  // Alex (s1) ↔ Coach Maria (c1)
  's1-c1': [
    {
      id: 'm-s1c1-1',
      senderId: 'c1',
      senderName: 'Maria',
      text: "Hey Alex! Great work this week — I saw your Thursday check-in. Sounds like the Pomodoro technique is really clicking for you! 🙌",
      timestamp: hoursAgo(72),
    },
    {
      id: 'm-s1c1-2',
      senderId: 's1',
      senderName: 'Alex',
      text: "Yeah it's actually been really helpful! I can't believe I've been trying to study for hours without breaks this whole time lol",
      timestamp: hoursAgo(71.5),
    },
    {
      id: 'm-s1c1-3',
      senderId: 'c1',
      senderName: 'Maria',
      text: "That's super common — our brains aren't built for marathon sessions. I noticed your check-in yesterday mentioned feeling overwhelmed. How are you doing today?",
      timestamp: hoursAgo(48),
    },
    {
      id: 'm-s1c1-4',
      senderId: 's1',
      senderName: 'Alex',
      text: "I'm doing a bit better. I made a list of everything due this week and it helped to see it all written out instead of just swirling around in my head.",
      timestamp: hoursAgo(47),
    },
    {
      id: 'm-s1c1-5',
      senderId: 'c1',
      senderName: 'Maria',
      text: "That's the Brain Dump in action! Really smart move. For the AP History essay — have you tried breaking it into smaller chunks? Might make it feel less daunting.",
      timestamp: hoursAgo(46),
    },
    {
      id: 'm-s1c1-6',
      senderId: 's1',
      senderName: 'Alex',
      text: "I haven't tried that yet for the essay. I'll check out the Task Chunking tool tonight!",
      timestamp: hoursAgo(24),
    },
    {
      id: 'm-s1c1-7',
      senderId: 'c1',
      senderName: 'Maria',
      text: "Perfect. Let me know how it goes! Our next session is Friday — come ready to share your progress. You're doing great, seriously. 💪",
      timestamp: hoursAgo(22),
    },
  ],
  // Jordan (s2) ↔ Coach Maria (c1)
  's2-c1': [
    {
      id: 'm-s2c1-1',
      senderId: 'c1',
      senderName: 'Maria',
      text: "Hi Jordan! I saw your check-in — feeling behind and not sure where to start is really tough. Can you tell me more about what feels most urgent right now?",
      timestamp: hoursAgo(26),
    },
    {
      id: 'm-s2c1-2',
      senderId: 's2',
      senderName: 'Jordan',
      text: "I think it's English. I have a paper due and I haven't started and I don't even know what it's supposed to be about",
      timestamp: hoursAgo(24),
    },
    {
      id: 'm-s2c1-3',
      senderId: 'c1',
      senderName: 'Maria',
      text: "Okay, that's a great place to start. Step one: can you find the assignment sheet, or message your teacher to clarify? Sometimes the assignment itself is less scary once you actually read it.",
      timestamp: hoursAgo(23),
    },
    {
      id: 'm-s2c1-4',
      senderId: 's2',
      senderName: 'Jordan',
      text: "I found the rubric. It's a 3-page literary analysis. Due Friday.",
      timestamp: hoursAgo(8),
    },
    {
      id: 'm-s2c1-5',
      senderId: 'c1',
      senderName: 'Maria',
      text: "Friday is totally doable! Try the Task Chunking tool and break the paper into small steps. Bring your list to our session tomorrow and we'll work through it together. You've got this!",
      timestamp: hoursAgo(7),
    },
  ],
  // Sam (s3) ↔ Coach David (c2) — empty, Sam is new
  's3-c2': [],
}

// ---- ONBOARDING QUIZ ----
export const onboardingQuestions = [
  {
    id: 'q1',
    question: "When you have homework to do, how easy is it to actually start?",
    options: [
      { value: 'hard', label: "Really hard — I put it off a lot" },
      { value: 'sometimes', label: "Sometimes I procrastinate, sometimes I don't" },
      { value: 'okay', label: "It's usually okay once I get going" },
      { value: 'easy', label: "Pretty easy — I just get started" },
    ],
    focusArea: 'Getting Started',
    flagValues: ['hard', 'sometimes'],
  },
  {
    id: 'q2',
    question: "How do you typically manage long-term projects (papers, big tests, etc.)?",
    options: [
      { value: 'crisis', label: "I usually end up doing them last minute" },
      { value: 'struggle', label: "I try to plan but it falls apart" },
      { value: 'okay', label: "I manage okay with some stress" },
      { value: 'solid', label: "I have a pretty solid system" },
    ],
    focusArea: 'Long-term Projects',
    flagValues: ['crisis', 'struggle'],
  },
  {
    id: 'q3',
    question: "How easy is it to stay focused when there are distractions around (phone, people, etc.)?",
    options: [
      { value: 'very-hard', label: "Really hard — I get pulled away constantly" },
      { value: 'hard', label: "Pretty hard, especially with my phone" },
      { value: 'okay', label: "I can manage with some effort" },
      { value: 'easy', label: "Pretty easy — distractions don't bother me much" },
    ],
    focusArea: 'Managing Distractions',
    flagValues: ['very-hard', 'hard'],
  },
  {
    id: 'q4',
    question: "How often do you lose track of assignments or forget due dates?",
    options: [
      { value: 'often', label: "Pretty often — I forget things regularly" },
      { value: 'sometimes', label: "Sometimes, especially for long-term stuff" },
      { value: 'rarely', label: "Rarely — I usually stay on top of it" },
      { value: 'never', label: "Almost never — I have a good system" },
    ],
    focusArea: 'Organization',
    flagValues: ['often', 'sometimes'],
  },
  {
    id: 'q5',
    question: "How do you feel about keeping your things (binder, notes, files) organized?",
    options: [
      { value: 'chaos', label: "Total chaos — I can never find anything" },
      { value: 'messy', label: "Kind of messy — it stresses me out" },
      { value: 'okay', label: "Okay, but it could be better" },
      { value: 'organized', label: "Pretty organized — I have a system" },
    ],
    focusArea: 'Organization',
    flagValues: ['chaos', 'messy'],
  },
  {
    id: 'q6',
    question: "When you sit down to study, how focused do you usually feel?",
    options: [
      { value: 'scattered', label: "Really scattered — my mind wanders constantly" },
      { value: 'distracted', label: "Often distracted — takes a while to get into it" },
      { value: 'decent', label: "Decent focus once I settle in" },
      { value: 'focused', label: "Pretty focused — I can get into a flow" },
    ],
    focusArea: 'Staying Focused',
    flagValues: ['scattered', 'distracted'],
  },
  {
    id: 'q7',
    question: "How often do you feel overwhelmed by everything you need to do?",
    options: [
      { value: 'very-often', label: "Very often — it feels like too much" },
      { value: 'sometimes', label: "Sometimes, especially around tests/deadlines" },
      { value: 'rarely', label: "Rarely — I usually feel on top of things" },
      { value: 'almost-never', label: "Almost never — I handle stress well" },
    ],
    focusArea: 'Managing Overwhelm',
    flagValues: ['very-often', 'sometimes'],
  },
  {
    id: 'q8',
    question: "How easy is it to manage your time between school, activities, and everything else?",
    options: [
      { value: 'very-hard', label: "Very hard — there's never enough time" },
      { value: 'hard', label: "Hard — I often feel behind" },
      { value: 'okay', label: "Okay — I make it work most of the time" },
      { value: 'good', label: "Good — I feel pretty in control of my schedule" },
    ],
    focusArea: 'Time Management',
    flagValues: ['very-hard', 'hard'],
  },
]
