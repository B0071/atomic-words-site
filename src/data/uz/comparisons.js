// Keys are app names and match ../comparisons.js. `label`, where given,
// is the name shown on screen.

const OURS = "$5/oy yoki $48/yil"
const AS_OF = "(Narxlar 2026-yil noyabr holatiga)"

export { coreComparisonApps } from '../comparisons'

export const comparisons = {
  "Anki": {
    pricing: `Kompyuter/Androidʼda bepul; iOS ilovasi ~$24.99 bir martalik ${AS_OF}`,
    better: "Algoritmni chuqur boshqarish, kompyuterda kuchli oflayn ishlash va ulkan hamjamiyat toʻplamlari.",
    different: "Atomic Words bir vaqtda bitta tanlangan gʻisht + birikmaga, yoʻnaltirilgan ogʻzaki topshiriqlarga eʼtibor beradi va qoʻshimcha sozlashni talab qilmaydi.",
    rows: [
      ["Narx", "Bepul (iOS pullik)", OURS],
      ["Yodlashga qarshi", "Kunlik yangi kartochka chegarasi (qoʻlda sozlanadi); takror qarzi haqida ogohlantirish yoʻq", "Kunlik gʻisht chegarasi + 90 kunlik yuklamani tekislash"],
      ["Ogʻzaki nutq", "Asosan kartochkani tanish/yozish", "Ichki faol eslash va ogʻzaki mashqlar"],
      ["Eslab qolish", "Batafsil statistika, oʻrganish qiyin", "Aniq X-Ray bilan 80–86% eslab qolish maqsadi"],
      ["Sozlash vaqti", "Koʻp sozlash talab qiladi", "60 soniyada tayyor"]
    ]
  },
  "Quizlet": {
    pricing: `Cheklangan bepul tarif; Quizlet Plus ~$7.99/oy, yillik toʻlovda ${AS_OF}`,
    better: "Sinfda toʻplamlarni tez ulashish, juftlash oʻyinlari va talabalar uchun tezkor toʻplamlar.",
    different: "Qisqa muddatli imtihon yodlashi emas, 21–30 kunlik uzoq muddatli eslash va jonli nutq uchun yaratilgan.",
    rows: [
      ["Narx", "Bepul / ~$7.99/oy yillik", OURS],
      ["Yodlashga qarshi", "Testdan oldin katta toʻplamlarni bosib yodlash oson", "Meʼyoriy kunlik gʻishtlar koʻp yuklashning oldini oladi"],
      ["Ogʻzaki nutq", "Atama/taʼrif va test savollari", "Birikma + ogʻzaki eslash topshiriqlari"],
      ["Eslab qolish", "Koʻpincha imtihondan keyin keskin tushadi", "Oraliqli takrorlash 80–86% eslashni koʻzlaydi"],
      ["Chalgʻitish", "Reklamali bepul tarif va oʻqish rejimlari", "Oq-qora, reklamasiz diqqat"]
    ]
  },
  "Duolingo": {
    pricing: `Reklamali bepul; Super Duolingo ~$6.99–$12.99/oy ${AS_OF}`,
    better: "Boshlovchilar uchun tuzilma, oʻyinlashtirilgan streaklar va koʻp tillar.",
    different: "Asoslarni allaqachon tushunadigan va real nutqda faol C1 soʻz boyligini xohlaydigan B1–C1 ingliz tili oʻquvchilari uchun.",
    rows: [
      ["Narx", "Bepul / ~$7–$13/oy", OURS],
      ["Yodlashga qarshi", "Qisqa kunlik darslar, streakka yoʻnaltirilgan", "Meʼyoriy soʻz gʻishtlari + yuklama prognozi"],
      ["Ogʻzaki nutq", "Tayyor gap topshiriqlari", "Hayotiy birikmalar va ogʻzaki mashqlar"],
      ["Eslab qolish", "Uzun streak zaif eslashni yashirishi mumkin", "Xotira bosqichlari va eslash X-Ray"],
      ["Daraja", "Boshlovchilar uchun kuchli (A1–B1)", "B2–C1 ravonligi va aniqligiga yoʻnaltirilgan"]
    ]
  },
  "Memrise / Drops": {
    pricing: `Bepul / tarifga qarab ~$8.99–$13/oy ${AS_OF}`,
    better: "Vizual/audio qisqa mashgʻulotlar va mobil telefonda yengil immersiya.",
    different: "Har bir gʻishtni alohida soʻz bosishlari emas, haqiqiy birikmalar, imlo tekshiruvi va insho/mashqlar bilan bogʻlaydi.",
    rows: [
      ["Narx", "Bepul / ~$9–$13/oy", OURS],
      ["Yodlashga qarshi", "Qisqa mashgʻulotlar, takror surʼati oʻzgaruvchan", "Cheklangan kunlik qabul + takror qarzi ogohlantirishlari"],
      ["Ogʻzaki nutq", "Asosan audio/vizual moslashtirish", "Faol eslash + gapirish/yozish topshiriqlari"],
      ["Eslab qolish", "Erkin takrorlash ritmi", "Maqsadli 80–86% eslash oraligʻi"],
      ["Aniqlik", "Rang-barang vizual interfeys", "Minimal oq-qora gʻisht tahlili"]
    ]
  },
  "Notebook / Docs": {
    label: "Daftar / Hujjatlar",
    pricing: `$0 yoki daftar narxi ${AS_OF}`,
    better: "Toʻliq erkinlik, hech qanday dasturga bogʻlanmaslik va qoʻlda yozish hissi.",
    different: "Sahifalar 3, 7 yoki 30-kunda takrorni rejalashtirmaydi va 100 ta soʻz unutilayotganida ogohlantirmaydi.",
    rows: [
      ["Narx", "$0 / daftar narxi", OURS],
      ["Yodlashga qarshi", "30 ta soʻz yozib, hech qachon qaytmaslik oson", "Avtomatik oraliqli rejalashtirish va qabul chegarasi"],
      ["Ogʻzaki nutq", "Qaydlar jim turadi", "Faol eslash va ogʻzaki mashqlar"],
      ["Eslab qolish", "Eslashni kuzatish yoʻq", "6 ta interaktiv Health X-Ray"],
      ["Qulaylik", "Qidirish va takror yuklamasini bashorat qilish qiyin", "Tezkor qidiruv + 7 kunlik yuklama prognozi"]
    ]
  },
  "Busuu": {
    pricing: `Bepul / ~$6–$10/oy, yillik toʻlovda ${AS_OF}`,
    better: "Tuzilgan CEFR kurslari va hamjamiyatdan yozish/gapirish boʻyicha fikr-mulohaza.",
    different: "Aynan oraliqli soʻz gʻishtlari, birikmalar va faol eslashga yoʻnaltirilgan.",
    rows: [
      ["Narx", "Bepul / ~$6–$10/oy", OURS],
      ["Yodlashga qarshi", "Darsma-dars oʻsish", "Kunlik gʻisht chegarasi va oraliqli egri chiziq"],
      ["Ogʻzaki nutq", "Yoʻnaltirilgan kurs mashqlari", "Birikma + faol eslashga eʼtibor"],
      ["Eslab qolish", "Kursni tugatishga eʼtibor", "80–86% eslashni kuzatish"],
      ["Tezlik", "Toʻliq kurs surʼati", "Kuniga 15 daqiqalik gʻisht sikli"]
    ]
  },
  "Babbel": {
    pricing: `Muddatga qarab ~$7–$13/oy ${AS_OF}`,
    better: "Suhbat asoslari uchun dialoglarga asoslangan grammatika darslari.",
    different: "Faol soʻz eslash va birikmalar chuqurligiga jamlangan.",
    rows: [
      ["Narx", "~$7–$13/oy", OURS],
      ["Yodlashga qarshi", "Tuzilgan dialog modullari", "Meʼyoriy gʻishtlar va takror ogohlantirishlari"],
      ["Ogʻzaki nutq", "Dialog mashqi", "Maqsadli ogʻzaki eslash topshiriqlari"],
      ["Eslab qolish", "Modulni takrorlash", "30 kunlik egri chiziq va Health X-Ray"],
      ["Yoʻnalish", "Keng qamrovli til kurslari", "Ingliz soʻz boyligi va faol eslash"]
    ]
  },
  "Vocabulary.com": {
    pricing: `Bepul / ~$2.99–$8.99/oy ${AS_OF}`,
    better: "Boy lugʻat taʼriflari, qoʻllanish misollari va moslashuvchan testlar.",
    different: "Kuniga qisqa 15 daqiqalik gʻisht ritmi va birikmalarni ogʻzaki nutqqa olib chiqishga urgʻu beradi.",
    rows: [
      ["Narx", "Bepul / ~$3–$9/oy", OURS],
      ["Yodlashga qarshi", "Moslashuvchan savollar oqimi", "Kunlik qabul chegarasi + yuklama prognozi"],
      ["Ogʻzaki nutq", "Matn/taʼrifni oʻzlashtirishga eʼtibor", "Ogʻzaki mashqlar va birikma gʻishtlari"],
      ["Eslab qolish", "Oʻzlashtirish ballari tizimi", "80–86% eslash va X-Ray"],
      ["Interfeys", "Maʼlumotlarga boy test interfeysi", "Minimal oq-qora gʻisht interfeysi"]
    ]
  },
  "Clozemaster": {
    pricing: `Bepul / ~$8/oy yoki ~$60/yil ${AS_OF}`,
    better: "Kontekstda katta hajmdagi boʻsh joyni toʻldirish mashqlari.",
    different: "Katta hajmdagi gaplarni yodlashdan koʻra kichik, barqaror kunlik gʻishtlarni ustun qoʻyadi.",
    rows: [
      ["Narx", "Bepul / ~$8/oy", OURS],
      ["Yodlashga qarshi", "Koʻp gaplik rejim mavjud", "Nazoratli kuniga 3–15 gʻisht chegarasi"],
      ["Ogʻzaki nutq", "Boʻsh joyni toʻldirish", "Birikmalar + ogʻzaki mashqlar"],
      ["Eslab qolish", "Oraliqli takrorlash mexanizmi", "Health X-Ray + 30 kunlik egri chiziq"],
      ["Surʼat", "Tezkor toʻldirish raundlari", "Xotirjam kuniga 15 daqiqalik ritm"]
    ]
  },
  "Lingvist": {
    pricing: `Bepul sinov / ~$9.99/oy ${AS_OF}`,
    better: "Chastotaga koʻra tartiblangan kartochkalarni tez moslashtirish.",
    different: "Qoʻlda tanlangan gʻishtlar, birikmalar va imtihon/ish joyidagi nozikliklar atrofida qurilgan.",
    rows: [
      ["Narx", "Bepul sinov / ~$9.99/oy", OURS],
      ["Yodlashga qarshi", "Algoritmik kartochka surʼati", "Meʼyoriy gʻishtlar + yuklama prognozi"],
      ["Ogʻzaki nutq", "Kartochkani eslashga eʼtibor", "Birikma + ogʻzaki mashqlar"],
      ["Eslab qolish", "Moslashuvchan oraliqlar", "80–86% eslab qolish maqsadi"],
      ["Moslashtirish", "Chastota toʻplami oqimi", "Shaxsiy gʻishtlar + CSV/Anki import"]
    ]
  },
  "Readlang": {
    pricing: `Bepul / ~$5–$10/oy ${AS_OF}`,
    better: "Veb-sahifalarni oʻqiyotganda maqola ichida darhol tarjima.",
    different: "Saqlangan soʻzlarni rejali faol eslashga aylantiradi, shunda oʻqiganingiz nutqqa oʻtadi.",
    rows: [
      ["Narx", "Bepul / ~$5–$10/oy", OURS],
      ["Yodlashga qarshi", "Oʻqiyotganda koʻp soʻz yigʻish oson", "Meʼyoriy takror navbati va chegaralar"],
      ["Ogʻzaki nutq", "Oʻqishga asoslangan ish tartibi", "Faol eslash va ogʻzaki mashqlar"],
      ["Eslab qolish", "Kartochka takrori", "Health X-Ray va 30 kunlik egri chiziq"],
      ["Ish tartibi", "Veb oʻquvchi + soʻzlar roʻyxati", "Maxsus eslash va gʻisht X-Ray"]
    ]
  },
  "LingQ": {
    pricing: `Bepul / ~$8.99–$12.99/oy ${AS_OF}`,
    better: "Ulkan oʻqish/tinglash kutubxonasi va soʻzlar sonini kuzatish.",
    different: "Passiv soʻzlar soni emas, kamroq, lekin qimmatli gʻishtlarni faol ogʻzaki eslashga yoʻnaltirilgan.",
    rows: [
      ["Narx", "Bepul / ~$9–$13/oy", OURS],
      ["Yodlashga qarshi", "Katta kutubxona ortiqcha saqlashga undashi mumkin", "Nazoratli kunlik gʻisht qabuli"],
      ["Ogʻzaki nutq", "Oʻqish/tinglashga asoslangan", "Faol eslash va ogʻzaki topshiriqlar"],
      ["Eslab qolish", "Maʼlum soʻzlar hisoblagichi", "Haqiqiy eslash egri chizigʻi va X-Ray"],
      ["Murakkablik", "Imkoniyatlarga toʻla boshqaruv paneli", "Jamlangan oq-qora gʻisht koʻrinishi"]
    ]
  }
}
