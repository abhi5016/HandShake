import React, { useMemo, useState } from 'react';
import { Heart, Sparkles, SunMoon } from 'lucide-react';
import { motion } from 'framer-motion';
import { useUniverse } from '../hooks/useUniverse';
import { getDailyMessageForDate } from '../utilities/universeLogic';
import { PlaceholderTag } from './PlaceholderTag';

export const DailySurpriseCard: React.FC = () => {
  const { config, progress, toggleFavoriteDaily, reducedMotion, triggerChime } = useUniverse();
  const [revealed, setRevealed] = useState(false);

  const { message, formattedDate } = useMemo(
    () => getDailyMessageForDate(config.dailyMessages, config.timeZone),
    [config.dailyMessages, config.timeZone],
  );

  if (!message) {
    return null;
  }

  const isFavorited = progress.favoriteDailyIds.includes(message.id);

  const handleReveal = () => {
    setRevealed(true);
    triggerChime(1.06);
  };

  return (
    <section
      aria-label="Daily little surprise"
      className="glass-panel rounded-3xl p-5 sm:p-6"
    >
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="flex items-center gap-3">
          <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-[#C4A7E7]/15 text-[#C4A7E7]">
            <SunMoon className="h-5 w-5" aria-hidden="true" />
          </span>
          <div>
            <p className="text-xs font-medium tracking-[0.16em] text-[#D8A47F] uppercase">
              Daily Little Surprise · {formattedDate}
            </p>
            <h2 className="font-display text-2xl font-semibold text-[#FFF5E9]">
              Today&apos;s Starlight Note
            </h2>
          </div>
        </div>
        <PlaceholderTag show={message.isPlaceholder} />
      </div>

      {!revealed ? (
        <div className="mt-5 flex flex-col items-start justify-between gap-4 rounded-2xl border border-[#C4A7E7]/20 bg-[#0B1026]/55 p-4 sm:flex-row sm:items-center">
          <p className="text-sm leading-relaxed text-[#FAF7FF]/85">
            A new message waits here each calendar day—kept gentle and consistent from morning to midnight.
          </p>
          <button
            type="button"
            onClick={handleReveal}
            className="inline-flex min-h-11 shrink-0 items-center gap-2 rounded-full bg-gradient-to-r from-[#F4A7BB] to-[#D8A47F] px-5 py-2.5 text-sm font-semibold text-[#0B1026] shadow-lg shadow-[#F4A7BB]/20 transition hover:brightness-105"
          >
            <Sparkles className="h-4 w-4" aria-hidden="true" />
            <span>Reveal Today&apos;s Note</span>
          </button>
        </div>
      ) : (
        <motion.div
          initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: reducedMotion ? 0.01 : 0.3 }}
          className="mt-5 rounded-2xl border border-[#F4A7BB]/28 bg-[#17102F]/80 p-5"
        >
          <p className="font-handwriting text-2xl text-[#F4A7BB]">{message.title}</p>
          <p className="mt-2 text-base leading-relaxed text-[#FFF5E9]">{message.message}</p>
          <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-[#C4A7E7]/15 pt-3">
            <p className="text-xs text-[#C4A7E7]">{message.reflection}</p>
            <button
              type="button"
              onClick={() => toggleFavoriteDaily(message.id)}
              aria-pressed={isFavorited}
              className={`inline-flex min-h-10 items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-medium transition ${
                isFavorited
                  ? 'border-[#F4A7BB]/60 bg-[#F4A7BB]/20 text-[#FFF5E9]'
                  : 'border-[#C4A7E7]/25 bg-[#0B1026]/60 text-[#FAF7FF]/85 hover:border-[#F4A7BB]/40'
              }`}
            >
              <Heart
                className={`h-3.5 w-3.5 ${isFavorited ? 'fill-[#F4A7BB] text-[#F4A7BB]' : ''}`}
                aria-hidden="true"
              />
              <span>{isFavorited ? 'Saved to Favorites' : 'Save Note'}</span>
            </button>
          </div>
        </motion.div>
      )}
    </section>
  );
};
