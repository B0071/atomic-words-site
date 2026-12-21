// Forgetting-curve milestones and the pace calculator's fixed intake.

export const fixedDailyBricks = 3

export const retentionMilestones = [
  { day: "D1", label: "Day 1", cram: 95, atomic: 95, note: "Freshly saved: both look high on Day 1, but cram lists haven't faced forgetting decay yet." },
  { day: "D3", label: "Day 3", cram: 45, atomic: 84, note: "By Day 3, unspaced cramming drops to 45%; spaced recall holds at 84%." },
  { day: "D7", label: "Day 7", cram: 25, atomic: 80, note: "By Day 7, most crammed words are fading (25%); Atomic Words stays in the 80–85% sweet spot." },
  { day: "D14", label: "Day 14", cram: 18, atomic: 84, note: "At Day 14, cram recall sits at 18% while scheduled reviews lift Atomic recall to 84%." },
  { day: "D30", label: "Day 30", cram: 11, atomic: 84, note: "By Day 30, crammed words are mostly gone (11%), while cemented bricks hold at 84%." }
]
