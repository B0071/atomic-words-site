// Migration guides and Essays & Drills extensions.

export const migrationGuides = [
  { app: "Anki (.apkg)", time: "~3 min export", steps: "Export deck as .apkg or notes as text, then upload via Import Concierge." },
  { app: "Quizlet", time: "~2 min export", steps: "Export your set with custom separator and submit via Import my words." },
  { app: "Memrise", time: "~3 min prep", steps: "Copy your saved terms or course list and select only difficult words." },
  { app: "Docs / Excel", time: "~2 min CSV", steps: "Match the 3-column CSV template (word, collocation, note) or use Concierge." },
  { app: "Paper Notebook", time: "~5 min photo", steps: "Snap clear pages of the words you missed most and send via Import Concierge." }
]

export const essaysDrills = [
  { title: "Atomic Essays", tag: "Pro", desc: "Write 150-word micro-essays using your active bricks and check natural collocation fit." },
  { title: "Atomic Drills", tag: "Believer: unlimited", desc: "Timed spoken prompts that force retrieval of target bricks under conversational pressure." },
  { title: "Collocation Stress-Test", tag: "Pro", desc: "Spot unnatural word pairings before they show up in writing or interviews." },
  { title: "Voice Shadowing Loop", tag: "Coming soon", desc: "Compare your spoken brick cadence against natural delivery." }
]
