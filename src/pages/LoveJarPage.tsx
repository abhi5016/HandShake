import React, { useMemo, useState } from 'react';
import { Heart, RefreshCw, Sparkles } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { useUniverse } from '../hooks/useUniverse';
import { PlaceholderTag } from '../components/PlaceholderTag';
import type { AppreciationNote } from '../types/universe';

export const LoveJarPage: React.FC = () => {
  const {
    config,
    progress,
    pickLoveNote,
    resetDrawnNotes,
    toggleFavoriteNote,
    reducedMotion,
  } = useUniverse();

  const [currentNote, setCurrentNote] = useState<AppreciationNote | null>(() => {
    const lastId = progress.drawnNoteIds[progress.drawnNoteIds.length - 1];
    return config.appreciationNotes.find((n) => n.id === lastId) ?? null;
  });
  const [jarExhaustedNotice, setJarExhaustedNotice] = useState(false);

  const remainingCount = Math.max(
    0,
    config.appreciationNotes.length - progress.drawnNoteIds.length,
  );

  const favoriteNotes = useMemo(
    () => config.appreciationNotes.filter((n) => progress.favoriteNoteIds.includes(n.id)),
    [config.appreciationNotes, progress.favoriteNoteIds],
  );

  const handlePickNote = () => {
    const { note, wasResetRequired } = pickLoveNote();
    if (wasResetRequired || !note) {
      setJarExhaustedNotice(true);
      return;
    }
    setJarExhaustedNotice(false);
    setCurrentNote(note);
  };

  const handleRefill = () => {
    resetDrawnNotes();
    setJarExhaustedNotice(false);
    setCurrentNote(null);
  };

  const isCurrentFavorited = currentNote
    ? progress.favoriteNoteIds.includes(currentNote.id)
    : false;

  return (
    <div className="space-y-6 pb-8">
      <section className="glass-panel-warm rounded-3xl p-5 sm:p-7">
        <div className="grid items-center gap-6 md:grid-cols-[0.8fr_1.2fr]">
          <div className="flex flex-col items-center">
            <motion.img
              src="/illustrations/love-jar.svg"
              alt="Luminous glass Love Jar filled with folded appreciation notes"
              className={reducedMotion ? 'w-44 sm:w-52' : 'animate-gentle-float w-44 sm:w-52'}
            />
            <p className="mt-2 text-xs text-[#C4A7E7]">
              <strong className="text-[#FFF5E9]">{remainingCount}</strong> of{' '}
              {config.appreciationNotes.length} notes left in the jar
            </p>
          </div>

          <div>
            <p className="text-xs font-medium tracking-[0.16em] text-[#D8A47F] uppercase">
              Take One Anytime
            </p>
            <h1 className="font-display mt-1 text-3xl font-semibold text-[#FFF5E9] sm:text-4xl">
              The Love Jar
            </h1>
            <p className="mt-2 text-sm leading-relaxed text-[#FAF7FF]/85">
              Every folded note tucked inside celebrates something real I appreciate about you. Notes never repeat until you have pulled every single one.
            </p>

            <div className="mt-5 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={handlePickNote}
                className="inline-flex min-h-12 items-center gap-2 rounded-full bg-gradient-to-r from-[#F4A7BB] to-[#D8A47F] px-6 py-3 text-sm font-semibold text-[#0B1026] shadow-lg shadow-[#F4A7BB]/20 transition hover:brightness-105"
              >
                <Sparkles className="h-4 w-4" aria-hidden="true" />
                <span>Pick a Little Love</span>
              </button>

              {(remainingCount === 0 || progress.drawnNoteIds.length > 0) && (
                <button
                  type="button"
                  onClick={handleRefill}
                  className="inline-flex min-h-11 items-center gap-2 rounded-full border border-[#C4A7E7]/30 bg-[#17102F]/80 px-5 py-2.5 text-sm font-medium text-[#FAF7FF] transition hover:border-[#F4A7BB]/55"
                >
                  <RefreshCw className="h-4 w-4 text-[#C4A7E7]" aria-hidden="true" />
                  <span>Refill the Jar</span>
                </button>
              )}
            </div>

            <div className="mt-6 min-h-[150px]">
              <AnimatePresence mode="wait">
                {jarExhaustedNotice ? (
                  <motion.div
                    key="jar-empty"
                    initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="rounded-2xl border border-[#D8A47F]/40 bg-[#0B1026]/70 p-5"
                  >
                    <p className="font-display text-xl font-semibold text-[#FFF5E9]">
                      You read every note in the jar!
                    </p>
                    <p className="mt-1 text-sm text-[#C4A7E7]">
                      Tap &ldquo;Refill the Jar&rdquo; above to shuffle all {config.appreciationNotes.length} appreciation notes back in.
                    </p>
                  </motion.div>
                ) : currentNote ? (
                  <motion.div
                    key={currentNote.id}
                    initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 14, scale: 0.96 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={reducedMotion ? { opacity: 0 } : { opacity: 0, y: -10 }}
                    transition={{ duration: reducedMotion ? 0.01 : 0.28 }}
                    className="rounded-2xl border border-[#D8A47F]/40 bg-[#FFF5E9] p-5 text-[#17102F] shadow-xl"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="rounded-full bg-[#301B49]/12 px-3 py-0.5 text-xs font-semibold text-[#301B49]">
                        {currentNote.tag}
                      </span>
                      {currentNote.isPlaceholder && (
                        <span className="text-[11px] font-medium text-[#6A2C4E]">
                          Template Note · Edit in config
                        </span>
                      )}
                    </div>

                    <p className="mt-3 text-base leading-relaxed font-medium text-[#17102F] sm:text-lg">
                      {currentNote.text}
                    </p>

                    <div className="mt-4 flex items-center justify-between border-t border-[#301B49]/15 pt-3">
                      <span className="font-handwriting text-lg text-[#6A2C4E]">
                        — {config.senderName}
                      </span>
                      <button
                        type="button"
                        onClick={() => toggleFavoriteNote(currentNote.id)}
                        aria-pressed={isCurrentFavorited}
                        className={`inline-flex min-h-10 items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-semibold transition ${
                          isCurrentFavorited
                            ? 'border-[#6A2C4E] bg-[#F4A7BB]/45 text-[#301B49]'
                            : 'border-[#301B49]/25 bg-white/70 text-[#301B49] hover:bg-[#F4A7BB]/20'
                        }`}
                      >
                        <Heart
                          className={`h-3.5 w-3.5 ${
                            isCurrentFavorited ? 'fill-[#6A2C4E] text-[#6A2C4E]' : ''
                          }`}
                          aria-hidden="true"
                        />
                        <span>{isCurrentFavorited ? 'Saved' : 'Save Favorite'}</span>
                      </button>
                    </div>
                  </motion.div>
                ) : (
                  <div className="rounded-2xl border border-dashed border-[#C4A7E7]/30 bg-[#0B1026]/45 p-5 text-sm text-[#C4A7E7]">
                    Press <strong className="text-[#FFF5E9]">&ldquo;Pick a Little Love&rdquo;</strong> to pull your first glowing note.
                  </div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </section>

      {/* Saved Favorite Notes */}
      <section aria-label="Saved favorite love notes" className="glass-panel rounded-3xl p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="font-display text-2xl font-semibold text-[#FFF5E9]">
              Saved Favorites ({favoriteNotes.length})
            </h2>
            <p className="text-xs text-[#C4A7E7]">
              Stored in this browser so your favorite reminders stay easy to find.
            </p>
          </div>
          <PlaceholderTag show={config.appreciationNotes.some((n) => n.isPlaceholder)} label="Template notes" />
        </div>

        {favoriteNotes.length === 0 ? (
          <p className="mt-4 text-sm text-[#C4A7E7]">
            No favorites saved yet—tap &ldquo;Save Favorite&rdquo; on any note you pull from the jar.
          </p>
        ) : (
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            {favoriteNotes.map((note) => (
              <div
                key={note.id}
                className="flex flex-col justify-between rounded-2xl border border-[#F4A7BB]/30 bg-[#0B1026]/65 p-4"
              >
                <div>
                  <span className="text-[11px] font-semibold tracking-wider text-[#F4A7BB] uppercase">
                    {note.tag}
                  </span>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#FFF5E9]">{note.text}</p>
                </div>
                <button
                  type="button"
                  onClick={() => toggleFavoriteNote(note.id)}
                  className="mt-3 self-start text-xs font-medium text-[#C4A7E7] underline underline-offset-4 hover:text-[#F4A7BB]"
                >
                  Remove from favorites
                </button>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
};
