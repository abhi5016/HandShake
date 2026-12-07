import React from 'react';
import { Link } from 'react-router-dom';
import { Gamepad2, Heart, Lock, Sparkles, Stars } from 'lucide-react';
import { motion } from 'framer-motion';
import { useUniverse } from '../hooks/useUniverse';
import { PlaceholderTag } from '../components/PlaceholderTag';

export const SurprisePage: React.FC = () => {
  const { config, surpriseUnlocked, memoryProgress, progress, reducedMotion } = useUniverse();

  if (!surpriseUnlocked) {
    return (
      <div className="pb-8">
        <section className="glass-panel-warm mx-auto max-w-2xl rounded-[2rem] p-6 text-center sm:p-10">
          <div className="mx-auto inline-flex h-16 w-16 items-center justify-center rounded-full border border-[#C4A7E7]/35 bg-[#17102F] text-[#C4A7E7]">
            <Lock className="h-8 w-8" aria-hidden="true" />
          </div>

          <p className="mt-4 text-xs font-semibold tracking-[0.16em] text-[#D8A47F] uppercase">
            Waiting At The Center Of The Sky
          </p>
          <h1 className="font-display mt-1 text-3xl font-semibold text-[#FFF5E9] sm:text-4xl">
            Your Secret Final Surprise
          </h1>
          <p className="mx-auto mt-3 max-w-lg text-sm leading-relaxed text-[#FAF7FF]/85">
            Complete either the <strong>Relationship Quiz</strong> or illuminate every star in{' '}
            <strong>Our Memory Constellation</strong> to unlock this final heart-constellation letter.
          </p>

          <div className="mt-6 grid gap-3 text-left sm:grid-cols-2">
            <Link
              to="/memories"
              className="rounded-2xl border border-[#C4A7E7]/25 bg-[#0B1026]/70 p-4 transition hover:border-[#F4A7BB]/50"
            >
              <div className="flex items-center gap-2 text-sm font-semibold text-[#FFF5E9]">
                <Stars className="h-4 w-4 text-[#F4A7BB]" aria-hidden="true" />
                <span>Memory Constellation</span>
              </div>
              <p className="mt-1 text-xs text-[#C4A7E7]">
                {memoryProgress.discoveredCount} of {memoryProgress.totalCount} stars discovered
              </p>
            </Link>

            <Link
              to="/play"
              className="rounded-2xl border border-[#C4A7E7]/25 bg-[#0B1026]/70 p-4 transition hover:border-[#F4A7BB]/50"
            >
              <div className="flex items-center gap-2 text-sm font-semibold text-[#FFF5E9]">
                <Gamepad2 className="h-4 w-4 text-[#D8A47F]" aria-hidden="true" />
                <span>Our Universe Quiz</span>
              </div>
              <p className="mt-1 text-xs text-[#C4A7E7]">
                {progress.quizCompleted ? 'Completed' : 'Ready to play'}
              </p>
            </Link>
          </div>
        </section>
      </div>
    );
  }

  return (
    <div className="pb-8">
      <motion.section
        initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: reducedMotion ? 0.01 : 0.45 }}
        className="glass-panel-warm mx-auto max-w-3xl rounded-[2rem] p-6 sm:p-10"
      >
        <div className="text-center">
          <div className="flex flex-wrap items-center justify-center gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#F4A7BB]/45 bg-[#F4A7BB]/18 px-3 py-1 text-xs font-semibold tracking-wider text-[#F4A7BB] uppercase">
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Unlocked For {config.recipientNickname}</span>
            </span>
            <PlaceholderTag show={config.finalSurprise.isPlaceholder} label="Template finale" />
          </div>

          <img
            src="/illustrations/heart-constellation.svg"
            alt="Glowing heart constellation crest"
            className={reducedMotion ? 'mx-auto mt-5 w-52' : 'animate-gentle-float mx-auto mt-5 w-52 sm:w-60'}
          />

          <p className="mt-2 text-xs font-medium tracking-[0.16em] text-[#D8A47F] uppercase">
            {config.finalSurprise.subtitle}
          </p>
          <h1 className="font-display mt-2 text-3xl font-semibold text-[#FFF5E9] sm:text-5xl">
            {config.finalSurprise.title}
          </h1>
        </div>

        <article className="mt-7 rounded-3xl border border-[#D8A47F]/35 bg-[#FFF5E9] p-6 text-[#17102F] shadow-2xl sm:p-8">
          <p className="font-handwriting text-3xl font-semibold text-[#301B49]">
            Dearest {config.recipientNickname},
          </p>

          <div className="mt-4 space-y-4 text-sm leading-relaxed text-[#1E1438] sm:text-base">
            {config.finalSurprise.paragraphs.map((p, idx) => (
              <p key={idx}>{p}</p>
            ))}
          </div>

          <div className="mt-6 rounded-2xl border border-[#F4A7BB]/50 bg-[#F4A7BB]/15 p-4">
            <p className="flex items-start gap-2 text-sm font-medium text-[#301B49]">
              <Heart className="mt-0.5 h-4 w-4 shrink-0 fill-[#6A2C4E] text-[#6A2C4E]" aria-hidden="true" />
              <span>{config.finalSurprise.closingPromise}</span>
            </p>
          </div>

          <p className="font-handwriting mt-6 text-2xl text-[#6A2C4E]">
            {config.finalSurprise.signOff}
          </p>
        </article>

        <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
          <Link
            to="/"
            className="inline-flex min-h-12 items-center gap-2 rounded-full bg-gradient-to-r from-[#F4A7BB] to-[#D8A47F] px-7 py-3 text-sm font-semibold text-[#0B1026] shadow-lg shadow-[#F4A7BB]/20"
          >
            <Sparkles className="h-4 w-4" aria-hidden="true" />
            <span>Revisit Our Universe</span>
          </Link>
          <Link
            to="/memories"
            className="inline-flex min-h-11 items-center gap-2 rounded-full border border-[#C4A7E7]/30 bg-[#17102F]/80 px-5 py-2.5 text-sm font-medium text-[#FAF7FF]"
          >
            <span>View Memory Sky</span>
          </Link>
        </div>
      </motion.section>
    </div>
  );
};
