import { PrayerDay, Dish, DailyPlan, Appetizer } from './types';

// Data extracted from the provided OCR/PDF for Ramadan 2026 (1447 AH)
export const IMSAKIA_DATA: PrayerDay[] = [
  { dayRamadan: 1, dateGregorian: "2026/02/19", fajr: "06:04", shuruq: "07:29", dhuhr: "13:01", asr: "16:09", maghrib: "18:37", isha: "19:54" },
  { dayRamadan: 2, dateGregorian: "2026/02/20", fajr: "06:03", shuruq: "07:28", dhuhr: "13:01", asr: "16:09", maghrib: "18:38", isha: "19:55" },
  { dayRamadan: 3, dateGregorian: "2026/02/21", fajr: "06:02", shuruq: "07:29", dhuhr: "13:01", asr: "16:10", maghrib: "18:39", isha: "19:55" },
  { dayRamadan: 4, dateGregorian: "2026/02/22", fajr: "06:01", shuruq: "07:31", dhuhr: "13:01", asr: "16:11", maghrib: "18:40", isha: "19:56" },
  { dayRamadan: 5, dateGregorian: "2026/02/23", fajr: "06:00", shuruq: "07:33", dhuhr: "13:01", asr: "16:11", maghrib: "18:41", isha: "19:57" },
  { dayRamadan: 6, dateGregorian: "2026/02/24", fajr: "05:59", shuruq: "07:35", dhuhr: "13:01", asr: "16:12", maghrib: "18:42", isha: "19:58" },
  { dayRamadan: 7, dateGregorian: "2026/02/25", fajr: "05:58", shuruq: "07:37", dhuhr: "13:01", asr: "16:12", maghrib: "18:43", isha: "19:59" },
  { dayRamadan: 8, dateGregorian: "2026/02/26", fajr: "05:57", shuruq: "07:39", dhuhr: "13:00", asr: "16:13", maghrib: "18:44", isha: "20:00" },
  { dayRamadan: 9, dateGregorian: "2026/02/27", fajr: "05:56", shuruq: "07:41", dhuhr: "13:00", asr: "16:13", maghrib: "18:45", isha: "20:01" },
  { dayRamadan: 10, dateGregorian: "2026/02/28", fajr: "05:54", shuruq: "07:43", dhuhr: "13:00", asr: "16:14", maghrib: "18:45", isha: "20:01" },
  { dayRamadan: 11, dateGregorian: "2026/03/01", fajr: "05:53", shuruq: "07:45", dhuhr: "13:00", asr: "16:14", maghrib: "18:46", isha: "20:02" },
  { dayRamadan: 12, dateGregorian: "2026/03/02", fajr: "05:52", shuruq: "07:47", dhuhr: "13:00", asr: "16:15", maghrib: "18:47", isha: "20:03" },
  { dayRamadan: 13, dateGregorian: "2026/03/03", fajr: "05:51", shuruq: "07:49", dhuhr: "12:59", asr: "16:15", maghrib: "18:48", isha: "20:04" },
  { dayRamadan: 14, dateGregorian: "2026/03/04", fajr: "05:49", shuruq: "07:51", dhuhr: "12:59", asr: "16:16", maghrib: "18:49", isha: "20:05" },
  { dayRamadan: 15, dateGregorian: "2026/03/05", fajr: "05:48", shuruq: "07:53", dhuhr: "12:59", asr: "16:16", maghrib: "18:50", isha: "20:06" },
  { dayRamadan: 16, dateGregorian: "2026/03/06", fajr: "05:47", shuruq: "07:55", dhuhr: "12:59", asr: "16:17", maghrib: "18:51", isha: "20:06" },
  { dayRamadan: 17, dateGregorian: "2026/03/07", fajr: "05:45", shuruq: "07:56", dhuhr: "12:58", asr: "16:17", maghrib: "18:51", isha: "20:07" },
  { dayRamadan: 18, dateGregorian: "2026/03/08", fajr: "05:44", shuruq: "07:58", dhuhr: "12:58", asr: "16:18", maghrib: "18:52", isha: "20:08" },
  { dayRamadan: 19, dateGregorian: "2026/03/09", fajr: "05:43", shuruq: "08:00", dhuhr: "12:58", asr: "16:18", maghrib: "18:53", isha: "20:09" },
  { dayRamadan: 20, dateGregorian: "2026/03/10", fajr: "05:41", shuruq: "08:02", dhuhr: "12:58", asr: "16:19", maghrib: "18:54", isha: "20:10" },
  { dayRamadan: 21, dateGregorian: "2026/03/11", fajr: "05:40", shuruq: "08:04", dhuhr: "12:57", asr: "16:19", maghrib: "18:55", isha: "20:11" },
  { dayRamadan: 22, dateGregorian: "2026/03/12", fajr: "05:39", shuruq: "08:06", dhuhr: "12:57", asr: "16:19", maghrib: "18:56", isha: "20:12" },
  { dayRamadan: 23, dateGregorian: "2026/03/13", fajr: "05:37", shuruq: "08:08", dhuhr: "12:57", asr: "16:20", maghrib: "18:56", isha: "20:12" },
  { dayRamadan: 24, dateGregorian: "2026/03/14", fajr: "05:36", shuruq: "08:10", dhuhr: "12:57", asr: "16:20", maghrib: "18:57", isha: "20:13" },
  { dayRamadan: 25, dateGregorian: "2026/03/15", fajr: "05:34", shuruq: "08:11", dhuhr: "12:56", asr: "16:20", maghrib: "18:58", isha: "20:14" },
  { dayRamadan: 26, dateGregorian: "2026/03/16", fajr: "05:33", shuruq: "08:13", dhuhr: "12:56", asr: "16:21", maghrib: "18:59", isha: "20:15" },
  { dayRamadan: 27, dateGregorian: "2026/03/17", fajr: "05:32", shuruq: "08:15", dhuhr: "12:56", asr: "16:21", maghrib: "19:00", isha: "20:16" },
  { dayRamadan: 28, dateGregorian: "2026/03/18", fajr: "05:30", shuruq: "08:17", dhuhr: "12:56", asr: "16:21", maghrib: "19:01", isha: "20:17" },
  { dayRamadan: 29, dateGregorian: "2026/03/19", fajr: "05:29", shuruq: "08:19", dhuhr: "12:55", asr: "16:22", maghrib: "19:01", isha: "20:18" }
];

