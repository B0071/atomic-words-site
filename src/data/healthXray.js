// Vocabulary Health X-Ray cards.

export const xrayItems = [
  {
    id: "memory-stages",
    title: "01. Memory Stages",
    proOnly: false,
    question: "Are your words actually sticking, or just sitting in a graveyard?",
    purpose: "Separates unreviewed saves from Young and Mature (>21d) bricks so you stop mistaking 'saved' for 'known'.",
    legend: "filled: Mature (>21d) · hollow: New/Learning",
    sampleSummary: "400 sample words: 100 New, 50 Learning, 110 Young, 140 Mature (84% recall).",
    tooltip: "Mature bricks (>21 days) represent durable retention; New bricks need immediate first review."
  },
  {
    id: "daily-goal",
    title: "02. New Cards Per Day",
    proOnly: false,
    question: "Are you laying steady bricks or spiking on Sundays and vanishing on Wednesdays?",
    purpose: "Compares daily brick creation against a calm target so intake stays sustainable.",
    legend: "filled: Met goal · hollow: Below goal",
    sampleSummary: "Sample week: 58 bricks laid across 7 days (5/7 days on target).",
    tooltip: "Steady 2–4 bricks/day beats 30-word weekend binges."
  },
  {
    id: "saving-vs-reviewing",
    title: "03. Saving vs. Reviewing",
    proOnly: true,
    question: "Are you saving far more words than you actually review?",
    purpose: "Exposes the gap between new words added and scheduled reviews completed.",
    legend: "filled: Reviews done · hollow: Expected reviews",
    sampleSummary: "Sample month: 180 words saved, 420 reviews done (120 short of 540 expected).",
    tooltip: "Saving without reviewing turns lists into passive clutter."
  },
  {
    id: "retention-curve",
    title: "04. Retention Curve",
    proOnly: true,
    question: "Do you still remember words after days away—or lose them by week one?",
    purpose: "Plots recall across Day 1 to Day 30 against the 80–85% effort sweet spot.",
    legend: "filled: Atomic (84% at D30) · hollow: Cram (11% at D30)",
    sampleSummary: "Atomic recall: 95% D1, 84% D3, 80% D7, 84% D14, 84% D30.",
    tooltip: "80–85% recall keeps retrieval active without making every card a guess."
  },
  {
    id: "level-coverage",
    title: "05. Level Coverage (A1–C2)",
    proOnly: true,
    question: "Does your vocabulary match your actual speaking and exam target?",
    purpose: "Shows Mature vs. In-progress bricks across CEFR bands so you don't chase C2 words while B2 phrasing stalls.",
    legend: "filled: Mature bricks · hollow: In progress",
    sampleSummary: "Sample profile: strong B1/B2 base, 80 C1 words in progress.",
    tooltip: "Cementing B2/C1 collocations unlocks clearer speech faster than rare C2 trivia."
  },
  {
    id: "workload-forecast",
    title: "06. Workload Forecast",
    proOnly: true,
    question: "Is a 90-card review avalanche sneaking up on you next Tuesday?",
    purpose: "Projects upcoming due bricks over the next 7 days so you can smooth heavy days early.",
    legend: "filled: Due bricks · hollow: New cap buffer",
    sampleSummary: "Sample next 7 days: 24–42 due/day, peaking on Tue unless smoothed.",
    tooltip: "Spotting a spike early keeps daily sessions around 10–15 minutes."
  }
]
