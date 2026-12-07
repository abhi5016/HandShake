import React, { useEffect, useState } from 'react';
import { CalendarHeart, Clock } from 'lucide-react';
import { useUniverse } from '../hooks/useUniverse';
import { calculateRelationshipDuration } from '../utilities/relationshipTime';

export const RelationshipCounterCard: React.FC = () => {
  const { config } = useUniverse();
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    if (!config.relationshipStartDate) return undefined;
    const interval = window.setInterval(() => {
      setNow(new Date());
    }, 30_000);
    return () => window.clearInterval(interval);
  }, [config.relationshipStartDate]);

  const result = calculateRelationshipDuration(
    config.relationshipStartDate,
    config.timeZone,
    now,
  );

  // Gracefully hide when date is unavailable, invalid, or unapproved for public display
  if (result.status !== 'active') {
    return null;
  }

  return (
    <section
      aria-label="Live relationship counter"
      className="glass-panel-warm rounded-3xl p-5 sm:p-6"
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <span className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-[#F4A7BB]/15 text-[#F4A7BB]">
            <CalendarHeart className="h-5 w-5" aria-hidden="true" />
          </span>
          <div>
            <p className="text-xs font-medium tracking-[0.16em] text-[#D8A47F] uppercase">
              Time Together
            </p>
            <h2 className="font-display text-xl font-semibold text-[#FFF5E9]">
              Every Moment Counted
            </h2>
          </div>
        </div>

        <span className="inline-flex items-center gap-1.5 rounded-full border border-[#C4A7E7]/25 bg-[#17102F]/80 px-3 py-1 text-xs text-[#C4A7E7]">
          <Clock className="h-3.5 w-3.5" aria-hidden="true" />
          <span>{result.effectiveTimeZone}</span>
        </span>
      </div>

      <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
        <div className="rounded-2xl border border-[#C4A7E7]/15 bg-[#0B1026]/55 p-3.5 text-center">
          <p className="font-display text-3xl font-bold text-[#FFF5E9]">
            {result.totalDays.toLocaleString()}
          </p>
          <p className="mt-1 text-xs text-[#C4A7E7]">Total Days</p>
        </div>
        <div className="rounded-2xl border border-[#C4A7E7]/15 bg-[#0B1026]/55 p-3.5 text-center">
          <p className="font-display text-3xl font-bold text-[#F4A7BB]">
            {result.years}y {result.months}m
          </p>
          <p className="mt-1 text-xs text-[#C4A7E7]">Years & Months</p>
        </div>
        <div className="rounded-2xl border border-[#C4A7E7]/15 bg-[#0B1026]/55 p-3.5 text-center">
          <p className="font-display text-3xl font-bold text-[#D8A47F]">
            {String(result.hours).padStart(2, '0')}h {String(result.minutes).padStart(2, '0')}m
          </p>
          <p className="mt-1 text-xs text-[#C4A7E7]">Today&apos;s Clock</p>
        </div>
        <div className="rounded-2xl border border-[#C4A7E7]/15 bg-[#0B1026]/55 p-3.5 text-center">
          <p className="font-display text-3xl font-bold text-[#FFF5E9]">
            {result.isAnniversaryToday ? 'Today!' : `${result.nextAnniversaryDays}d`}
          </p>
          <p className="mt-1 text-xs text-[#C4A7E7]">
            {result.isAnniversaryToday ? 'Happy Anniversary' : 'To Next Anniversary'}
          </p>
        </div>
      </div>
    </section>
  );
};
