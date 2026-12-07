import React, { useEffect, useState } from 'react';
import {
  BookOpen,
  Coffee,
  Compass,
  Heart,
  Moon,
  Music,
  RotateCcw,
  Sparkles,
  Star,
  Timer,
  Trophy,
} from 'lucide-react';
import { useUniverse } from '../hooks/useUniverse';
import type { MemoryMatchSymbol } from '../types/universe';

interface CardTile {
  uid: string;
  pairId: string;
  label: string;
  iconKey: MemoryMatchSymbol['iconKey'];
  accent: string;
}

function shuffleCards(symbols: MemoryMatchSymbol[]): CardTile[] {
  const deck: CardTile[] = symbols.flatMap((sym) => [
    { uid: `${sym.id}-a`, pairId: sym.id, label: sym.label, iconKey: sym.iconKey, accent: sym.accent },
    { uid: `${sym.id}-b`, pairId: sym.id, label: sym.label, iconKey: sym.iconKey, accent: sym.accent },
  ]);
  for (let i = deck.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    const temp = deck[i];
    deck[i] = deck[j];
    deck[j] = temp;
  }
  return deck;
}

const SYMBOL_ICONS: Record<MemoryMatchSymbol['iconKey'], React.ComponentType<{ className?: string }>> = {
  star: Star,
  moon: Moon,
  coffee: Coffee,
  heart: Heart,
  book: BookOpen,
  music: Music,
  compass: Compass,
  sparkle: Sparkles,
};

