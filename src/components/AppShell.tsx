import React, { useState } from 'react';
import { NavLink, useLocation, useNavigate } from 'react-router-dom';
import {
  Compass,
  Gamepad2,
  HeartHandshake,
  Home,
  Lock,
  Mail,
  MoreHorizontal,
  Settings,
  Sparkles,
  Stars,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { useUniverse } from '../hooks/useUniverse';
import { AccessibleModal } from './AccessibleModal';
import { StarfieldBackground } from './StarfieldBackground';

const DESKTOP_LINKS = [
  { to: '/', label: 'Home', icon: Home },
  { to: '/memories', label: 'Memories', icon: Stars },
  { to: '/letters', label: 'Letters', icon: Mail },
  { to: '/love-jar', label: 'Love Jar', icon: HeartHandshake },
  { to: '/play', label: 'Play', icon: Gamepad2 },
  { to: '/future', label: 'Future', icon: Compass },
];

export const AppShell: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { config, progress, surpriseUnlocked, toggleSound, validation } = useUniverse();
  const [moreOpen, setMoreOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const isMoreRoute =
    location.pathname === '/love-jar' ||
    location.pathname === '/future' ||
    location.pathname === '/surprise' ||
    location.pathname === '/settings';

  const handleMoreNavigate = (path: string) => {
    setMoreOpen(false);
    navigate(path);
  };

  return (
    <div className="relative min-h-dvh pb-24 md:pb-12">
      <StarfieldBackground />

      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-full focus:bg-[#FFF5E9] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-[#0B1026]"
      >
        Skip to main content
      </a>

      <header className="sticky top-0 z-30 border-b border-[#C4A7E7]/15 bg-[#0B1026]/80 backdrop-blur-xl">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3 sm:px-6">
          <NavLink
            to="/"
            className="flex min-h-11 items-center gap-2.5 rounded-full pr-2 text-left"
          >
            <img
              src="/icons/favicon.svg"
              alt=""
              className="h-9 w-9 shrink-0 rounded-xl border border-[#C4A7E7]/30"
            />
            <div className="min-w-0">
              <span className="font-display block truncate text-lg font-semibold text-[#FFF5E9] sm:text-xl">
                {config.appName}
              </span>
              <span className="hidden text-[11px] tracking-wider text-[#C4A7E7] sm:block">
                For {config.recipientNickname}
              </span>
            </div>
          </NavLink>

          <nav aria-label="Primary navigation" className="hidden items-center gap-1 md:flex">
            {DESKTOP_LINKS.map((item) => {
              const Icon = item.icon;
              return (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.to === '/'}
                  className={({ isActive }) =>
                    `inline-flex min-h-10 items-center gap-1.5 rounded-full px-3.5 py-1.5 text-sm font-medium transition ${
                      isActive
                        ? 'bg-[#301B49] text-[#FFF5E9] ring-1 ring-[#F4A7BB]/45'
                        : 'text-[#FAF7FF]/80 hover:bg-[#17102F] hover:text-[#FFF5E9]'
                    }`
                  }
                >
                  <Icon className="h-4 w-4" aria-hidden="true" />
                  <span>{item.label}</span>
                </NavLink>
              );
            })}
          </nav>

          <div className="flex items-center gap-2">
            <NavLink
              to="/surprise"
              className={({ isActive }) =>
                `inline-flex min-h-10 items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-semibold transition sm:text-sm ${
                  surpriseUnlocked
                    ? isActive
                      ? 'border-[#F4A7BB] bg-[#F4A7BB]/25 text-[#FFF5E9]'
                      : 'border-[#F4A7BB]/45 bg-[#F4A7BB]/15 text-[#FFF5E9] hover:bg-[#F4A7BB]/25'
                    : 'border-[#C4A7E7]/25 bg-[#17102F]/80 text-[#C4A7E7] hover:border-[#C4A7E7]/45'
                }`
              }
            >
              {surpriseUnlocked ? (
                <Sparkles className="h-4 w-4 text-[#F4A7BB]" aria-hidden="true" />
              ) : (
                <Lock className="h-4 w-4 text-[#C4A7E7]" aria-hidden="true" />
              )}
              <span className="hidden sm:inline">
                {surpriseUnlocked ? 'Final Surprise' : 'Surprise Locked'}
              </span>
              <span className="sm:hidden">Surprise</span>
            </NavLink>

            <button
              type="button"
              onClick={toggleSound}
              aria-label={
                progress.preferences.soundEnabled
                  ? 'Mute gentle sound effects'
                  : 'Enable gentle sound effects'
              }
              aria-pressed={progress.preferences.soundEnabled}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#C4A7E7]/25 bg-[#17102F]/80 text-[#FAF7FF] transition hover:border-[#F4A7BB]/50"
            >
              {progress.preferences.soundEnabled ? (
                <Volume2 className="h-4 w-4 text-[#F4A7BB]" aria-hidden="true" />
              ) : (
                <VolumeX className="h-4 w-4 text-[#C4A7E7]" aria-hidden="true" />
              )}
            </button>

            <NavLink
              to="/settings"
              aria-label="Settings and gift info"
              className={({ isActive }) =>
                `hidden h-10 w-10 items-center justify-center rounded-full border transition md:inline-flex ${
                  isActive
                    ? 'border-[#F4A7BB]/60 bg-[#301B49] text-[#FFF5E9]'
                    : 'border-[#C4A7E7]/25 bg-[#17102F]/80 text-[#FAF7FF] hover:border-[#F4A7BB]/50'
                }`
              }
            >
              <Settings className="h-4 w-4" aria-hidden="true" />
            </NavLink>
          </div>
        </div>
      </header>

      <main id="main-content" className="relative z-10 mx-auto max-w-6xl px-4 pt-6 sm:px-6 sm:pt-8">
        {validation.placeholderCount > 0 && (
          <div className="mb-6 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#D8A47F]/30 bg-[#17102F]/80 px-4 py-2.5 text-xs text-[#FFF5E9]/90">
            <span>
              <strong>Template Preview Active:</strong> {validation.placeholderCount} editable personalization items remain in{' '}
              <code className="rounded bg-[#0B1026] px-1.5 py-0.5 text-[#F4A7BB]">
                src/config/universeConfig.ts
              </code>
              <span>.</span>
            </span>
            <NavLink
              to="/settings"
              className="font-semibold text-[#D8A47F] underline underline-offset-4 hover:text-[#FFF5E9]"
            >
              View readiness checklist
            </NavLink>
          </div>
        )}
        {children}
      </main>

      {/* Mobile Bottom Navigation — Home | Memories | Letters | Play | More */}
      <nav
        aria-label="Mobile navigation"
        className="safe-bottom-nav fixed inset-x-0 bottom-0 z-40 border-t border-[#C4A7E7]/20 bg-[#0B1026]/95 px-2 pt-1.5 backdrop-blur-xl md:hidden"
      >
        <div className="mx-auto grid max-w-md grid-cols-5 gap-1">
          {[
            { to: '/', label: 'Home', icon: Home },
            { to: '/memories', label: 'Memories', icon: Stars },
            { to: '/letters', label: 'Letters', icon: Mail },
            { to: '/play', label: 'Play', icon: Gamepad2 },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  `flex min-h-12 flex-col items-center justify-center gap-0.5 rounded-2xl px-1 py-1 text-[11px] font-medium transition ${
                    isActive
                      ? 'bg-[#301B49] text-[#FFF5E9] ring-1 ring-[#F4A7BB]/40'
                      : 'text-[#C4A7E7] hover:text-[#FFF5E9]'
                  }`
                }
              >
                <Icon className="h-4 w-4" aria-hidden="true" />
                <span>{item.label}</span>
              </NavLink>
            );
          })}

          <button
            type="button"
            onClick={() => setMoreOpen(true)}
            aria-expanded={moreOpen}
            className={`flex min-h-12 flex-col items-center justify-center gap-0.5 rounded-2xl px-1 py-1 text-[11px] font-medium transition ${
              isMoreRoute
                ? 'bg-[#301B49] text-[#FFF5E9] ring-1 ring-[#F4A7BB]/40'
                : 'text-[#C4A7E7] hover:text-[#FFF5E9]'
            }`}
          >
            <MoreHorizontal className="h-4 w-4" aria-hidden="true" />
            <span>More</span>
          </button>
        </div>
      </nav>

      <AccessibleModal
        isOpen={moreOpen}
        onClose={() => setMoreOpen(false)}
        title="More In Our Universe"
        subtitle="Explore Every Corner"
      >
        <div className="grid gap-3">
          {[
            {
              to: '/love-jar',
              title: 'The Love Jar',
              desc: 'Pull a gentle appreciation note whenever you need one.',
              icon: HeartHandshake,
            },
            {
              to: '/future',
              title: 'Our Future Together',
              desc: 'Shared wishes and interactive bucket list saved on this device.',
              icon: Compass,
            },
            {
              to: '/surprise',
              title: surpriseUnlocked ? 'Secret Final Surprise (Unlocked)' : 'Secret Final Surprise',
              desc: surpriseUnlocked
                ? 'Read your final constellation letter.'
                : 'Unlock by discovering all stars or finishing the quiz.',
              icon: surpriseUnlocked ? Sparkles : Lock,
            },
            {
              to: '/settings',
              title: 'Settings & About Gift',
              desc: 'Motion, sound, saved favorites, replay opening, and privacy info.',
              icon: Settings,
            },
          ].map((entry) => {
            const Icon = entry.icon;
            return (
              <button
                key={entry.to}
                type="button"
                onClick={() => handleMoreNavigate(entry.to)}
                className="flex min-h-14 w-full items-center gap-3.5 rounded-2xl border border-[#C4A7E7]/20 bg-[#0B1026]/70 p-4 text-left transition hover:border-[#F4A7BB]/45 hover:bg-[#301B49]/60"
              >
                <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#F4A7BB]/15 text-[#F4A7BB]">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <p className="font-semibold text-[#FFF5E9]">{entry.title}</p>
                  <p className="text-xs text-[#C4A7E7]">{entry.desc}</p>
                </div>
              </button>
            );
          })}
        </div>
      </AccessibleModal>
    </div>
  );
};
