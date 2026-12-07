import React, { useState } from 'react';
import { Gift, Heart, SkipForward, Sparkles } from 'lucide-react';
import { motion } from 'framer-motion';
import { useUniverse } from '../hooks/useUniverse';
import { PlaceholderTag } from './PlaceholderTag';
import { StarfieldBackground } from './StarfieldBackground';

export const GiftOpeningExperience: React.FC = () => {
  const { config, openGift, reducedMotion, triggerChime } = useUniverse();
  const [stage, setStage] = useState<'sealed' | 'revealed'>('sealed');

  const handleOpenBox = () => {
    triggerChime(1.0);
    setStage('revealed');
  };

  const handleSkipOrEnter = () => {
    triggerChime(1.22);
    openGift();
  };

  return (
    <div className="relative flex min-h-dvh flex-col items-center justify-center overflow-hidden px-4 py-10">
      <StarfieldBackground />

      <div className="relative z-10 w-full max-w-xl">
        {stage === 'sealed' ? (
          <motion.div
            initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: reducedMotion ? 0.01 : 0.45 }}
            className="glass-panel-warm rounded-[2rem] p-6 text-center sm:p-10"
          >
            <div className="flex flex-wrap items-center justify-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#F4A7BB]/35 bg-[#F4A7BB]/12 px-3 py-1 text-xs font-medium tracking-wider text-[#F4A7BB] uppercase">
                <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                <span>For {config.recipientNickname}</span>
              </span>
              <PlaceholderTag
                show={config.recipientNicknameIsPlaceholder}
                label="Nickname template"
              />
            </div>

            <div className="mx-auto mt-6 w-56 sm:w-64">
              <motion.img
                src="/illustrations/celestial-gift-box.svg"
                alt="Handcrafted midnight and rose-gold celestial gift box"
                className={reducedMotion ? 'w-full' : 'animate-gentle-float w-full'}
                whileHover={reducedMotion ? undefined : { scale: 1.04 }}
              />
            </div>

            <h1 className="font-display mt-4 text-3xl leading-tight font-semibold text-[#FFF5E9] sm:text-5xl">
              {config.openingHeadline}
            </h1>

            <p className="mt-3 text-sm leading-relaxed text-[#C4A7E7] sm:text-base">
              {config.tagline}
            </p>

            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <button
                type="button"
                onClick={handleOpenBox}
                className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#F4A7BB] via-[#E9A59B] to-[#D8A47F] px-7 py-3 text-base font-semibold text-[#0B1026] shadow-xl shadow-[#F4A7BB]/25 transition hover:brightness-105 sm:w-auto"
              >
                <Gift className="h-5 w-5" aria-hidden="true" />
                <span>Open Your Gift</span>
              </button>

              <button
                type="button"
                onClick={handleSkipOrEnter}
                className="inline-flex min-h-11 w-full items-center justify-center gap-1.5 rounded-full border border-[#C4A7E7]/30 bg-[#17102F]/70 px-5 py-2.5 text-sm font-medium text-[#FAF7FF]/85 transition hover:border-[#F4A7BB]/50 sm:w-auto"
              >
                <SkipForward className="h-4 w-4" aria-hidden="true" />
                <span>Skip Animation</span>
              </button>
            </div>
          </motion.div>
        ) : (
          <motion.div
            initial={reducedMotion ? { opacity: 1 } : { opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: reducedMotion ? 0.01 : 0.45 }}
            className="glass-panel-warm rounded-[2rem] p-6 text-center sm:p-10"
          >
            <div className="mx-auto inline-flex h-16 w-16 items-center justify-center rounded-full border border-[#F4A7BB]/45 bg-[#F4A7BB]/18 text-[#F4A7BB]">
              <Heart className="h-8 w-8 fill-[#F4A7BB]" aria-hidden="true" />
            </div>

            <p className="font-handwriting mt-4 text-3xl text-[#F4A7BB]">
              Dear {config.recipientNickname},
            </p>

            <h1 className="font-display mt-2 text-3xl font-semibold text-[#FFF5E9] sm:text-4xl">
              Welcome to {config.appName}
            </h1>

            <p className="mt-4 text-base leading-relaxed text-[#FAF7FF]/90">
              {config.openingWelcomeMessage}
            </p>

            <p className="font-handwriting mt-5 text-2xl text-[#D8A47F]">
              With love, {config.senderName}
            </p>

            <div className="mt-8">
              <button
                type="button"
                onClick={handleSkipOrEnter}
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#C4A7E7] via-[#F4A7BB] to-[#D8A47F] px-8 py-3 text-base font-semibold text-[#0B1026] shadow-xl shadow-[#C4A7E7]/20 transition hover:brightness-105"
              >
                <Sparkles className="h-5 w-5" aria-hidden="true" />
                <span>Step Inside Our Sky</span>
              </button>
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
};
