export declare const CALENDAR_YEAR: number;
export declare const SCHOOL_WEEKDAYS: string[];
export declare const HOLIDAY_DATES: string[];
export declare const todayDateKey: () => string;
export declare const isHoliday: (dateKey: string) => boolean;
export declare const parseScheduleDays: (schedule: string) => Set<string>;
export declare const lessonDateKeys: (
  schedule: string,
  from: string,
) => string[];
export type LessonPhase = "later" | "soon" | "urgent" | "past";
export declare const nowMinutesInBrazil: (moment?: Date) => number;
export declare const lessonStartMinutes: (time: string | null) => number | null;
export declare const lessonEndMinutes: (time: string | null) => number | null;
export declare const weekStartKey: (dateKey: string) => string | null;
export declare const addDaysToKey: (dateKey: string, days: number) => string;
export declare const weekdayOfKey: (dateKey: string) => string;
export declare const LESSON_SOON_MINUTES: number;
export declare const LESSON_URGENT_MINUTES: number;
export declare const lessonPhase: (
  lessonDate: string,
  time: string | null,
  today: string,
  nowMinutes: number,
) => LessonPhase;
