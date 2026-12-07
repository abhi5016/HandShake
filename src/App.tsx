import React, { Component, Suspense, lazy } from 'react';
import { HashRouter, Navigate, Route, Routes } from 'react-router-dom';
import { UniverseProvider } from './context/UniverseContext';
import { useUniverse } from './hooks/useUniverse';
import { AppShell } from './components/AppShell';
import { GiftOpeningExperience } from './components/GiftOpeningExperience';
import { HomePage } from './pages/HomePage';

const MemoriesPage = lazy(() =>
  import('./pages/MemoriesPage').then((m) => ({ default: m.MemoriesPage })),
);
const LettersPage = lazy(() =>
  import('./pages/LettersPage').then((m) => ({ default: m.LettersPage })),
);
const LoveJarPage = lazy(() =>
  import('./pages/LoveJarPage').then((m) => ({ default: m.LoveJarPage })),
);
const PlayPage = lazy(() =>
  import('./pages/PlayPage').then((m) => ({ default: m.PlayPage })),
);
const FuturePage = lazy(() =>
  import('./pages/FuturePage').then((m) => ({ default: m.FuturePage })),
);
const SurprisePage = lazy(() =>
  import('./pages/SurprisePage').then((m) => ({ default: m.SurprisePage })),
);
const SettingsPage = lazy(() =>
  import('./pages/SettingsPage').then((m) => ({ default: m.SettingsPage })),
);

class AppErrorBoundary extends Component<
  { children: React.ReactNode },
  { hasError: boolean }
> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(): { hasError: boolean } {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="flex min-h-dvh flex-col items-center justify-center bg-[#0B1026] px-6 text-center text-[#FAF7FF]">
          <h1 className="font-display text-3xl font-semibold text-[#FFF5E9]">
            A little star slipped out of place
          </h1>
          <p className="mt-2 max-w-md text-sm text-[#C4A7E7]">
            Refresh the page to bring Our Little Universe right back.
          </p>
          <button
            type="button"
            onClick={() => window.location.reload()}
            className="mt-5 rounded-full bg-[#F4A7BB] px-6 py-2.5 text-sm font-semibold text-[#0B1026]"
          >
            Reload Sky
          </button>
        </div>
      );
    }
    return this.props.children;
  }
}

const PageLoader: React.FC = () => (
  <div className="glass-panel rounded-3xl p-8 text-center text-sm text-[#C4A7E7]">
    Aligning the stars…
  </div>
);

const UniverseRouterContent: React.FC = () => {
  const { progress, replayGiftRequested } = useUniverse();

  if (!progress.giftOpened || replayGiftRequested) {
    return <GiftOpeningExperience />;
  }

  return (
    <AppShell>
      <Suspense fallback={<PageLoader />}>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/memories" element={<MemoriesPage />} />
          <Route path="/letters" element={<LettersPage />} />
          <Route path="/love-jar" element={<LoveJarPage />} />
          <Route path="/play" element={<PlayPage />} />
          <Route path="/future" element={<FuturePage />} />
          <Route path="/surprise" element={<SurprisePage />} />
          <Route path="/settings" element={<SettingsPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Suspense>
    </AppShell>
  );
};

export function App() {
  return (
    <AppErrorBoundary>
      <UniverseProvider>
        <HashRouter>
          <UniverseRouterContent />
        </HashRouter>
      </UniverseProvider>
    </AppErrorBoundary>
  );
}

export default App;
