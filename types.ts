export interface PrayerDay {
  dayRamadan: number;
  dateGregorian: string;
  fajr: string;
  shuruq: string;
  dhuhr: string;
  asr: string;
  maghrib: string;
  isha: string;
}

export interface Dish {
  id: string;
  name: string;
  isMastered: boolean;
  videoUrl?: string;
}

export interface Appetizer {
  id: string;
  name: string;
  videoUrl: string;
}

export interface MenuHistory {
  dayRamadan: number;
  dishId: string;
}

// Interface for the full calendar view
export interface DailyPlan {
  prayer: PrayerDay;
  dish: Dish;
}