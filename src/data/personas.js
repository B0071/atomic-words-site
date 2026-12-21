// Composite learner personas.

export const personas = [
  {
    id: "dilnoza",
    name: "Dilnoza",
    age: 24,
    role: "IELTS candidate",
    tag: "Crammed 40/wk, froze on Part 2",
    level: "B2 → C1",
    plan: "Pro",
    stayPut: false,
    quote: "I know the word when I read it. In the exam, it disappears.",
    problems: [
      "Studies ~40 new words a week into a notebook without spaced return.",
      "Speaking stuck because she repeats 'good' and 'very important'.",
      "Panics under timed questions when recall takes too long."
    ],
    helps: [
      { feature: "Single Brick Capture", text: "Captures one clear word with a natural collocation instead of 40-word lists." },
      { feature: "Timed Recall Drills", text: "Practices quick spoken retrieval under light time pressure." },
      { feature: "Workload Forecast", text: "Balances review load so test week isn't an avalanche." }
    ],
    before: { saved: 400, used: 44, recall: 11, timeMin: 45 },
    after: { laid: 270, mature: 207, recall: 84, timeMin: 15 },
    result: "Stopped stalling on Part 2 answers.",
    notIdealIf: "Your test is next week; cramming is the right tool then."
  },
  {
    id: "marcus",
    name: "Marcus",
    age: 31,
    role: "Remote software engineer",
    tag: "Fine in writing, 'big problem' on calls",
    level: "B2",
    plan: "Pro",
    stayPut: false,
    quote: "In writing I'm fine. On calls I say 'big problem' for everything.",
    problems: [
      "Saves words from articles into a notes app and never reviews them.",
      "Freezes in live meetings when trying to explain trade-offs.",
      "Defaults to basic words under conversational pressure."
    ],
    helps: [
      { feature: "Single Brick Capture", text: "12-second capture from technical reading without heavy formatting." },
      { feature: "Workload Forecast", text: "Fits spaced review into predictable 10-minute slots." },
      { feature: "Word-Family Unlocks", text: "Unlocks related forms after mastery for flexible phrasing." }
    ],
    before: { saved: 120, used: 18, recall: 18, timeMin: 25 },
    after: { laid: 180, mature: 138, recall: 81, timeMin: 10 },
    result: "Used 'mitigate' and 'bottleneck' in a live standup.",
    notIdealIf: "You rarely need to speak English at work."
  },
  {
    id: "aylin",
    name: "Aylin",
    age: 20,
    role: "University student",
    tag: "Same 20 words in every essay",
    level: "B2",
    plan: "Pro (student pricing)",
    stayPut: false,
    quote: "My essays use the same twenty words. My professor noticed.",
    problems: [
      "Highlights academic word lists and never revisits them.",
      "Repetitive phrasing across coursework drafts.",
      "No structured feedback on whether academic terms stick."
    ],
    helps: [
      { feature: "Atomic Essays", text: "150-word micro-essays with collocation feedback." },
      { feature: "Health X-Ray", text: "CEFR Level Coverage X-Ray highlights unfinished tiers." },
      { feature: "Workload Forecast", text: "Review-debt alerts prevent pre-deadline pileups." }
    ],
    before: { saved: 600, used: 52, recall: 15, timeMin: 35 },
    after: { laid: 360, mature: 276, recall: 82, timeMin: 15 },
    result: "Essay vocabulary range visibly wider.",
    notIdealIf: "You only need a one-off vocabulary list for a single assignment."
  },
  {
    id: "kenji",
    name: "Kenji",
    age: 38,
    role: "Anki veteran, burnout backlog",
    tag: "4,000 cards, 1,100 due, burned out",
    level: "C1",
    plan: "Pro",
    stayPut: false,
    quote: "I had 4,000 cards and 1,100 due. I quit twice.",
    problems: [
      "Review avalanche of 1,100 overdue cards triggers avoidance.",
      "Card formatting and tweaking eats hours.",
      "No clear signal on which words actually carry weight."
    ],
    helps: [
      { feature: "Import Concierge", text: "Brought only the 300 hardest words, paced at ~4.3/day over 90 days." },
      { feature: "Workload Forecast", text: "Keeps daily due cards under a 40/day ceiling." },
      { feature: "Health X-Ray", text: "Tracks mature vs. overdue cards without spreadsheet guesswork." }
    ],
    before: { saved: 4000, used: 320, recall: 19, timeMin: 50 },
    after: { laid: 390, mature: 327, recall: 86, timeMin: 12 },
    result: "Backlog gone. Reviews feel finishable.",
    notIdealIf: "Your Anki setup already works and you review it daily."
  },
  {
    id: "sofia",
    name: "Sofia",
    age: 27,
    role: "Duolingo plateau",
    tag: "400-day streak, still stuck on nuance",
    level: "B2",
    plan: "Pro",
    stayPut: false,
    quote: "400-day streak and I still can't say one nuanced thing in a meeting.",
    problems: [
      "Streak-driven practice revolves around short, familiar sentences.",
      "Low C1 vocabulary depth for workplace nuance.",
      "Struggles to express measured disagreement smoothly."
    ],
    helps: [
      { feature: "Single Brick Capture", text: "Builds C1 bricks paired with one high-frequency collocation each." },
      { feature: "Timed Recall Drills", text: "Spoken prompts train real-time sentence construction." },
      { feature: "Word-Family Unlocks", text: "Expands precision once core bricks are cemented." }
    ],
    before: { saved: 90, used: 9, recall: 20, timeMin: 20 },
    after: { laid: 270, mature: 207, recall: 83, timeMin: 15 },
    result: "Expressed a nuanced disagreement in English, calmly.",
    notIdealIf: "You're below B1 and need structured grammar lessons."
  },
  {
    id: "ravi",
    name: "Ravi",
    age: 35,
    role: "Nurse relocating abroad",
    tag: "Needs calm, exact handover phrasing",
    level: "B2",
    plan: "Pro",
    stayPut: false,
    quote: "In a handover, one wrong word can mean a wrong action.",
    problems: [
      "Printed phrase sheets don't stick long enough.",
      "Anxiety around being misheard or misunderstood.",
      "Needs dependable everyday workplace phrasing."
    ],
    helps: [
      { feature: "Single Brick Capture", text: "Focuses on clear workplace collocations one brick at a time." },
      { feature: "Timed Recall Drills", text: "Practises calm recall for handover-style updates." },
      { feature: "Health X-Ray", text: "Shows exact recall stability before moving to new terms." }
    ],
    before: { saved: 150, used: 21, recall: 14, timeMin: 30 },
    after: { laid: 270, mature: 207, recall: 84, timeMin: 15 },
    result: "Fewer pauses when explaining patient updates.",
    notIdealIf: "You need certified medical-terminology training."
  },
  {
    id: "lena",
    name: "Lena",
    age: 29,
    role: "Custom Anki system that already works",
    tag: "STAY PUT — ~90% recall, speaks daily",
    level: "C1",
    plan: "Stay put",
    stayPut: true,
    quote: "I do my Anki every day. I use the new words at work.",
    problems: [
      "No broken habit: reviews daily and uses target words in real speech.",
      "Already holds ~90% retention on her custom setup.",
      "Switching tools would cost time without fixing a real problem."
    ],
    helps: [
      { feature: "Health X-Ray", text: "If you ever want a second diagnostic view, keep your current workflow first." },
      { feature: "Word-Family Unlocks", text: "Optional inspiration later—never a reason to break a working routine." },
      { feature: "Workload Forecast", text: "Only useful if your current queue starts piling up." }
    ],
    before: null,
    after: null,
    result: "Keep your method. Seriously.",
    notIdealIf: "You already have a steady system that gets words into real speech."
  }
]
