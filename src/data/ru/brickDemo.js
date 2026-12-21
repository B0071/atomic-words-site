// The word, its pronunciation, collocation, example and answer options stay
// in English; the meaning and the recall prompt are translated.

export const brickDemoWords = [
  {
    word: "mitigate",
    ipa: "/ˈmɪt.ɪ.ɡeɪt/",
    pos: "глагол",
    meaning: "Смягчать, делать что-то вредное, неприятное или плохое менее серьёзным.",
    collocation: "mitigate the risk",
    example: "We added a staging check to mitigate the risk of downtime.",
    prompt: "Вы хотите сказать, что команда снизила риск задержки в проекте. Какой глагол подходит?",
    options: ["mitigate", "concoct", "procrastinate"],
    answer: "mitigate"
  },
  {
    word: "bottleneck",
    ipa: "/ˈbɒt.l̩.nek/",
    pos: "существительное",
    meaning: "Узкое место, из-за которого тормозит вся система.",
    collocation: "clear a bottleneck",
    example: "Manual approval steps became the main bottleneck last sprint.",
    prompt: "Один медленный этап проверки задерживает каждый релиз. Как это назвать?",
    options: ["bottleneck", "windfall", "detour"],
    answer: "bottleneck"
  },
  {
    word: "nuanced",
    ipa: "/ˈnjuː.ɑːnst/",
    pos: "прилагательное",
    meaning: "С тонкими различиями, а не чёрно-белыми крайностями.",
    collocation: "a nuanced view",
    example: "Her feedback offered a nuanced view of the trade-off.",
    prompt: "Какое слово описывает аргумент, учитывающий тонкие различия?",
    options: ["nuanced", "brittle", "redundant"],
    answer: "nuanced"
  }
]
