import { describe, expect, it } from 'vitest';
import {
  calculateRelationshipDuration,
  daysInMonth,
  isLeapYear,
  parseIsoDateParts,
} from '../utilities/relationshipTime';

describe('relationshipTime utilities', () => {
  it('validates leap years and calendar month lengths', () => {
    expect(isLeapYear(2024)).toBe(true);
    expect(isLeapYear(2025)).toBe(false);
    expect(isLeapYear(2000)).toBe(true);
    expect(isLeapYear(1900)).toBe(false);

    expect(daysInMonth(2024, 2)).toBe(29);
    expect(daysInMonth(2025, 2)).toBe(28);
    expect(daysInMonth(2025, 4)).toBe(30);
  });

  it('rejects malformed or non-existent calendar dates', () => {
    expect(parseIsoDateParts(null)).toBeNull();
    expect(parseIsoDateParts('')).toBeNull();
    expect(parseIsoDateParts('2025-02-29')).toBeNull();
    expect(parseIsoDateParts('2024-02-29')).toEqual({ year: 2024, month: 2, day: 29 });
    expect(parseIsoDateParts('2024-13-01')).toBeNull();
    expect(parseIsoDateParts('14-02-2024')).toBeNull();
  });

  it('handles unavailable, invalid, and future dates gracefully', () => {
    const now = new Date('2026-06-15T12:00:00Z');
    expect(calculateRelationshipDuration(null, 'UTC', now).status).toBe('unavailable');
    expect(calculateRelationshipDuration('2025-02-29', 'UTC', now).status).toBe('invalid');

    const future = calculateRelationshipDuration('2026-06-20', 'UTC', now);
    expect(future.status).toBe('future');
    expect(future.daysUntilStart).toBe(5);
  });

  it('calculates exact duration across leap years and month boundaries', () => {
    const start = '2024-01-31';
    const marchFirst = new Date('2024-03-01T15:30:00Z');
    const result = calculateRelationshipDuration(start, 'UTC', marchFirst);

    expect(result.status).toBe('active');
    expect(result.totalDays).toBe(30); // Jan 31 -> Feb 29 (29 days) -> Mar 1 (+1) = 30
    expect(result.years).toBe(0);
    expect(result.months).toBe(1);
    expect(result.days).toBe(1);
    expect(result.hours).toBe(15);
    expect(result.minutes).toBe(30);
  });

  it('handles leap-day anniversary in non-leap and leap years', () => {
    const nonLeapAnniv = calculateRelationshipDuration(
      '2024-02-29',
      'UTC',
      new Date('2025-02-28T10:00:00Z'),
    );
    expect(nonLeapAnniv.isAnniversaryToday).toBe(true);
    expect(nonLeapAnniv.nextAnniversaryIso).toBe('2026-02-28');

    const beforeLeapAnniv = calculateRelationshipDuration(
      '2024-02-29',
      'UTC',
      new Date('2028-02-28T10:00:00Z'),
    );
    expect(beforeLeapAnniv.isAnniversaryToday).toBe(false);
    expect(beforeLeapAnniv.nextAnniversaryDays).toBe(1);
    expect(beforeLeapAnniv.nextAnniversaryIso).toBe('2028-02-29');
  });

  it('respects recipient timeZone around midnight', () => {
    // 2026-06-15T01:30:00Z is still 2026-06-14 in Los Angeles, already 2026-06-15 in Kolkata
    const instant = new Date('2026-06-15T01:30:00Z');
    const la = calculateRelationshipDuration('2026-06-10', 'America/Los_Angeles', instant);
    const kolkata = calculateRelationshipDuration('2026-06-10', 'Asia/Kolkata', instant);

    expect(la.totalDays).toBe(4);
    expect(kolkata.totalDays).toBe(5);
  });
});
