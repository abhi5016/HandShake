import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  LayoutList,
  Sparkles,
  Stars,
} from 'lucide-react';
import { motion } from 'framer-motion';
import { useUniverse } from '../hooks/useUniverse';
import { AccessibleModal } from '../components/AccessibleModal';
import { PlaceholderTag } from '../components/PlaceholderTag';
import type { MemoryStar } from '../types/universe';

const BACKGROUND_DUST = [
  { x: 9, y: 18, r: 1.4 },
  { x: 14, y: 80, r: 1.2 },
  { x: 22, y: 12, r: 1.5 },
  { x: 31, y: 54, r: 1.1 },
  { x: 38, y: 86, r: 1.4 },
  { x: 47, y: 14, r: 1.2 },
  { x: 55, y: 63, r: 1.3 },
  { x: 66, y: 84, r: 1.5 },
  { x: 71, y: 14, r: 1.2 },
  { x: 83, y: 20, r: 1.4 },
  { x: 91, y: 42, r: 1.5 },
  { x: 90, y: 82, r: 1.2 },
];

export const MemoriesPage: React.FC = () => {
  const { config, progress, memoryProgress, discoverStar, reducedMotion } = useUniverse();
  const [selectedStarId, setSelectedStarId] = useState<string | null>(null);
  const [viewMode, setViewMode] = useState<'sky' | 'list'>('sky');
  const [brokenPhotoIds, setBrokenPhotoIds] = useState<Record<string, boolean>>({});

  const selectedIndex = useMemo(
    () => config.memories.findIndex((m) => m.id === selectedStarId),
    [config.memories, selectedStarId],
  );
  const selectedStar: MemoryStar | null =
    selectedIndex >= 0 ? config.memories[selectedIndex] : null;

  const handleOpenStar = (star: MemoryStar) => {
    discoverStar(star.id);
    setSelectedStarId(star.id);
  };

  const handleNavigateStar = (delta: number) => {
    if (config.memories.length === 0 || selectedIndex < 0) return;
    const nextIdx = (selectedIndex + delta + config.memories.length) % config.memories.length;
    const nextStar = config.memories[nextIdx];
    discoverStar(nextStar.id);
    setSelectedStarId(nextStar.id);
  };

  // Build ordered edges connecting consecutive memories plus closing loop on completion
  const constellationSegments = useMemo(() => {
    const segments: {
      id: string;
      from: MemoryStar;
      to: MemoryStar;
      lit: boolean;
    }[] = [];

    for (let i = 0; i < config.memories.length - 1; i += 1) {
      const from = config.memories[i];
      const to = config.memories[i + 1];
      const lit =
        progress.discoveredStarIds.includes(from.id) &&
        progress.discoveredStarIds.includes(to.id);
      segments.push({ id: `${from.id}-${to.id}`, from, to, lit });
    }

    if (config.memories.length > 2) {
      const last = config.memories[config.memories.length - 1];
      const first = config.memories[0];
      segments.push({
        id: `${last.id}-${first.id}`,
        from: last,
        to: first,
        lit: memoryProgress.allDiscovered,
      });
    }

    return segments;
  }, [config.memories, memoryProgress.allDiscovered, progress.discoveredStarIds]);

  return (
    <div className="space-y-6 pb-8">
      <section className="glass-panel-warm rounded-3xl p-5 sm:p-7">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-xs font-medium tracking-[0.16em] text-[#D8A47F] uppercase">
              Signature Experience
            </p>
            <h1 className="font-display mt-1 text-3xl font-semibold text-[#FFF5E9] sm:text-4xl">
              Our Memory Constellation
            </h1>
            <p className="mt-1.5 text-sm text-[#C4A7E7]">
              Tap each glowing star to illuminate a shared chapter.{' '}
              <strong className="text-[#FFF5E9]">
                {memoryProgress.discoveredCount} of {memoryProgress.totalCount} stars discovered.
              </strong>
            </p>
          </div>

          <div
            role="group"
            aria-label="Memory view mode"
            className="inline-flex rounded-full border border-[#C4A7E7]/25 bg-[#0B1026]/80 p-1"
          >
            <button
              type="button"
              onClick={() => setViewMode('sky')}
              aria-pressed={viewMode === 'sky'}
              className={`inline-flex min-h-10 items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-semibold transition ${
                viewMode === 'sky'
                  ? 'bg-[#301B49] text-[#FFF5E9] ring-1 ring-[#F4A7BB]/40'
                  : 'text-[#C4A7E7] hover:text-[#FFF5E9]'
              }`}
            >
              <Stars className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Sky Map</span>
            </button>
            <button
              type="button"
              onClick={() => setViewMode('list')}
              aria-pressed={viewMode === 'list'}
              className={`inline-flex min-h-10 items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-semibold transition ${
                viewMode === 'list'
                  ? 'bg-[#301B49] text-[#FFF5E9] ring-1 ring-[#F4A7BB]/40'
                  : 'text-[#C4A7E7] hover:text-[#FFF5E9]'
              }`}
            >
              <LayoutList className="h-3.5 w-3.5" aria-hidden="true" />
              <span>List View</span>
            </button>
          </div>
        </div>

        <div className="mt-4 h-2.5 w-full overflow-hidden rounded-full bg-[#0B1026]/80">
          <div
            className="h-full rounded-full bg-gradient-to-r from-[#C4A7E7] via-[#F4A7BB] to-[#D8A47F] transition-all duration-500"
            style={{ width: `${memoryProgress.percentage}%` }}
          />
        </div>
      </section>

      {/* Completion Heart Constellation Celebration */}
      {memoryProgress.allDiscovered && (
        <motion.section
          initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass-panel-warm flex flex-col items-center gap-5 rounded-3xl border-[#F4A7BB]/45 p-6 text-center sm:flex-row sm:text-left"
        >
          <img
            src="/illustrations/heart-constellation.svg"
            alt="Illuminated heart constellation celebrating every discovered memory"
            className="h-28 w-36 shrink-0"
          />
          <div className="flex-1">
            <p className="text-xs font-semibold tracking-[0.16em] text-[#F4A7BB] uppercase">
              Constellation Complete
            </p>
            <h2 className="font-display mt-1 text-2xl font-semibold text-[#FFF5E9] sm:text-3xl">
              Every Star In Our Sky Is Glowing
            </h2>
            <p className="mt-1.5 text-sm text-[#FAF7FF]/85">
              You illuminated every single memory—and unlocked your Secret Final Surprise.
            </p>
          </div>
          <Link
            to="/surprise"
            className="inline-flex min-h-12 shrink-0 items-center gap-2 rounded-full bg-gradient-to-r from-[#F4A7BB] to-[#D8A47F] px-6 py-3 text-sm font-semibold text-[#0B1026] shadow-lg shadow-[#F4A7BB]/20"
          >
            <Sparkles className="h-4 w-4" aria-hidden="true" />
            <span>Open Final Surprise</span>
          </Link>
        </motion.section>
      )}

      {config.memories.length === 0 ? (
        <div className="glass-panel rounded-3xl p-8 text-center">
          <p className="text-base text-[#FAF7FF]">
            No memories are configured yet. Add stars in{' '}
            <code className="text-[#F4A7BB]">src/config/universeConfig.ts</code>.
          </p>
        </div>
      ) : viewMode === 'sky' ? (
        <section
          aria-label="Interactive constellation sky map"
          className="glass-panel relative overflow-hidden rounded-[2rem] p-3 sm:p-5"
        >
          <div className="relative aspect-[4/3] min-h-[340px] w-full overflow-hidden rounded-2xl border border-[#C4A7E7]/20 bg-[#070B1C] sm:aspect-[16/10]">
            {/* Ambient radial nebula */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  'radial-gradient(circle at 50% 45%, rgba(196, 167, 231, 0.14), rgba(48, 27, 73, 0.22) 45%, transparent 75%)',
              }}
            />

            {/* SVG Constellation Lines */}
            <svg
              viewBox="0 0 100 100"
              preserveAspectRatio="none"
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 h-full w-full"
            >
              {BACKGROUND_DUST.map((dot, idx) => (
                <circle
                  key={idx}
                  cx={dot.x}
                  cy={dot.y}
                  r={dot.r * 0.24}
                  fill="#FAF7FF"
                  opacity={0.45}
                />
              ))}

              {constellationSegments.map((seg) => (
                <line
                  key={seg.id}
                  x1={seg.from.x}
                  y1={seg.from.y}
                  x2={seg.to.x}
                  y2={seg.to.y}
                  stroke={seg.lit ? '#F4A7BB' : '#C4A7E7'}
                  strokeOpacity={seg.lit ? 0.78 : 0.22}
                  strokeWidth={seg.lit ? 0.45 : 0.25}
                  strokeDasharray={seg.lit ? undefined : '1.1 1.2'}
                />
              ))}
            </svg>

            {/* Interactive Touch & Keyboard Star Nodes */}
            {config.memories.map((star, index) => {
              const isDiscovered = progress.discoveredStarIds.includes(star.id);
              const sizeClass =
                star.magnitude === 'bright'
                  ? 'h-6 w-6'
                  : star.magnitude === 'medium'
                    ? 'h-5 w-5'
                    : 'h-4 w-4';

              return (
                <button
                  key={star.id}
                  type="button"
                  data-testid={`star-node-${star.id}`}
                  onClick={() => handleOpenStar(star)}
                  aria-label={`${star.title}, ${isDiscovered ? 'discovered' : 'undiscovered'}. Open memory ${index + 1}`}
                  style={{ left: `${star.x}%`, top: `${star.y}%` }}
                  className="group absolute -translate-x-1/2 -translate-y-1/2 rounded-full p-2.5 focus-visible:outline-2 focus-visible:outline-[#F4A7BB]"
                >
                  <span className="relative flex items-center justify-center">
                    <span
                      aria-hidden="true"
                      className={`absolute rounded-full transition-all duration-300 ${
                        isDiscovered
                          ? 'h-10 w-10 bg-[#F4A7BB]/30 blur-sm'
                          : 'h-8 w-8 bg-[#C4A7E7]/20 group-hover:scale-125 group-hover:bg-[#F4A7BB]/30'
                      }`}
                    />
                    <span
                      aria-hidden="true"
                      className={`relative flex items-center justify-center rounded-full border transition-transform duration-200 group-hover:scale-125 ${sizeClass} ${
                        isDiscovered
                          ? 'border-[#FFF5E9] bg-gradient-to-br from-[#FFF5E9] via-[#F4A7BB] to-[#D8A47F] text-[#301B49] shadow-[0_0_22px_rgba(244,167,187,0.95)]'
                          : 'border-[#C4A7E7]/85 bg-[#1D133C] text-[#FFF5E9] shadow-[0_0_14px_rgba(196,167,231,0.65)]'
                      }`}
                    >
                      <svg viewBox="0 0 16 16" className="h-3 w-3 fill-current">
                        <path d="M8 1L9.6 6.4L15 8L9.6 9.6L8 15L6.4 9.6L1 8L6.4 6.4L8 1Z" />
                      </svg>
                    </span>
                  </span>

                  <span className="pointer-events-none mt-1.5 hidden rounded-full border border-[#C4A7E7]/25 bg-[#0B1026]/90 px-2 py-0.5 text-[10px] font-medium whitespace-nowrap text-[#FFF5E9] shadow md:inline-block">
                    {index + 1}. {star.title.length > 22 ? `${star.title.slice(0, 21)}…` : star.title}
                  </span>
                </button>
              );
            })}
          </div>

          <p className="mt-3 text-center text-xs text-[#C4A7E7]">
            Tip: Glowing rose-gold stars are discovered; plum stars are waiting to be tapped. Prefer cards? Switch to{' '}
            <button
              type="button"
              onClick={() => setViewMode('list')}
              className="font-semibold text-[#F4A7BB] underline underline-offset-4"
            >
              List View
            </button>
            .
          </p>
        </section>
      ) : (
        <section aria-label="Accessible memory list view" className="grid gap-4 sm:grid-cols-2">
          {config.memories.map((star, index) => {
            const isDiscovered = progress.discoveredStarIds.includes(star.id);
            return (
              <button
                key={star.id}
                type="button"
                onClick={() => handleOpenStar(star)}
                className={`glass-panel flex flex-col justify-between rounded-3xl p-5 text-left transition hover:border-[#F4A7BB]/55 ${
                  isDiscovered ? 'border-[#F4A7BB]/40' : ''
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-medium tracking-wider text-[#D8A47F] uppercase">
                      Star {index + 1} · {star.category}
                    </span>
                    <span
                      className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-medium ${
                        isDiscovered
                          ? 'bg-[#F4A7BB]/20 text-[#F4A7BB]'
                          : 'bg-[#17102F] text-[#C4A7E7]'
                      }`}
                    >
                      {isDiscovered && <CheckCircle2 className="h-3 w-3" aria-hidden="true" />}
                      <span>{isDiscovered ? 'Discovered' : 'Undiscovered'}</span>
                    </span>
                  </div>
                  <h2 className="font-display mt-2 text-2xl font-semibold text-[#FFF5E9]">
                    {star.title}
                  </h2>
                  <p className="mt-1 text-xs text-[#C4A7E7]">{star.dateLabel}</p>
                </div>

                <span className="mt-4 text-xs font-semibold text-[#F4A7BB]">
                  Tap to illuminate →
                </span>
              </button>
            );
          })}
        </section>
      )}

      {/* Memory Star Detail Modal */}
      <AccessibleModal
        isOpen={Boolean(selectedStar)}
        onClose={() => setSelectedStarId(null)}
        title={selectedStar?.title ?? ''}
        subtitle={
          selectedStar ? `${selectedStar.dateLabel} · ${selectedStar.category}` : undefined
        }
      >
        {selectedStar && (
          <div className="space-y-4">
            <PlaceholderTag show={selectedStar.isPlaceholder} />

            <div className="overflow-hidden rounded-2xl border border-[#C4A7E7]/25 bg-[#0B1026]">
              {selectedStar.photo && !brokenPhotoIds[selectedStar.id] ? (
                <img
                  src={selectedStar.photo.src}
                  alt={selectedStar.photo.alt}
                  loading="lazy"
                  onError={() =>
                    setBrokenPhotoIds((prev) => ({ ...prev, [selectedStar.id]: true }))
                  }
                  className="max-h-64 w-full object-cover"
                />
              ) : (
                <img
                  src={`/illustrations/memories/${selectedStar.illustrationId}.svg`}
                  alt={`Original celestial illustration for ${selectedStar.title}`}
                  loading="lazy"
                  className="h-48 w-full object-cover sm:h-56"
                />
              )}
              {selectedStar.photo?.caption && !brokenPhotoIds[selectedStar.id] && (
                <p className="border-t border-[#C4A7E7]/15 px-4 py-2 text-xs text-[#C4A7E7]">
                  {selectedStar.photo.caption}
                </p>
              )}
            </div>

            <p className="text-base leading-relaxed text-[#FFF5E9]">{selectedStar.description}</p>

            <div className="flex items-center justify-between gap-3 border-t border-[#C4A7E7]/20 pt-4">
              <button
                type="button"
                onClick={() => handleNavigateStar(-1)}
                className="inline-flex min-h-11 items-center gap-1.5 rounded-full border border-[#C4A7E7]/25 bg-[#0B1026]/80 px-4 py-2 text-xs font-semibold text-[#FAF7FF] hover:border-[#F4A7BB]/45"
              >
                <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                <span>Previous Star</span>
              </button>

              <span className="text-xs text-[#C4A7E7]">
                {selectedIndex + 1} / {config.memories.length}
              </span>

              <button
                type="button"
                onClick={() => handleNavigateStar(1)}
                className="inline-flex min-h-11 items-center gap-1.5 rounded-full border border-[#C4A7E7]/25 bg-[#0B1026]/80 px-4 py-2 text-xs font-semibold text-[#FAF7FF] hover:border-[#F4A7BB]/45"
              >
                <span>Next Star</span>
                <ChevronRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        )}
      </AccessibleModal>
    </div>
  );
};
