import React from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Compass,
  Gamepad2,
  HeartHandshake,
  Lock,
  Mail,
  RotateCcw,
  Sparkles,
  Stars,
} from 'lucide-react';
import { useUniverse } from '../hooks/useUniverse';
import { DailySurpriseCard } from '../components/DailySurpriseCard';
import { PlaceholderTag } from '../components/PlaceholderTag';
import { RelationshipCounterCard } from '../components/RelationshipCounterCard';

export const HomePage: React.FC = () => {
  const { config, memoryProgress, progress, surpriseUnlocked, replayGiftOpening } = useUniverse();

  const featuredMemory =
    config.memories.find((m) => !progress.discoveredStarIds.includes(m.id)) ??
    config.memories[0];

  const experienceCards = [
    {
      to: '/memories',
      title: 'Memory Constellation',
      subtitle: `${memoryProgress.discoveredCount} of ${memoryProgress.totalCount} stars glowing`,
      description: 'Tap every glowing star in our night sky to unlock hidden moments and artwork.',
      icon: Stars,
      accent: 'from-[#C4A7E7]/20 to-[#301B49]/40',
    },
    {
      to: '/letters',
      title: 'Open When Letters',
      subtitle: `${progress.openedLetterIds.length} of ${config.letters.length} envelopes opened`,
      description: 'Sealed notes written for the days you miss me, need a laugh, or cannot sleep.',
      icon: Mail,
      accent: 'from-[#F4A7BB]/20 to-[#301B49]/40',
    },
    {
      to: '/love-jar',
      title: 'The Love Jar',
      subtitle: `${progress.drawnNoteIds.length} of ${config.appreciationNotes.length} notes pulled`,
      description: 'Pull an appreciation note from our glowing glass jar and favorite the ones you love.',
      icon: HeartHandshake,
      accent: 'from-[#D8A47F]/20 to-[#301B49]/40',
    },
    {
      to: '/play',
      title: 'Quiz & Memory Match',
      subtitle: progress.quizCompleted ? 'Quiz completed' : 'Play to unlock surprise',
      description: 'Test how well you know our universe, or match symbols from our story.',
      icon: Gamepad2,
      accent: 'from-[#C4A7E7]/20 to-[#17102F]/60',
    },
    {
      to: '/future',
      title: 'Our Future Together',
      subtitle: 'Interactive bucket list',
      description: 'Check off dreams, add brand-new wishes, and shape what comes next.',
      icon: Compass,
      accent: 'from-[#F4A7BB]/18 to-[#17102F]/60',
    },
    {
      to: '/surprise',
      title: 'Secret Final Surprise',
      subtitle: surpriseUnlocked ? 'Unlocked & ready' : 'Discover all stars or play quiz',
      description: surpriseUnlocked
        ? 'Your heart-constellation closing letter is glowing.'
        : 'Waiting at the heart of our sky once you finish exploring.',
      icon: surpriseUnlocked ? Sparkles : Lock,
      accent: 'from-[#D8A47F]/24 to-[#301B49]/50',
    },
  ];

  return (
    <div className="space-y-7 pb-6">
      {/* Editorial Hero */}
      <section className="glass-panel-warm relative overflow-hidden rounded-[2rem] p-6 sm:p-9">
        <div className="grid items-center gap-8 lg:grid-cols-[1.25fr_0.75fr]">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#F4A7BB]/35 bg-[#F4A7BB]/14 px-3 py-1 text-xs font-medium tracking-[0.14em] text-[#F4A7BB] uppercase">
                <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Made For {config.recipientNickname}</span>
              </span>
              <PlaceholderTag
                show={config.recipientNicknameIsPlaceholder}
                label="Template nickname"
              />
            </div>

            <h1 className="font-display mt-4 text-4xl leading-[1.08] font-semibold text-[#FFF5E9] sm:text-5xl lg:text-6xl">
              {config.appName}
            </h1>

            <p className="font-handwriting mt-2 text-2xl text-[#D8A47F] sm:text-3xl">
              {config.tagline}
            </p>

            <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[#FAF7FF]/85 sm:text-base">
              {config.openingWelcomeMessage}
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <Link
                to="/memories"
                className="inline-flex min-h-12 items-center gap-2 rounded-full bg-gradient-to-r from-[#F4A7BB] to-[#D8A47F] px-6 py-3 text-sm font-semibold text-[#0B1026] shadow-lg shadow-[#F4A7BB]/20 transition hover:brightness-105"
              >
                <Stars className="h-4 w-4" aria-hidden="true" />
                <span>Explore Memory Constellation</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>

              <button
                type="button"
                onClick={replayGiftOpening}
                className="inline-flex min-h-11 items-center gap-2 rounded-full border border-[#C4A7E7]/30 bg-[#17102F]/80 px-5 py-2.5 text-sm font-medium text-[#FAF7FF] transition hover:border-[#F4A7BB]/55"
              >
                <RotateCcw className="h-4 w-4 text-[#C4A7E7]" aria-hidden="true" />
                <span>Replay Gift Opening</span>
              </button>
            </div>
          </div>

          <Link
            to="/memories"
            aria-label="Open Memory Constellation sky map"
            className="group relative mx-auto flex w-full max-w-xs flex-col items-center rounded-3xl border border-[#C4A7E7]/20 bg-[#0B1026]/55 p-5 text-center transition hover:border-[#F4A7BB]/50"
          >
            <img
              src="/illustrations/heart-constellation.svg"
              alt="Glowing heart-shaped celestial constellation illustration"
              className="w-48 transition duration-300 group-hover:scale-105 sm:w-52"
            />
            <p className="mt-2 text-xs font-medium tracking-[0.14em] text-[#D8A47F] uppercase">
              Discovery Progress
            </p>
            <p className="mt-1 text-sm font-semibold text-[#FFF5E9]">
              {memoryProgress.discoveredCount} of {memoryProgress.totalCount} stars discovered
            </p>
            <div className="mt-2.5 h-2 w-full overflow-hidden rounded-full bg-[#17102F]">
              <div
                className="h-full rounded-full bg-gradient-to-r from-[#C4A7E7] via-[#F4A7BB] to-[#D8A47F] transition-all duration-500"
                style={{ width: `${memoryProgress.percentage}%` }}
              />
            </div>
          </Link>
        </div>
      </section>

      {/* Live Relationship Counter (automatically hides if start date is null/unapproved) */}
      <RelationshipCounterCard />

      {/* Daily Appreciation & Featured Memory */}
      <div className="grid gap-6 lg:grid-cols-2">
        <DailySurpriseCard />

        {featuredMemory && (
          <section
            aria-label="Featured memory star"
            className="glass-panel flex flex-col justify-between rounded-3xl p-5 sm:p-6"
          >
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="text-xs font-medium tracking-[0.16em] text-[#D8A47F] uppercase">
                  Next Star to Illuminate
                </p>
                <PlaceholderTag show={featuredMemory.isPlaceholder} label="Template star" />
              </div>

              <h2 className="font-display mt-2 text-2xl font-semibold text-[#FFF5E9]">
                {featuredMemory.title}
              </h2>
              <p className="mt-1 text-xs text-[#C4A7E7]">{featuredMemory.dateLabel}</p>
              <p className="mt-3 text-sm leading-relaxed text-[#FAF7FF]/85">
                {featuredMemory.description}
              </p>
            </div>

            <div className="mt-5 flex items-center justify-between gap-3 border-t border-[#C4A7E7]/15 pt-4">
              <span className="text-xs text-[#C4A7E7]">
                Category: <strong className="text-[#FFF5E9]">{featuredMemory.category}</strong>
              </span>
              <Link
                to="/memories"
                className="inline-flex min-h-10 items-center gap-1.5 rounded-full border border-[#F4A7BB]/40 bg-[#F4A7BB]/15 px-4 py-1.5 text-xs font-semibold text-[#FFF5E9] transition hover:bg-[#F4A7BB]/25"
              >
                <span>Open Star Map</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>
          </section>
        )}
      </div>

      {/* Inside Jokes & Little Details Corner */}
      {config.insideJokes.length > 0 && (
        <section
          aria-label="Inside jokes and shared details"
          className="glass-panel rounded-3xl p-5 sm:p-6"
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <p className="text-xs font-medium tracking-[0.16em] text-[#D8A47F] uppercase">
                Only We Know
              </p>
              <h2 className="font-display text-2xl font-semibold text-[#FFF5E9]">
                Inside Jokes & Tiny Rituals
              </h2>
            </div>
            <PlaceholderTag show={config.recipientProfile.isPlaceholder} label="Editable details" />
          </div>

          <div className="mt-4 grid gap-4 md:grid-cols-2">
            {config.insideJokes.map((joke) => (
              <div
                key={joke.id}
                className="rounded-2xl border border-[#C4A7E7]/18 bg-[#0B1026]/55 p-4"
              >
                <div className="flex items-center justify-between gap-2">
                  <p className="font-semibold text-[#F4A7BB]">{joke.title}</p>
                  <PlaceholderTag show={joke.isPlaceholder} label="Template" />
                </div>
                <p className="font-handwriting mt-1.5 text-xl text-[#FFF5E9]">{joke.punchline}</p>
                <p className="mt-1.5 text-xs leading-relaxed text-[#C4A7E7]">{joke.context}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Navigation Grid to All Experiences */}
      <section aria-label="Explore all experiences">
        <div className="mb-4 flex items-baseline justify-between gap-2">
          <h2 className="font-display text-2xl font-semibold text-[#FFF5E9] sm:text-3xl">
            Every Room in Our Universe
          </h2>
          <span className="text-xs text-[#C4A7E7]">Tap any card to begin</span>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {experienceCards.map((card) => {
            const Icon = card.icon;
            return (
              <Link
                key={card.to}
                to={card.to}
                className={`glass-panel group flex flex-col justify-between rounded-3xl bg-gradient-to-br ${card.accent} p-5 transition hover:-translate-y-0.5 hover:border-[#F4A7BB]/45`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-[#0B1026]/70 text-[#F4A7BB]">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <span className="rounded-full border border-[#C4A7E7]/20 bg-[#0B1026]/65 px-2.5 py-1 text-[11px] font-medium text-[#C4A7E7]">
                      {card.subtitle}
                    </span>
                  </div>

                  <h3 className="font-display mt-4 text-2xl font-semibold text-[#FFF5E9]">
                    {card.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#FAF7FF]/80">
                    {card.description}
                  </p>
                </div>

                <div className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-[#D8A47F] group-hover:text-[#FFF5E9]">
                  <span>Open</span>
                  <ArrowRight
                    className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </div>
              </Link>
            );
          })}
        </div>
      </section>
    </div>
  );
};
