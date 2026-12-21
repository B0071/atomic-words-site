// Starting state of the Idea Board and the comparison tracker.
// category and status are keys; their labels are in the interface strings
// (board.categories, board.statuses, compareForm.statuses).

export const ideaBoard = [
  { id: "i1", title: "Browser extension capture", category: "feature", votes: 84, status: "planned", created: 1, voted: false },
  { id: "i2", title: "Kindle highlights import", category: "integration", votes: 63, status: "review", created: 2, voted: false },
  { id: "i3", title: "Pronunciation recording drills", category: "minigame", votes: 91, status: "building", created: 3, voted: false },
  { id: "i4", title: "Dark-mode Wall view", category: "design", votes: 47, status: "shipped", created: 4, voted: false },
  { id: "i5", title: "Team/school space for tutors", category: "feature", votes: 39, status: "review", created: 5, voted: false },
  { id: "i6", title: "Offline mode", category: "feature", votes: 112, status: "planned", created: 6, voted: false },
  { id: "i7", title: "Uzbek/Russian interface", category: "design", votes: 54, status: "shipped", created: 7, voted: false },
  { id: "i8", title: "Anki deck sync", category: "integration", votes: 76, status: "planned", created: 8, voted: false }
]

export const comparisonTracker = [
  { app: "Busuu", status: "published", requests: 42 },
  { app: "LingQ", status: "inProgress", requests: 37 },
  { app: "Vocabulary.com", status: "queued", requests: 29 },
  { app: "Clozemaster", status: "queued", requests: 24 }
]
