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
