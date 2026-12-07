export interface ZonedDateParts {
  year: number;
  month: number; // 1-12
  day: number; // 1-31
  hour: number; // 0-23
  minute: number; // 0-59
  second: number; // 0-59
  effectiveTimeZone: string;
}

export interface RelationshipDurationResult {
  status: 'active' | 'unavailable' | 'invalid' | 'future';
  totalDays: number;
  years: number;
  months: number;
  days: number;
  hours: number;
  minutes: number;
  nextAnniversaryDays: number;
  nextAnniversaryYears: number;
  nextAnniversaryIso: string;
  isAnniversaryToday: boolean;
  daysUntilStart: number;
  effectiveTimeZone: string;
}

const ISO_DATE_REGEX = /^(\d{4})-(\d{2})-(\d{2})$/;

export function isLeapYear(year: number): boolean {
  return (year % 4 === 0 && year % 100 !== 0) || year % 400 === 0;
}

export function daysInMonth(year: number, month: number): number {
  switch (month) {
    case 2:
      return isLeapYear(year) ? 29 : 28;
    case 4:
    case 6:
    case 9:
    case 11:
      return 30;
    default:
      return 31;
  }
}

export function parseIsoDateParts(
  dateStr: string | null | undefined,
): { year: number; month: number; day: number } | null {
  if (!dateStr || typeof dateStr !== 'string') {
    return null;
  }
  const trimmed = dateStr.trim();
  const match = ISO_DATE_REGEX.exec(trimmed);
  if (!match) {
    return null;
  }
  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);

  if (year < 1900 || year > 2200 || month < 1 || month > 12) {
    return null;
  }
  const maxDay = daysInMonth(year, month);
  if (day < 1 || day > maxDay) {
    return null;
  }
  return { year, month, day };
}

export function isValidTimeZone(timeZone: string): boolean {
  try {
    Intl.DateTimeFormat(undefined, { timeZone });
    return true;
  } catch {
    return false;
  }
}

export function getZonedDateParts(now: Date, timeZone: string): ZonedDateParts {
  const safeNow = Number.isNaN(now.getTime()) ? new Date() : now;
  const effectiveTimeZone = isValidTimeZone(timeZone) ? timeZone : 'UTC';

  const formatter = new Intl.DateTimeFormat('en-CA', {
    timeZone: effectiveTimeZone,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false,
  });

  const parts = formatter.formatToParts(safeNow);
  const lookup: Record<string, number> = {};
  for (const part of parts) {
    if (part.type !== 'literal') {
      lookup[part.type] = Number(part.value);
    }
  }

  return {
    year: lookup.year,
    month: lookup.month,
    day: lookup.day,
    hour: lookup.hour === 24 ? 0 : lookup.hour,
    minute: lookup.minute,
    second: lookup.second,
    effectiveTimeZone,
  };
}

function toUtcDayEpoch(year: number, month: number, day: number): number {
  return Math.floor(Date.UTC(year, month - 1, day) / 86_400_000);
}

function resolveAnniversaryDateForYear(
  startMonth: number,
  startDay: number,
  targetYear: number,
): { year: number; month: number; day: number } {
  const clampedDay = Math.min(startDay, daysInMonth(targetYear, startMonth));
  return { year: targetYear, month: startMonth, day: clampedDay };
}

export function formatIsoDateParts(year: number, month: number, day: number): string {
  const mm = String(month).padStart(2, '0');
  const dd = String(day).padStart(2, '0');
  return `${year}-${mm}-${dd}`;
}

export function calculateRelationshipDuration(
  startDateStr: string | null | undefined,
  timeZone: string = 'UTC',
  now: Date = new Date(),
): RelationshipDurationResult {
  const zonedNow = getZonedDateParts(now, timeZone);

  if (startDateStr === null || startDateStr === undefined || startDateStr.trim() === '') {
    return {
      status: 'unavailable',
      totalDays: 0,
      years: 0,
      months: 0,
      days: 0,
      hours: 0,
      minutes: 0,
      nextAnniversaryDays: 0,
      nextAnniversaryYears: 0,
      nextAnniversaryIso: '',
      isAnniversaryToday: false,
      daysUntilStart: 0,
      effectiveTimeZone: zonedNow.effectiveTimeZone,
    };
  }

  const start = parseIsoDateParts(startDateStr);
  if (!start) {
    return {
      status: 'invalid',
      totalDays: 0,
      years: 0,
      months: 0,
      days: 0,
      hours: 0,
      minutes: 0,
      nextAnniversaryDays: 0,
      nextAnniversaryYears: 0,
      nextAnniversaryIso: '',
      isAnniversaryToday: false,
      daysUntilStart: 0,
      effectiveTimeZone: zonedNow.effectiveTimeZone,
    };
  }

  const startEpochDay = toUtcDayEpoch(start.year, start.month, start.day);
  const nowEpochDay = toUtcDayEpoch(zonedNow.year, zonedNow.month, zonedNow.day);
  const totalDays = nowEpochDay - startEpochDay;

  if (totalDays < 0) {
    return {
      status: 'future',
      totalDays: 0,
      years: 0,
      months: 0,
      days: 0,
      hours: 0,
      minutes: 0,
      nextAnniversaryDays: Math.abs(totalDays),
      nextAnniversaryYears: 0,
      nextAnniversaryIso: formatIsoDateParts(start.year, start.month, start.day),
      isAnniversaryToday: false,
      daysUntilStart: Math.abs(totalDays),
      effectiveTimeZone: zonedNow.effectiveTimeZone,
    };
  }

  let years = zonedNow.year - start.year;
  let months = zonedNow.month - start.month;
  let days = zonedNow.day - start.day;

  if (days < 0) {
    months -= 1;
    const prevMonthYear = zonedNow.month === 1 ? zonedNow.year - 1 : zonedNow.year;
    const prevMonth = zonedNow.month === 1 ? 12 : zonedNow.month - 1;
    const prevMonthDays = daysInMonth(prevMonthYear, prevMonth);
    const clampedStartDay = Math.min(start.day, prevMonthDays);
    days = zonedNow.day + prevMonthDays - clampedStartDay;
  }

  if (months < 0) {
    years -= 1;
    months += 12;
  }

  const thisYearAnniv = resolveAnniversaryDateForYear(start.month, start.day, zonedNow.year);
  const thisYearAnnivDay = toUtcDayEpoch(
    thisYearAnniv.year,
    thisYearAnniv.month,
    thisYearAnniv.day,
  );

  const isAnniversaryToday =
    totalDays > 0 && nowEpochDay === thisYearAnnivDay;

  let nextAnniv = thisYearAnniv;
  if (nowEpochDay >= thisYearAnnivDay) {
    nextAnniv = resolveAnniversaryDateForYear(start.month, start.day, zonedNow.year + 1);
  }
  const nextAnnivDay = toUtcDayEpoch(nextAnniv.year, nextAnniv.month, nextAnniv.day);
  const nextAnniversaryDays = nextAnnivDay - nowEpochDay;
  const nextAnniversaryYears = nextAnniv.year - start.year;

  return {
    status: 'active',
    totalDays,
    years,
    months,
    days,
    hours: zonedNow.hour,
    minutes: zonedNow.minute,
    nextAnniversaryDays,
    nextAnniversaryYears,
    nextAnniversaryIso: formatIsoDateParts(nextAnniv.year, nextAnniv.month, nextAnniv.day),
    isAnniversaryToday,
    daysUntilStart: 0,
    effectiveTimeZone: zonedNow.effectiveTimeZone,
  };
}
