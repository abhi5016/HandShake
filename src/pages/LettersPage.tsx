import React, { useState } from 'react';
import { Check, Mail, MailOpen } from 'lucide-react';
import { useUniverse } from '../hooks/useUniverse';
import { AccessibleModal } from '../components/AccessibleModal';
import { PlaceholderTag } from '../components/PlaceholderTag';
import type { OpenWhenLetter } from '../types/universe';

export const LettersPage: React.FC = () => {
  const { config, progress, openLetter } = useUniverse();
  const [activeLetter, setActiveLetter] = useState<OpenWhenLetter | null>(null);

  const handleOpenEnvelope = (letter: OpenWhenLetter) => {
    openLetter(letter.id);
    setActiveLetter(letter);
  };

  const sealBadgeClass = (accent: OpenWhenLetter['sealAccent']) => {
    switch (accent) {
      case 'rose':
        return 'bg-[#F4A7BB]/20 text-[#F4A7BB] border-[#F4A7BB]/45';
      case 'gold':
        return 'bg-[#D8A47F]/20 text-[#D8A47F] border-[#D8A47F]/45';
      default:
        return 'bg-[#C4A7E7]/20 text-[#C4A7E7] border-[#C4A7E7]/45';
    }
  };

  return (
    <div className="space-y-6 pb-8">
      <section className="glass-panel-warm rounded-3xl p-5 sm:p-7">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-xs font-medium tracking-[0.16em] text-[#D8A47F] uppercase">
              Sealed For Every Mood
            </p>
            <h1 className="font-display mt-1 text-3xl font-semibold text-[#FFF5E9] sm:text-4xl">
              Open When Letters
            </h1>
            <p className="mt-1.5 text-sm text-[#C4A7E7]">
              Break the wax seal on any envelope whenever the moment calls for it.{' '}
              <strong className="text-[#FFF5E9]">
                {progress.openedLetterIds.length} of {config.letters.length} opened.
              </strong>
            </p>
          </div>

          <img
            src="/illustrations/wax-seal-envelope.svg"
            alt="Celestial envelope sealed with a star-crested wax stamp"
            className="hidden h-24 w-32 shrink-0 sm:block"
          />
        </div>
      </section>

      <section aria-label="Open When envelopes" className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {config.letters.map((letter) => {
          const isOpened = progress.openedLetterIds.includes(letter.id);
          return (
            <button
              key={letter.id}
              type="button"
              data-testid={`envelope-${letter.id}`}
              onClick={() => handleOpenEnvelope(letter)}
              className={`glass-panel group flex min-h-44 flex-col justify-between rounded-3xl p-5 text-left transition hover:-translate-y-0.5 hover:border-[#F4A7BB]/55 ${
                isOpened ? 'border-[#F4A7BB]/35' : ''
              }`}
            >
              <div className="flex items-start justify-between gap-2">
                <span
                  className={`inline-flex h-11 w-11 items-center justify-center rounded-2xl border ${sealBadgeClass(
                    letter.sealAccent,
                  )}`}
                >
                  {isOpened ? (
                    <MailOpen className="h-5 w-5" aria-hidden="true" />
                  ) : (
                    <Mail className="h-5 w-5" aria-hidden="true" />
                  )}
                </span>

                <span
                  className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-medium ${
                    isOpened
                      ? 'bg-[#F4A7BB]/18 text-[#F4A7BB]'
                      : 'border border-[#C4A7E7]/25 bg-[#0B1026]/70 text-[#C4A7E7]'
                  }`}
                >
                  {isOpened && <Check className="h-3 w-3" aria-hidden="true" />}
                  <span>{isOpened ? 'Opened' : 'Wax Sealed'}</span>
                </span>
              </div>

              <div className="mt-4">
                <p className="text-[11px] font-medium tracking-[0.14em] text-[#D8A47F] uppercase">
                  {letter.category}
                </p>
                <h2 className="font-display mt-1 text-2xl font-semibold text-[#FFF5E9] group-hover:text-[#F4A7BB]">
                  {letter.prompt}
                </h2>
              </div>

              <p className="mt-4 text-xs font-semibold text-[#C4A7E7]">
                {isOpened ? 'Read again →' : 'Break seal & open →'}
              </p>
            </button>
          );
        })}
      </section>

      <AccessibleModal
        isOpen={Boolean(activeLetter)}
        onClose={() => setActiveLetter(null)}
        title={activeLetter?.prompt ?? ''}
        subtitle={activeLetter?.category}
      >
        {activeLetter && (
          <article className="space-y-4">
            <PlaceholderTag show={activeLetter.isPlaceholder} />

            <div className="rounded-2xl border border-[#D8A47F]/30 bg-[#FFF5E9] p-6 text-[#17102F] shadow-inner">
              <p className="font-handwriting text-2xl font-semibold text-[#301B49]">
                {activeLetter.salutation}
              </p>

              <div className="mt-4 space-y-3 text-sm leading-relaxed text-[#1E1438] sm:text-base">
                {activeLetter.paragraphs.map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
              </div>

              <p className="font-handwriting mt-6 text-2xl text-[#6A2C4E]">
                {activeLetter.signOff}
              </p>
            </div>

            <div className="flex justify-end">
              <button
                type="button"
                onClick={() => setActiveLetter(null)}
                className="inline-flex min-h-11 items-center rounded-full border border-[#C4A7E7]/30 bg-[#17102F] px-5 py-2 text-sm font-semibold text-[#FFF5E9] hover:border-[#F4A7BB]/55"
              >
                Fold Envelope Back
              </button>
            </div>
          </article>
        )}
      </AccessibleModal>
    </div>
  );
};