export const MASTERED_DISHES: Dish[] = [
  { id: 'm1', name: 'طاجين جلبانة', isMastered: true },
  { id: 'm2', name: 'طاجين زيتون', isMastered: true },
  { id: 'm3', name: 'دولمة', isMastered: true },
  { id: 'm4', name: 'غراتان بطاطا', isMastered: true },
  { id: 'm5', name: 'طاجين لوبيا خضراء', isMastered: true },
  { id: 'm6', name: 'مثوم', isMastered: true },
  { id: 'm7', name: 'بولات السلق', isMastered: true },
  { id: 'm8', name: 'غراتان باذنجان', isMastered: true },
  { id: 'm9', name: 'طاجين شو د بروكسل', isMastered: true },
];

export const NEW_DISHES: Dish[] = [
  { id: 'n1', name: 'مدربل باذنجان', isMastered: false, videoUrl: 'https://www.youtube.com/results?search_query=Recette+Mderbel+Badinjal+Oum+Walid' },
  { id: 'n2', name: 'كباب جزائري', isMastered: false, videoUrl: 'https://www.youtube.com/results?search_query=Recette+Kebab+Algerien+Oum+Walid' },
  { id: 'n3', name: 'طاجين الخوخ', isMastered: false, videoUrl: 'https://www.youtube.com/results?search_query=Recette+Tajine+El+Khoukha+Oum+Walid' },
  { id: 'n4', name: 'سفيرية', isMastered: false, videoUrl: 'https://www.youtube.com/results?search_query=Recette+Sfiria+Algeroise' },
  { id: 'n5', name: 'رولي دجاج', isMastered: false, videoUrl: 'https://www.youtube.com/results?search_query=Recette+Roule+Poulet+Oum+Walid' },
  { id: 'n6', name: 'شطيطحة دجاج', isMastered: false, videoUrl: 'https://www.youtube.com/results?search_query=Chtitha+Djad+Oum+Walid' },
  { id: 'n7', name: 'شطيطحة لحم', isMastered: false, videoUrl: 'https://www.youtube.com/results?search_query=Chtitha+Lham+Oum+Walid' },
  { id: 'n8', name: 'طاجين الجبن', isMastered: false, videoUrl: 'https://www.youtube.com/results?search_query=Recette+Tajine+Jben+Oum+Walid' },
];

