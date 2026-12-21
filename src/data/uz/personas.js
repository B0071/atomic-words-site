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
      "Haftasiga ~40 ta yangi soʻzni daftarga yozadi, lekin oraliqli takrorlamaydi.",
      "Nutqi toʻxtab qolgan, chunki 'good' va 'very important' ni takrorlayveradi.",
      "Eslash uzoq choʻzilganda vaqtli savollarda vahimaga tushadi."
    ],
    helps: [
      { feature: "Bitta gʻisht saqlash", text: "40 soʻzlik roʻyxatlar oʻrniga bitta aniq soʻzni tabiiy birikmasi bilan saqlaydi." },
      { feature: "Vaqtli eslash mashqlari", text: "Yengil vaqt bosimi ostida tez ogʻzaki eslashni mashq qiladi." },
      { feature: "Yuklama prognozi", text: "Takrorlar yuklamasini tekislaydi, imtihon haftasi koʻchkiga aylanmaydi." }
    ],
    before: { saved: 400, used: 44, recall: 11, timeMin: 45 },
    after: { laid: 270, mature: 207, recall: 84, timeMin: 15 },
    result: "Part 2 javoblarida toʻxtab qolmaydigan boʻldi.",
    notIdealIf: "Imtihoningiz keyingi haftada; unda bosib yodlash toʻgʻri vosita."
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
      "Maqolalardagi soʻzlarni qaydlar ilovasiga saqlaydi va hech qachon takrorlamaydi.",
      "Jonli uchrashuvlarda murosalarni tushuntirmoqchi boʻlganda qotib qoladi.",
      "Suhbat bosimi ostida oddiy soʻzlarga qaytadi."
    ],
    helps: [
      { feature: "Bitta gʻisht saqlash", text: "Texnik matnlardan ortiqcha formatlashsiz 12 soniyada saqlash." },
      { feature: "Yuklama prognozi", text: "Oraliqli takrorlarni oldindan maʼlum 10 daqiqalik vaqtlarga joylaydi." },
      { feature: "Soʻz oilalari", text: "Oʻzlashtirilgandan soʻng moslashuvchan ifoda uchun bogʻliq shakllarni ochadi." }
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
      "Akademik soʻzlar roʻyxatini belgilaydi, lekin ularga qaytmaydi.",
      "Kurs ishlarida bir xil iboralar takrorlanadi.",
      "Akademik atamalar yodda qolyaptimi — tizimli fikr-mulohaza yoʻq."
    ],
    helps: [
      { feature: "Atomic Essays", text: "Birikmalar boʻyicha fikr-mulohaza bilan 150 soʻzlik mini-insholar." },
      { feature: "Health X-Ray", text: "CEFR darajalari qamrovi X-Ray tugallanmagan darajalarni koʻrsatadi." },
      { feature: "Yuklama prognozi", text: "Takror qarzi haqidagi ogohlantirishlar muddat oldidan toʻplanishning oldini oladi." }
    ],
    before: { saved: 600, used: 52, recall: 15, timeMin: 35 },
    after: { laid: 360, mature: 276, recall: 82, timeMin: 15 },
    result: "Insholaridagi soʻz boyligi sezilarli kengaydi.",
    notIdealIf: "Sizga bitta topshiriq uchun bir martalik soʻzlar roʻyxati kerak, xolos."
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
      "Kechiktirilgan 1 100 ta kartochka koʻchkisi undan qochishga majbur qiladi.",
      "Kartochkalarni formatlash va sozlash soatlab vaqt oladi.",
      "Qaysi soʻzlar rostdan muhimligi haqida aniq signal yoʻq."
    ],
    helps: [
      { feature: "Import konsyerji", text: "Faqat eng qiyin 300 ta soʻzni olib keldi, 90 kun davomida kuniga ~4,3 tadan." },
      { feature: "Yuklama prognozi", text: "Kunlik takrorlarni kuniga 40 tadan oshirmaydi." },
      { feature: "Health X-Ray", text: "Pishgan va kechiktirilgan kartochkalarni jadvallarsiz kuzatadi." }
    ],
    before: { saved: 4000, used: 320, recall: 19, timeMin: 50 },
    after: { laid: 390, mature: 327, recall: 86, timeMin: 12 },
    result: "Qarz yoʻqoldi. Takrorlarni tugatsa boʻladi.",
    notIdealIf: "Anki tizimingiz allaqachon ishlayapti va uni har kuni takrorlaysiz."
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
      "Streakka asoslangan mashgʻulotlar qisqa, tanish gaplar atrofida aylanadi.",
      "Ish joyidagi nozik ifodalar uchun C1 soʻz boyligi sayoz.",
      "Mulohazali norozilikni ravon ifodalashda qiynaladi."
    ],
    helps: [
      { feature: "Bitta gʻisht saqlash", text: "Har biri bitta keng tarqalgan birikma bilan C1 gʻishtlarini quradi." },
      { feature: "Vaqtli eslash mashqlari", text: "Ogʻzaki topshiriqlar real vaqtda gap tuzishni mashq qildiradi." },
      { feature: "Soʻz oilalari", text: "Asosiy gʻishtlar mustahkamlangach, aniqlikni oshiradi." }
    ],
    before: { saved: 90, used: 9, recall: 20, timeMin: 20 },
    after: { laid: 270, mature: 207, recall: 83, timeMin: 15 },
    result: "Ingliz tilida nozik norozilikni xotirjam bildirdi.",
    notIdealIf: "Darajangiz B1 dan past va sizga tizimli grammatika darslari kerak."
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
      "Chop etilgan iboralar varaqlari yetarlicha uzoq yodda qolmaydi.",
      "Notoʻgʻri eshitilish yoki tushunilishdan xavotirlanadi.",
      "Har kungi ish uchun ishonchli iboralar kerak."
    ],
    helps: [
      { feature: "Bitta gʻisht saqlash", text: "Aniq ish joyi birikmalariga birma-bir eʼtibor qaratadi." },
      { feature: "Vaqtli eslash mashqlari", text: "Navbat topshirishga oʻxshash maʼlumotlar uchun xotirjam eslashni mashq qiladi." },
      { feature: "Health X-Ray", text: "Yangi atamalarga oʻtishdan oldin eslash barqarorligini aniq koʻrsatadi." }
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
      "Buzilgan odat yoʻq: har kuni takrorlaydi va kerakli soʻzlarni real nutqda ishlatadi.",
      "Shaxsiy tizimida allaqachon ~90% eslab qolishga ega.",
      "Vositani almashtirish haqiqiy muammoni hal qilmasdan vaqt oladi."
    ],
    helps: [
      { feature: "Health X-Ray", text: "Agar ikkinchi tashxis koʻrinishi kerak boʻlsa ham, avval hozirgi tartibingizni saqlang." },
      { feature: "Soʻz oilalari", text: "Keyinchalik ilhom uchun ixtiyoriy — ishlayotgan tartibni buzishga sabab emas." },
      { feature: "Yuklama prognozi", text: "Faqat hozirgi navbatingiz toʻplana boshlasa foydali." }
    ],
    before: null,
    after: null,
    result: "Usulingizda qoling. Jiddiy.",
    notIdealIf: "Sizda soʻzlarni real nutqqa olib chiqadigan barqaror tizim allaqachon bor."
  }
]