export const MemoryMatchGame: React.FC = () => {
  const { config, progress, saveMemoryMatchRecord, triggerChime } = useUniverse();
  const [cards, setCards] = useState<CardTile[]>(() => shuffleCards(config.memoryMatchSymbols));
  const [flippedIndices, setFlippedIndices] = useState<number[]>([]);
  const [matchedPairIds, setMatchedPairIds] = useState<string[]>([]);
  const [moves, setMoves] = useState(0);
  const [elapsedSeconds, setElapsedSeconds] = useState(0);
  const [showTimer, setShowTimer] = useState(true);
  const [isLocked, setIsLocked] = useState(false);

  const gameStarted = moves > 0 || flippedIndices.length > 0;
  const allMatched = matchedPairIds.length === config.memoryMatchSymbols.length && config.memoryMatchSymbols.length > 0;

  useEffect(() => {
    if (!gameStarted || allMatched) return undefined;
    const id = window.setInterval(() => {
      setElapsedSeconds((s) => s + 1);
    }, 1000);
    return () => window.clearInterval(id);
  }, [gameStarted, allMatched]);

  const handleRestart = () => {
    setCards(shuffleCards(config.memoryMatchSymbols));
    setFlippedIndices([]);
    setMatchedPairIds([]);
    setMoves(0);
    setElapsedSeconds(0);
    setIsLocked(false);
  };

  const handleFlip = (index: number) => {
    if (isLocked || allMatched) return;
    const card = cards[index];
    if (!card || matchedPairIds.includes(card.pairId) || flippedIndices.includes(index)) {
      return;
    }

    const nextFlipped = [...flippedIndices, index];
    setFlippedIndices(nextFlipped);

    if (nextFlipped.length === 2) {
      const nextMoves = moves + 1;
      setMoves(nextMoves);
      const [firstIdx, secondIdx] = nextFlipped;
      const firstCard = cards[firstIdx];
      const secondCard = cards[secondIdx];

      if (firstCard.pairId === secondCard.pairId) {
        const nextMatched = [...matchedPairIds, firstCard.pairId];
        setMatchedPairIds(nextMatched);
        setFlippedIndices([]);
        triggerChime(1.15);

        if (nextMatched.length === config.memoryMatchSymbols.length) {
          saveMemoryMatchRecord(nextMoves, Math.max(1, elapsedSeconds));
        }
      } else {
        setIsLocked(true);
        window.setTimeout(() => {
          setFlippedIndices([]);
          setIsLocked(false);
        }, 650);
      }
    }
  };

  return (
    <section aria-label="Celestial Memory Match game" className="space-y-5">
      <div className="glass-panel-warm flex flex-wrap items-center justify-between gap-4 rounded-3xl p-5">
        <div>
          <h2 className="font-display text-2xl font-semibold text-[#FFF5E9]">
            Constellation Memory Match
          </h2>
          <p className="text-xs text-[#C4A7E7]">
            Match all {config.memoryMatchSymbols.length} pairs from our little universe.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <span className="rounded-full border border-[#C4A7E7]/25 bg-[#0B1026]/70 px-3 py-1.5 text-xs font-medium text-[#FFF5E9]">
            Moves: <strong>{moves}</strong>
          </span>

          {showTimer && (
            <span className="inline-flex items-center gap-1 rounded-full border border-[#C4A7E7]/25 bg-[#0B1026]/70 px-3 py-1.5 text-xs font-medium text-[#C4A7E7]">
              <Timer className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{elapsedSeconds}s</span>
            </span>
          )}

          {progress.memoryMatchBestMoves !== null && (
            <span className="inline-flex items-center gap-1 rounded-full border border-[#D8A47F]/35 bg-[#D8A47F]/15 px-3 py-1.5 text-xs font-medium text-[#FFF5E9]">
              <Trophy className="h-3.5 w-3.5 text-[#D8A47F]" aria-hidden="true" />
              <span>Best: {progress.memoryMatchBestMoves} moves</span>
            </span>
          )}

          <button
            type="button"
            onClick={() => setShowTimer((t) => !t)}
            className="min-h-10 rounded-full border border-[#C4A7E7]/25 bg-[#17102F]/80 px-3 py-1.5 text-xs text-[#C4A7E7] hover:text-[#FFF5E9]"
          >
            {showTimer ? 'Hide Timer' : 'Show Timer'}
          </button>

          <button
            type="button"
            onClick={handleRestart}
            className="inline-flex min-h-10 items-center gap-1.5 rounded-full border border-[#F4A7BB]/40 bg-[#F4A7BB]/15 px-4 py-1.5 text-xs font-semibold text-[#FFF5E9] hover:bg-[#F4A7BB]/25"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Restart</span>
          </button>
        </div>
      </div>

      {allMatched && (
        <div className="glass-panel-warm rounded-3xl border-[#F4A7BB]/50 p-5 text-center">
          <p className="font-display text-2xl font-semibold text-[#FFF5E9]">
            All {config.memoryMatchSymbols.length} Celestial Pairs Matched!
          </p>
          <p className="mt-1 text-sm text-[#C4A7E7]">
            Finished in {moves} moves{showTimer ? ` and ${elapsedSeconds} seconds` : ''}.
          </p>
        </div>
      )}

      <div className="grid grid-cols-4 gap-2.5 sm:gap-4">
        {cards.map((card, index) => {
          const isMatched = matchedPairIds.includes(card.pairId);
          const isFlipped = isMatched || flippedIndices.includes(index);
          const Icon = SYMBOL_ICONS[card.iconKey];

          return (
            <button
              key={card.uid}
              type="button"
              onClick={() => handleFlip(index)}
              disabled={isMatched}
              aria-label={
                isFlipped ? `${card.label}${isMatched ? ' (matched)' : ''}` : `Hidden star card ${index + 1}`
              }
              aria-pressed={isFlipped}
              className={`flex aspect-square min-h-16 flex-col items-center justify-center rounded-2xl border p-2 transition duration-200 sm:rounded-3xl ${
                isMatched
                  ? 'border-[#F4A7BB]/65 bg-[#301B49]/90 shadow-lg shadow-[#F4A7BB]/15'
                  : isFlipped
                    ? 'border-[#D8A47F]/70 bg-[#1F153F]'
                    : 'border-[#C4A7E7]/25 bg-[#0B1026]/80 hover:border-[#F4A7BB]/45 hover:bg-[#17102F]'
              }`}
            >
              {isFlipped ? (
                <>
                  <Icon className="h-6 w-6 sm:h-8 sm:w-8" />
                  <span className="mt-1.5 text-center text-[10px] font-medium text-[#FFF5E9] sm:text-xs">
                    {card.label}
                  </span>
                </>
              ) : (
                <Sparkles className="h-5 w-5 text-[#C4A7E7]/55 sm:h-6 sm:w-6" aria-hidden="true" />
              )}
            </button>
          );
        })}
      </div>
    </section>
  );
};