export const APPETIZERS: Appetizer[] = [
  { id: 'ap1', name: 'ميني بيتزا', videoUrl: 'https://www.youtube.com/results?search_query=Mini+Pizza+Oum+Walid' },
  { id: 'ap2', name: 'كيش بالدجاج', videoUrl: 'https://www.youtube.com/results?search_query=Quiche+Poulet+Oum+Walid' },
  { id: 'ap3', name: 'كوكا جزائرية', videoUrl: 'https://www.youtube.com/results?search_query=Coca+Algerienne+Samira+TV' },
  { id: 'ap4', name: 'سوفلي خفيف', videoUrl: 'https://www.youtube.com/results?search_query=Souffle+Oum+Walid' },
  { id: 'ap5', name: 'لي كورني مالحين', videoUrl: 'https://www.youtube.com/results?search_query=Cornets+Sales+Oum+Walid' },
  { id: 'ap6', name: 'تورط مالحة', videoUrl: 'https://www.youtube.com/results?search_query=Tourte+Salée+Oum+Walid' },
  { id: 'ap7', name: 'مملحات بريستيج', videoUrl: 'https://www.youtube.com/results?search_query=Sales+Prestige+Algerie' },
];

export const ALL_DISHES = [...MASTERED_DISHES, ...NEW_DISHES];

// Helper to deterministically assign a dish to a day
// We mix mastered and new dishes to create a varied 30-day menu
const MENU_SEQUENCE = [
  MASTERED_DISHES[0], // Day 1: Tajine Jilbana (Classic)
  MASTERED_DISHES[2], // Day 2: Dolma
  NEW_DISHES[1],      // Day 3: Kebab (New)
  MASTERED_DISHES[1], // Day 4: Tajine Zitoun
  MASTERED_DISHES[5], // Day 5: Mtewem
  NEW_DISHES[5],      // Day 6: Chtitha Djej
  MASTERED_DISHES[3], // Day 7: Gratin
  NEW_DISHES[0],      // Day 8: Mderbel
  MASTERED_DISHES[6], // Day 9: Boules de Selq
  NEW_DISHES[4],      // Day 10: Roulé Poulet
  MASTERED_DISHES[4], // Day 11: Loubia Khadra
  NEW_DISHES[3],      // Day 12: Sfiria
  MASTERED_DISHES[0], // Day 13: Jilbana (Repeat)
  NEW_DISHES[6],      // Day 14: Chtitha Lham
  MASTERED_DISHES[2], // Day 15: Dolma
  NEW_DISHES[7],      // Day 16: Tajine Jben
  MASTERED_DISHES[1], // Day 17: Zitoun
  NEW_DISHES[2],      // Day 18: Tajine Khoukh
  MASTERED_DISHES[5], // Day 19: Mtewem
  MASTERED_DISHES[7], // Day 20: Gratin Badinjal
  NEW_DISHES[1],      // Day 21: Kebab
  MASTERED_DISHES[8], // Day 22: Chou de bruxelles
  NEW_DISHES[5],      // Day 23: Chtitha Djej
  MASTERED_DISHES[3], // Day 24: Gratin
  NEW_DISHES[0],      // Day 25: Mderbel
  MASTERED_DISHES[6], // Day 26: Boules de Selq
  NEW_DISHES[4],      // Day 27: Roulé Poulet
  MASTERED_DISHES[4], // Day 28: Loubia
  MASTERED_DISHES[0], // Day 29: Jilbana
  MASTERED_DISHES[5], // Day 30: Mtewem
];

export const FULL_RAMADAN_PLAN: DailyPlan[] = IMSAKIA_DATA.map((day, index) => ({
  prayer: day,
  dish: MENU_SEQUENCE[index % MENU_SEQUENCE.length]
}));

export const getDayPlan = (dayIndex: number): DailyPlan => {
  return FULL_RAMADAN_PLAN[dayIndex];
};