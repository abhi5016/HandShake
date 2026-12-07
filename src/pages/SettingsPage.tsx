import React, { useMemo, useState } from 'react';
import {
  AlertTriangle,
  Heart,
  RotateCcw,
  ShieldCheck,
  Sparkles,
  Trash2,
  Volume2,
} from 'lucide-react';
import { useUniverse } from '../hooks/useUniverse';
import { AccessibleModal } from '../components/AccessibleModal';

export const SettingsPage: React.FC = () => {
  const {
    config,
    validation,
    progress,
    storageAvailable,
    recoveredFromCorruption,
    setReducedMotionOverride,
    toggleSound,
    replayGiftOpening,
    resetAllProgress,
  } = useUniverse();

  const [confirmResetOpen, setConfirmResetOpen] = useState(false);

  const favoriteLoveNotes = useMemo(
    () => config.appreciationNotes.filter((n) => progress.favoriteNoteIds.includes(n.id)),
    [config.appreciationNotes, progress.favoriteNoteIds],
  );

  const favoriteDailyNotes = useMemo(
    () => config.dailyMessages.filter((d) => progress.favoriteDailyIds.includes(d.id)),
    [config.dailyMessages, progress.favoriteDailyIds],
  );

  const handleConfirmReset = () => {
    resetAllProgress();
    setConfirmResetOpen(false);
  };

  return (
    <div className="space-y-6 pb-8">
      <section className="glass-panel-warm rounded-3xl p-5 sm:p-7">
        <p className="text-xs font-medium tracking-[0.16em] text-[#D8A47F] uppercase">
          Experience & Keepsakes
        </p>
        <h1 className="font-display mt-1 text-3xl font-semibold text-[#FFF5E9] sm:text-4xl">
          Settings & About This Gift
        </h1>
        <p className="mt-1.5 text-sm text-[#C4A7E7]">
          Adjust animation comfort, optional ambient audio, saved favorites, and browser storage.
        </p>
      </section>

      {/* Motion & Audio Preferences */}
      <section aria-label="Comfort and audio preferences" className="grid gap-5 md:grid-cols-2">
        <div className="glass-panel rounded-3xl p-5 sm:p-6">
          <h2 className="font-display text-2xl font-semibold text-[#FFF5E9]">
            Animation Comfort
          </h2>
          <p className="mt-1 text-xs text-[#C4A7E7]">
            Choose how celestial motion and transitions behave.
          </p>

          <div className="mt-4 grid gap-2" role="radiogroup" aria-label="Animation preference">
            {[
              { id: 'system', label: 'Match Device Setting (Recommended)' },
              { id: 'reduce', label: 'Reduced Motion (Calm & Minimal)' },
              { id: 'full', label: 'Full Celestial Animations' },
            ].map((option) => {
              const active = progress.preferences.reducedMotionOverride === option.id;
              return (
                <button
                  key={option.id}
                  type="button"
                  role="radio"
                  aria-checked={active}
                  onClick={() =>
                    setReducedMotionOverride(
                      option.id as 'system' | 'reduce' | 'full',
                    )
                  }
                  className={`flex min-h-11 items-center justify-between rounded-2xl border px-4 py-2 text-left text-sm transition ${
                    active
                      ? 'border-[#F4A7BB] bg-[#301B49] font-semibold text-[#FFF5E9]'
                      : 'border-[#C4A7E7]/20 bg-[#0B1026]/70 text-[#C4A7E7] hover:border-[#F4A7BB]/40'
                  }`}
                >
                  <span>{option.label}</span>
                  <span
                    aria-hidden="true"
                    className={`h-3 w-3 rounded-full ${
                      active ? 'bg-[#F4A7BB]' : 'border border-[#C4A7E7]/45'
                    }`}
                  />
                </button>
              );
            })}
          </div>
        </div>

        <div className="glass-panel flex flex-col justify-between rounded-3xl p-5 sm:p-6">
          <div>
            <h2 className="font-display text-2xl font-semibold text-[#FFF5E9]">
              Optional Sound & Gift Replay
            </h2>
            <p className="mt-1 text-xs text-[#C4A7E7]">
              Audio never plays automatically. The entire experience works silently without sound.
            </p>

            <div className="mt-4 flex items-center justify-between rounded-2xl border border-[#C4A7E7]/20 bg-[#0B1026]/70 p-4">
              <div className="flex items-center gap-3">
                <Volume2 className="h-5 w-5 text-[#F4A7BB]" aria-hidden="true" />
                <div>
                  <p className="text-sm font-semibold text-[#FFF5E9]">Ambient Chimes & Pad</p>
                  <p className="text-xs text-[#C4A7E7]">Original synthesized celestial audio</p>
                </div>
              </div>

              <button
                type="button"
                role="switch"
                aria-checked={progress.preferences.soundEnabled}
                onClick={toggleSound}
                className={`min-h-10 rounded-full px-4 py-1.5 text-xs font-semibold transition ${
                  progress.preferences.soundEnabled
                    ? 'bg-[#F4A7BB] text-[#0B1026]'
                    : 'border border-[#C4A7E7]/30 bg-[#17102F] text-[#C4A7E7]'
                }`}
              >
                {progress.preferences.soundEnabled ? 'On' : 'Off'}
              </button>
            </div>
          </div>

          <button
            type="button"
            onClick={replayGiftOpening}
            className="mt-4 inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-[#D8A47F]/40 bg-[#D8A47F]/15 px-5 py-2.5 text-sm font-semibold text-[#FFF5E9] transition hover:bg-[#D8A47F]/25"
          >
            <RotateCcw className="h-4 w-4 text-[#D8A47F]" aria-hidden="true" />
            <span>Replay Gift Opening Animation</span>
          </button>
        </div>
      </section>

      {/* Saved Favorites Overview */}
      <section aria-label="Saved favorites" className="glass-panel rounded-3xl p-5 sm:p-6">
        <div className="flex items-center gap-2.5">
          <Heart className="h-5 w-5 text-[#F4A7BB]" aria-hidden="true" />
          <h2 className="font-display text-2xl font-semibold text-[#FFF5E9]">
            Saved Favorites ({favoriteLoveNotes.length + favoriteDailyNotes.length})
          </h2>
        </div>

        {favoriteLoveNotes.length + favoriteDailyNotes.length === 0 ? (
          <p className="mt-3 text-sm text-[#C4A7E7]">
            Favorite notes from The Love Jar or Today&apos;s Daily Surprise will gather here.
          </p>
        ) : (
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            {favoriteLoveNotes.map((note) => (
              <div
                key={note.id}
                className="rounded-2xl border border-[#F4A7BB]/25 bg-[#0B1026]/65 p-4 text-sm text-[#FFF5E9]"
              >
                <span className="text-[11px] font-semibold text-[#F4A7BB] uppercase">
                  Love Jar · {note.tag}
                </span>
                <p className="mt-1">{note.text}</p>
              </div>
            ))}
            {favoriteDailyNotes.map((daily) => (
              <div
                key={daily.id}
                className="rounded-2xl border border-[#D8A47F]/25 bg-[#0B1026]/65 p-4 text-sm text-[#FFF5E9]"
              >
                <span className="text-[11px] font-semibold text-[#D8A47F] uppercase">
                  Daily Note · {daily.title}
                </span>
                <p className="mt-1">{daily.message}</p>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Personalization Readiness & Privacy */}
      <section aria-label="Personalization readiness and privacy" className="grid gap-5 md:grid-cols-2">
        <div className="glass-panel rounded-3xl p-5 sm:p-6">
          <div className="flex items-center gap-2.5">
            <Sparkles className="h-5 w-5 text-[#D8A47F]" aria-hidden="true" />
            <h2 className="font-display text-2xl font-semibold text-[#FFF5E9]">
              Personalization Readiness
            </h2>
          </div>
          <p className="mt-2 text-sm leading-relaxed text-[#FAF7FF]/85">
            All content reads from{' '}
            <code className="rounded bg-[#0B1026] px-1.5 py-0.5 text-[#F4A7BB]">
              src/config/universeConfig.ts
            </code>
            .
          </p>
          <ul className="mt-3 space-y-2 text-xs text-[#C4A7E7]">
            <li>
              • Editable template items remaining:{' '}
              <strong className="text-[#FFF5E9]">{validation.placeholderCount}</strong> of{' '}
              {validation.totalPersonalizableSections}
            </li>
            <li>
              • Live relationship counter:{' '}
              <strong className="text-[#FFF5E9]">
                {config.relationshipStartDate
                  ? `Active (${config.relationshipStartDate})`
                  : 'Hidden until approved start date is added'}
              </strong>
            </li>
            <li>
              • Configuration schema check:{' '}
              <strong className="text-[#FFF5E9]">
                {validation.isValid ? 'Valid' : `${validation.warnings.length} warning(s)`}
              </strong>
            </li>
          </ul>
        </div>

        <div className="glass-panel rounded-3xl p-5 sm:p-6">
          <div className="flex items-center gap-2.5">
            <ShieldCheck className="h-5 w-5 text-[#C4A7E7]" aria-hidden="true" />
            <h2 className="font-display text-2xl font-semibold text-[#FFF5E9]">
              Privacy & Storage Info
            </h2>
          </div>
          <ul className="mt-3 space-y-2 text-xs leading-relaxed text-[#C4A7E7]">
            <li>
              • <strong className="text-[#FFF5E9]">Browser-only state:</strong> Progress, favorites, and custom dreams are saved in this browser&apos;s <code className="text-[#FFF5E9]">LocalStorage</code> ({storageAvailable ? 'active' : 'memory fallback active'}).
              {recoveredFromCorruption ? ' (Recovered cleanly from prior corrupted storage.)' : ''}
            </li>
            <li>
              • <strong className="text-[#FFF5E9]">Zero tracking:</strong> No analytics, cookies, accounts, or backend data collection.
            </li>
            <li>
              • <strong className="text-[#FFF5E9]">Public visibility notice:</strong> Static frontend apps deployed on a public link can be viewed by anyone with the URL; <code className="text-[#FFF5E9]">noindex</code> only discourages search engines and does not make content private.
            </li>
          </ul>
        </div>
      </section>

      {/* About & Reset */}
      <section className="glass-panel flex flex-col justify-between gap-4 rounded-3xl p-5 sm:flex-row sm:items-center sm:p-6">
        <div>
          <h2 className="font-display text-2xl font-semibold text-[#FFF5E9]">
            About {config.appName}
          </h2>
          <p className="mt-1 text-xs text-[#C4A7E7]">
            Crafted with love by {config.senderName} · &ldquo;{config.tagline}&rdquo;
          </p>
        </div>

        <button
          type="button"
          onClick={() => setConfirmResetOpen(true)}
          className="inline-flex min-h-11 shrink-0 items-center justify-center gap-2 rounded-full border border-[#F4A7BB]/45 bg-[#F4A7BB]/15 px-5 py-2.5 text-sm font-semibold text-[#FFF5E9] transition hover:bg-[#F4A7BB]/25"
        >
          <Trash2 className="h-4 w-4 text-[#F4A7BB]" aria-hidden="true" />
          <span>Reset Local Progress</span>
        </button>
      </section>

      <AccessibleModal
        isOpen={confirmResetOpen}
        onClose={() => setConfirmResetOpen(false)}
        title="Reset Saved Progress?"
        subtitle="Confirm Action"
      >
        <div className="space-y-4">
          <div className="flex items-start gap-3 rounded-2xl border border-[#F4A7BB]/35 bg-[#F4A7BB]/10 p-4 text-sm text-[#FFF5E9]">
            <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-[#F4A7BB]" aria-hidden="true" />
            <p>
              This clears discovered memory stars, opened envelopes, saved favorites, quiz history, and custom bucket-list items stored in this browser.
            </p>
          </div>

          <div className="flex flex-wrap justify-end gap-3">
            <button
              type="button"
              onClick={() => setConfirmResetOpen(false)}
              className="min-h-11 rounded-full border border-[#C4A7E7]/30 px-5 py-2 text-sm font-medium text-[#FAF7FF]"
            >
              Keep My Progress
            </button>
            <button
              type="button"
              onClick={handleConfirmReset}
              className="min-h-11 rounded-full bg-[#F4A7BB] px-5 py-2 text-sm font-semibold text-[#0B1026]"
            >
              Yes, Reset Everything
            </button>
          </div>
        </div>
      </AccessibleModal>
    </div>
  );
};
