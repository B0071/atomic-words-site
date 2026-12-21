// Starting state of the Idea Board and the comparison tracker.

export const ideaBoard = [
  { id: "i1", title: "Browser extension capture", category: "Feature", votes: 84, status: "Planned", created: 1, voted: false },
  { id: "i2", title: "Kindle highlights import", category: "Integration", votes: 63, status: "Under review", created: 2, voted: false },
  { id: "i3", title: "Pronunciation recording drills", category: "Mini-game", votes: 91, status: "Building", created: 3, voted: false },
  { id: "i4", title: "Dark-mode Wall view", category: "Design", votes: 47, status: "Shipped", created: 4, voted: false },
  { id: "i5", title: "Team/school space for tutors", category: "Feature", votes: 39, status: "Under review", created: 5, voted: false },
  { id: "i6", title: "Offline mode", category: "Feature", votes: 112, status: "Planned", created: 6, voted: false },
  { id: "i7", title: "Uzbek/Russian interface", category: "Design", votes: 54, status: "Under review", created: 7, voted: false },
  { id: "i8", title: "Anki deck sync", category: "Integration", votes: 76, status: "Planned", created: 8, voted: false }
]

export const comparisonTracker = [
  { app: "Busuu", status: "Published", requests: 42 },
  { app: "LingQ", status: "In progress", requests: 37 },
  { app: "Vocabulary.com", status: "Queued", requests: 29 },
  { app: "Clozemaster", status: "Queued", requests: 24 }
]
