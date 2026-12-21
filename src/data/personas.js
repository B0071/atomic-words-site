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
      "Learns ~40 words a week. Never reviews them.",
      "Repeats 'good' and 'very important'.",
      "Freezes when a timed question needs a word."
    ],
    helps: [
      { feature: "Single Brick Capture", text: "One word with its natural partner. No 40-word lists." },
      { feature: "Timed Recall Drills", text: "Quick spoken recall under light time pressure." },
      { feature: "Workload Forecast", text: "Spreads reviews so exam week stays calm." }
    ],
    before: { saved: 400, used: 44, recall: 11, timeMin: 45 },
    after: { laid: 270, mature: 207, recall: 84, timeMin: 15 },
    result: "Stopped stalling on Part 2 answers.",
    notIdealIf: "Your exam is next week. Then cramming is the right tool."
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
      "Saves words from articles. Never reviews them.",
      "Freezes when explaining trade-offs in meetings.",
      "Falls back to basic words under pressure."
    ],
    helps: [
      { feature: "Single Brick Capture", text: "Save a word from technical reading in 12 seconds." },
      { feature: "Workload Forecast", text: "Reviews fit into steady 10-minute slots." },
      { feature: "Word-Family Unlocks", text: "Related forms unlock once a word is mastered." }
    ],
    before: { saved: 120, used: 18, recall: 18, timeMin: 25 },
    after: { laid: 180, mature: 138, recall: 81, timeMin: 10 },
    result: "Used 'mitigate' and 'bottleneck' in a live standup.",
    notIdealIf: "You rarely speak English at work."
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
      "Highlights academic word lists. Never goes back.",
      "Uses the same phrases in every draft.",
      "Can't tell which terms are sticking."
    ],
    helps: [
      { feature: "Atomic Essays", text: "150-word mini essays with feedback on word pairs." },
      { feature: "Health X-Ray", text: "Shows which CEFR levels are still unfinished." },
      { feature: "Workload Forecast", text: "Warns before reviews pile up near a deadline." }
    ],
    before: { saved: 600, used: 52, recall: 15, timeMin: 35 },
    after: { laid: 360, mature: 276, recall: 82, timeMin: 15 },
    result: "Essay vocabulary range visibly wider.",
    notIdealIf: "You only need a word list for one assignment."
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
      "1,100 cards overdue. He stopped opening the app.",
      "Hours lost formatting and tweaking cards.",
      "No idea which words really matter."
    ],
    helps: [
      { feature: "Import Concierge", text: "Imported only his 300 hardest words: about 4 a day for 90 days." },
      { feature: "Workload Forecast", text: "Keeps daily reviews under 40." },
      { feature: "Health X-Ray", text: "Shows mature and overdue words. No spreadsheets." }
    ],
    before: { saved: 4000, used: 320, recall: 19, timeMin: 50 },
    after: { laid: 390, mature: 327, recall: 86, timeMin: 12 },
    result: "Backlog gone. Reviews feel finishable.",
    notIdealIf: "Your Anki setup works and you review every day."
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
      "Streak practice sticks to short, familiar sentences.",
      "Not enough C1 words for nuance at work.",
      "Finds it hard to disagree calmly and smoothly."
    ],
    helps: [
      { feature: "Single Brick Capture", text: "C1 words, each with one common word partner." },
      { feature: "Timed Recall Drills", text: "Spoken prompts train building sentences in real time." },
      { feature: "Word-Family Unlocks", text: "Adds precision once the core words are solid." }
    ],
    before: { saved: 90, used: 9, recall: 20, timeMin: 20 },
    after: { laid: 270, mature: 207, recall: 83, timeMin: 15 },
    result: "Expressed a nuanced disagreement in English, calmly.",
    notIdealIf: "You're below B1 and need grammar lessons first."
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
      "Printed phrase sheets fade fast.",
      "Worried about being misheard.",
      "Needs reliable everyday work phrases."
    ],
    helps: [
      { feature: "Single Brick Capture", text: "Clear workplace word pairs, one at a time." },
      { feature: "Timed Recall Drills", text: "Practises calm recall for handover updates." },
      { feature: "Health X-Ray", text: "Shows a word is stable before adding new ones." }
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
      "Reviews daily and uses her words at work.",
      "Already keeps ~90% recall.",
      "Switching would cost time and fix nothing."
    ],
    helps: [
      { feature: "Health X-Ray", text: "Want a second view? Keep your workflow first." },
      { feature: "Word-Family Unlocks", text: "Maybe later, for ideas. Never a reason to break a working routine." },
      { feature: "Workload Forecast", text: "Only useful if your queue starts piling up." }
    ],
    before: null,
    after: null,
    result: "Keep your method. Seriously.",
    notIdealIf: "You already have a steady system that gets words into real speech."
  }
]
