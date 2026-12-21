// Composite learner personas. Figures match ../personas.js.

export const personas = [
  {
    id: "dilnoza",
    name: "Dilnoza",
    age: 24,
    role: "IELTS topshiruvchi",
    tag: "Haftasiga 40 ta yodlab, Part 2 da qotib qoldi",
    level: "B2 → C1",
    plan: "Pro",
    stayPut: false,
    quote: "Oʻqiganimda soʻzni bilaman. Imtihonda esa u yoʻqoladi.",
    problems: [
      "Haftasiga ~40 ta soʻz yodlaydi. Takrorlamaydi.",
      "'good' va 'very important'ni takrorlayveradi.",
      "Vaqt cheklangan savolda soʻz topolmay qotib qoladi."
    ],
    helps: [
      { feature: "Bitta gʻisht saqlash", text: "Bitta soʻz va uning tabiiy jufti. 40 talik roʻyxatlarsiz." },
      { feature: "Vaqtli eslash mashqlari", text: "Yengil vaqt bosimi ostida tez ogʻzaki eslash." },
      { feature: "Yuklama prognozi", text: "Takrorlashni taqsimlaydi, imtihon haftasi tinch oʻtadi." }
    ],
    before: { saved: 400, used: 44, recall: 11, timeMin: 45 },
    after: { laid: 270, mature: 207, recall: 84, timeMin: 15 },
    result: "Part 2 javoblarida toʻxtab qolmaydigan boʻldi.",
    notIdealIf: "Imtihoningiz keyingi haftada. Unda bosib yodlash toʻgʻri tanlov."
  },
  {
    id: "marcus",
    name: "Marcus",
    age: 31,
    role: "Masofaviy dasturchi",
    tag: "Yozishda yaxshi, qoʻngʻiroqlarda 'big problem'",
    level: "B2",
    plan: "Pro",
    stayPut: false,
    quote: "Yozishda yaxshiman. Qoʻngʻiroqlarda esa hamma narsaga 'big problem' deyman.",
    problems: [
      "Maqolalardan soʻz saqlaydi. Takrorlamaydi.",
      "Yigʻilishlarda murosani tushuntirishda qotib qoladi.",
      "Bosim ostida oddiy soʻzlarga qaytadi."
    ],
    helps: [
      { feature: "Bitta gʻisht saqlash", text: "Texnik matndan soʻzni 12 soniyada saqlang." },
      { feature: "Yuklama prognozi", text: "Takrorlash barqaror 10 daqiqalik vaqtga sigʻadi." },
      { feature: "Soʻz oilalari", text: "Soʻz oʻzlashtirilgach, uning shakllari ochiladi." }
    ],
    before: { saved: 120, used: 18, recall: 18, timeMin: 25 },
    after: { laid: 180, mature: 138, recall: 81, timeMin: 10 },
    result: "Jonli standupda 'mitigate' va 'bottleneck' ni ishlatdi.",
    notIdealIf: "Ishda ingliz tilida kamdan-kam gapirasiz."
  },
  {
    id: "aylin",
    name: "Aylin",
    age: 20,
    role: "Universitet talabasi",
    tag: "Har bir inshoda oʻsha 20 ta soʻz",
    level: "B2",
    plan: "Pro (talaba narxi)",
    stayPut: false,
    quote: "Insholarimda oʻsha yigirmata soʻz. Professorim buni payqadi.",
    problems: [
      "Akademik soʻzlar roʻyxatini belgilaydi. Qaytib koʻrmaydi.",
      "Har bir qoralamada bir xil iboralar.",
      "Qaysi atamalar esda qolayotganini bilmaydi."
    ],
    helps: [
      { feature: "Atomic Essays", text: "150 soʻzlik mini insholar, soʻz juftlari boʻyicha izoh bilan." },
      { feature: "Health X-Ray", text: "Qaysi CEFR darajalari tugallanmaganini koʻrsatadi." },
      { feature: "Yuklama prognozi", text: "Muddat oldidan takrorlash toʻplanib qolsa, ogohlantiradi." }
    ],
    before: { saved: 600, used: 52, recall: 15, timeMin: 35 },
    after: { laid: 360, mature: 276, recall: 82, timeMin: 15 },
    result: "Insholaridagi soʻz boyligi sezilarli kengaydi.",
    notIdealIf: "Sizga bitta topshiriq uchun soʻzlar roʻyxati kerak, xolos."
  },
  {
    id: "kenji",
    name: "Kenji",
    age: 38,
    role: "Anki faxriysi, takrorlar koʻchkisidan charchagan",
    tag: "4 000 kartochka, 1 100 tasi navbatda, charchagan",
    level: "C1",
    plan: "Pro",
    stayPut: false,
    quote: "4 000 ta kartochkam bor edi, 1 100 tasi navbatda. Ikki marta tashlab ketdim.",
    problems: [
      "1 100 ta kartochka muddati oʻtgan. Ilovani ochmay qoʻydi.",
      "Kartochkalarni bezashga soatlab vaqt ketadi.",
      "Qaysi soʻzlar muhimligi nomaʼlum."
    ],
    helps: [
      { feature: "Import konsyerji", text: "Faqat eng qiyin 300 ta soʻzini koʻchirdi: 90 kun davomida kuniga ~4 ta." },
      { feature: "Yuklama prognozi", text: "Kunlik takrorlashni 40 tadan oshirmaydi." },
      { feature: "Health X-Ray", text: "Yetilgan va muddati oʻtgan soʻzlarni koʻrsatadi. Jadvalsiz." }
    ],
    before: { saved: 4000, used: 320, recall: 19, timeMin: 50 },
    after: { laid: 390, mature: 327, recall: 86, timeMin: 12 },
    result: "Qarz yoʻqoldi. Takrorlarni tugatsa boʻladi.",
    notIdealIf: "Anki tizimingiz ishlayapti va har kuni takrorlaysiz."
  },
  {
    id: "sofia",
    name: "Sofia",
    age: 27,
    role: "Duolingo platosi",
    tag: "400 kunlik streak, nozik fikrlarda hamon qiynaladi",
    level: "B2",
    plan: "Pro",
    stayPut: false,
    quote: "400 kunlik streak, lekin uchrashuvda hamon bitta nozik fikr ayta olmayman.",
    problems: [
      "Streak uchun qisqa, tanish gaplar atrofida aylanadi.",
      "Ishdagi nozik farqlar uchun C1 soʻzlari yetmaydi.",
      "Xotirjam va ravon eʼtiroz bildirish qiyin."
    ],
    helps: [
      { feature: "Bitta gʻisht saqlash", text: "C1 soʻzlari, har biri bitta koʻp ishlatiladigan jufti bilan." },
      { feature: "Vaqtli eslash mashqlari", text: "Ogʻzaki topshiriqlar gapni jonli tuzishni mashq qildiradi." },
      { feature: "Soʻz oilalari", text: "Asosiy soʻzlar mustahkamlangach, aniqlik qoʻshadi." }
    ],
    before: { saved: 90, used: 9, recall: 20, timeMin: 20 },
    after: { laid: 270, mature: 207, recall: 83, timeMin: 15 },
    result: "Ingliz tilida nozik norozilikni xotirjam bildirdi.",
    notIdealIf: "Darajangiz B1 dan past, avval grammatika kerak."
  },
  {
    id: "ravi",
    name: "Ravi",
    age: 35,
    role: "Chet elga koʻchayotgan hamshira",
    tag: "Navbat topshirishda xotirjam, aniq iboralar kerak",
    level: "B2",
    plan: "Pro",
    stayPut: false,
    quote: "Navbat topshirishda bitta notoʻgʻri soʻz notoʻgʻri harakatga olib kelishi mumkin.",
    problems: [
      "Bosma iboralar tez unutiladi.",
      "Notoʻgʻri eshitilishdan xavotirda.",
      "Har kungi ishonchli ish iboralari kerak."
    ],
    helps: [
      { feature: "Bitta gʻisht saqlash", text: "Aniq ish soʻz juftlari, bittadan." },
      { feature: "Vaqtli eslash mashqlari", text: "Smena topshirish uchun xotirjam eslashni mashq qiladi." },
      { feature: "Health X-Ray", text: "Yangisini qoʻshishdan oldin soʻz mustahkamligini koʻrsatadi." }
    ],
    before: { saved: 150, used: 21, recall: 14, timeMin: 30 },
    after: { laid: 270, mature: 207, recall: 84, timeMin: 15 },
    result: "Bemor haqida maʼlumot berishda kamroq toʻxtaydi.",
    notIdealIf: "Sizga sertifikatlangan tibbiy terminologiya kursi kerak."
  },
  {
    id: "lena",
    name: "Lena",
    age: 29,
    role: "Allaqachon ishlayotgan shaxsiy Anki tizimi",
    tag: "USULINGIZDA QOLING — ~90% eslash, har kuni gapiradi",
    level: "C1",
    plan: "Usulida qoladi",
    stayPut: true,
    quote: "Ankini har kuni qilaman. Yangi soʻzlarni ishda ishlataman.",
    problems: [
      "Har kuni takrorlaydi va soʻzlarni ishda ishlatadi.",
      "Eslash darajasi allaqachon ~90%.",
      "Almashtirish vaqt oladi va hech narsani tuzatmaydi."
    ],
    helps: [
      { feature: "Health X-Ray", text: "Ikkinchi nuqtai nazar kerakmi? Avval oʻz jarayoningizni saqlang." },
      { feature: "Soʻz oilalari", text: "Keyinroq, gʻoya uchun. Ishlayotgan odatni buzishga sabab emas." },
      { feature: "Yuklama prognozi", text: "Navbat oʻsa boshlasagina foydali." }
    ],
    before: null,
    after: null,
    result: "Usulingizda qoling. Jiddiy.",
    notIdealIf: "Sizda soʻzlarni real nutqqa olib chiqadigan barqaror tizim allaqachon bor."
  }
]
