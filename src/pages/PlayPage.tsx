import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  CheckCircle2,
  Gamepad2,
  Heart,
  RotateCcw,
  Sparkles,
} from 'lucide-react';
import { useUniverse } from '../hooks/useUniverse';
import { calculateQuizResult } from '../utilities/universeLogic';
import { PlaceholderTag } from '../components/PlaceholderTag';
import { MemoryMatchGame } from '../components/MemoryMatchGame';

export const PlayPage: React.FC = () => {
  const { config, progress, completeQuiz, triggerChime } = useUniverse();
  const [activeTab, setActiveTab] = useState<'quiz' | 'match'>('quiz');
  const [quizPhase, setQuizPhase] = useState<'intro' | 'playing' | 'results'>('intro');
  const [currentIdx, setCurrentIdx] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [feedbackShown, setFeedbackShown] = useState(false);

  const questions = config.quizQuestions;
  const currentQuestion = questions[currentIdx];
  const selectedOption = currentQuestion ? answers[currentQuestion.id] : undefined;

  const handleStartQuiz = () => {
    setAnswers({});
    setCurrentIdx(0);
    setFeedbackShown(false);
    setQuizPhase('playing');
  };

  const handleSelectOption = (optionIndex: number) => {
    if (!currentQuestion || feedbackShown) return;
    setAnswers((prev) => ({
      ...prev,
      [currentQuestion.id]: optionIndex,
    }));
    setFeedbackShown(true);
    triggerChime(optionIndex === currentQuestion.correctIndex ? 1.2 : 0.98);
  };

  const handleNextQuestion = () => {
    if (currentIdx + 1 < questions.length) {
      setCurrentIdx((idx) => idx + 1);
      setFeedbackShown(false);
    } else {
      const summary = calculateQuizResult(questions, answers);
      completeQuiz(summary.score);
      setQuizPhase('results');
    }
  };

  const resultSummary = calculateQuizResult(questions, answers);

  return (
    <div className="space-y-6 pb-8">
      <section className="glass-panel-warm rounded-3xl p-5 sm:p-7">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-xs font-medium tracking-[0.16em] text-[#D8A47F] uppercase">
              Interactive Playroom
            </p>
            <h1 className="font-display mt-1 text-3xl font-semibold text-[#FFF5E9] sm:text-4xl">
              How Well Do You Know Our Universe?
            </h1>
            <p className="mt-1.5 text-sm text-[#C4A7E7]">
              Complete the personalized quiz to unlock your Secret Final Surprise—or unwind with Memory Match.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Playroom activities"
            className="inline-flex rounded-full border border-[#C4A7E7]/25 bg-[#0B1026]/80 p-1"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'quiz'}
              onClick={() => setActiveTab('quiz')}
              className={`inline-flex min-h-10 items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-semibold transition ${
                activeTab === 'quiz'
                  ? 'bg-[#301B49] text-[#FFF5E9] ring-1 ring-[#F4A7BB]/40'
                  : 'text-[#C4A7E7] hover:text-[#FFF5E9]'
              }`}
            >
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Our Quiz</span>
            </button>

            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'match'}
              onClick={() => setActiveTab('match')}
              className={`inline-flex min-h-10 items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-semibold transition ${
                activeTab === 'match'
                  ? 'bg-[#301B49] text-[#FFF5E9] ring-1 ring-[#F4A7BB]/40'
                  : 'text-[#C4A7E7] hover:text-[#FFF5E9]'
              }`}
            >
              <Gamepad2 className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Memory Match</span>
            </button>
          </div>
        </div>
      </section>

      {activeTab === 'match' ? (
        <MemoryMatchGame />
      ) : questions.length === 0 ? (
        <section className="glass-panel rounded-3xl p-7 text-center">
          <p className="text-base text-[#FFF5E9]">
            No quiz questions are configured right now—but your surprise can still unlock by exploring the Memory Constellation.
          </p>
          <button
            type="button"
            onClick={() => completeQuiz(0)}
            className="mt-4 inline-flex min-h-11 items-center gap-2 rounded-full bg-gradient-to-r from-[#F4A7BB] to-[#D8A47F] px-6 py-2.5 text-sm font-semibold text-[#0B1026]"
          >
            <span>Unlock Final Surprise</span>
          </button>
        </section>
      ) : quizPhase === 'intro' ? (
        <section className="glass-panel rounded-3xl p-6 text-center sm:p-9">
          <div className="mx-auto inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-[#F4A7BB]/15 text-[#F4A7BB]">
            <Heart className="h-7 w-7" aria-hidden="true" />
          </div>
          <h2 className="font-display mt-4 text-3xl font-semibold text-[#FFF5E9]">
            {questions.length} Questions About Us
          </h2>
          <p className="mx-auto mt-2 max-w-lg text-sm leading-relaxed text-[#C4A7E7]">
            No stress, no trick grading—just our favorite foods, inside jokes, places, and dreams. Completing the quiz unlocks your final letter regardless of score!
          </p>
          {progress.quizCompleted && progress.quizBestScore !== null && (
            <p className="mt-3 text-xs font-medium text-[#D8A47F]">
              Previous Best: {progress.quizBestScore} / {questions.length}
            </p>
          )}
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <button
              type="button"
              onClick={handleStartQuiz}
              className="inline-flex min-h-12 items-center gap-2 rounded-full bg-gradient-to-r from-[#F4A7BB] to-[#D8A47F] px-7 py-3 text-sm font-semibold text-[#0B1026] shadow-lg shadow-[#F4A7BB]/20"
            >
              <span>{progress.quizCompleted ? 'Play Quiz Again' : 'Start the Quiz'}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </section>
      ) : quizPhase === 'playing' && currentQuestion ? (
        <section aria-label="Quiz question" className="glass-panel rounded-3xl p-5 sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-xs font-semibold tracking-[0.14em] text-[#D8A47F] uppercase">
              Question {currentIdx + 1} of {questions.length} · {currentQuestion.category}
            </span>
            <PlaceholderTag show={currentQuestion.isPlaceholder} label="Template question" />
          </div>

          <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-[#0B1026]/80">
            <div
              className="h-full rounded-full bg-gradient-to-r from-[#C4A7E7] to-[#F4A7BB] transition-all duration-300"
              style={{ width: `${((currentIdx + 1) / questions.length) * 100}%` }}
            />
          </div>

          <h2 className="font-display mt-5 text-2xl font-semibold text-[#FFF5E9] sm:text-3xl">
            {currentQuestion.question}
          </h2>

          <div className="mt-5 grid gap-3">
            {currentQuestion.options.map((option, optIdx) => {
              const isSelected = selectedOption === optIdx;
              const isCorrect = optIdx === currentQuestion.correctIndex;
              let btnStyle =
                'border-[#C4A7E7]/25 bg-[#0B1026]/70 text-[#FAF7FF] hover:border-[#F4A7BB]/55';

              if (feedbackShown) {
                if (isCorrect) {
                  btnStyle = 'border-[#F4A7BB] bg-[#F4A7BB]/20 text-[#FFF5E9]';
                } else if (isSelected) {
                  btnStyle = 'border-[#D8A47F] bg-[#D8A47F]/18 text-[#FFF5E9]';
                } else {
                  btnStyle = 'border-[#C4A7E7]/15 bg-[#0B1026]/40 text-[#C4A7E7]/75';
                }
              }

              return (
                <button
                  key={optIdx}
                  type="button"
                  disabled={feedbackShown}
                  onClick={() => handleSelectOption(optIdx)}
                  className={`flex min-h-13 w-full items-center justify-between gap-3 rounded-2xl border px-4 py-3 text-left text-sm font-medium transition sm:text-base ${btnStyle}`}
                >
                  <span>{option}</span>
                  {feedbackShown && isCorrect && (
                    <CheckCircle2 className="h-5 w-5 shrink-0 text-[#F4A7BB]" aria-hidden="true" />
                  )}
                </button>
              );
            })}
          </div>

          {feedbackShown && (
            <div className="mt-5 flex flex-col items-start justify-between gap-4 rounded-2xl border border-[#C4A7E7]/25 bg-[#17102F]/85 p-4 sm:flex-row sm:items-center">
              <p className="text-sm text-[#FFF5E9]">
                {selectedOption === currentQuestion.correctIndex
                  ? currentQuestion.feedbackCorrect
                  : currentQuestion.feedbackWarm}
              </p>
              <button
                type="button"
                onClick={handleNextQuestion}
                className="inline-flex min-h-11 shrink-0 items-center gap-1.5 rounded-full bg-gradient-to-r from-[#F4A7BB] to-[#D8A47F] px-5 py-2 text-sm font-semibold text-[#0B1026]"
              >
                <span>{currentIdx + 1 < questions.length ? 'Next Question' : 'See Results'}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          )}
        </section>
      ) : (
        <section className="glass-panel-warm rounded-3xl p-6 text-center sm:p-9">
          <div className="mx-auto inline-flex h-16 w-16 items-center justify-center rounded-full border border-[#F4A7BB]/45 bg-[#F4A7BB]/20 text-[#F4A7BB]">
            <Sparkles className="h-8 w-8" aria-hidden="true" />
          </div>

          <p className="mt-4 text-xs font-semibold tracking-[0.16em] text-[#D8A47F] uppercase">
            Quiz Complete · {resultSummary.score} of {resultSummary.total} ({resultSummary.percentage}%)
          </p>
          <h2 className="font-display mt-1 text-3xl font-semibold text-[#FFF5E9] sm:text-4xl">
            {resultSummary.headline}
          </h2>
          <p className="mx-auto mt-3 max-w-lg text-sm leading-relaxed text-[#FAF7FF]/90">
            {resultSummary.message}
          </p>

          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <Link
              to="/surprise"
              className="inline-flex min-h-12 items-center gap-2 rounded-full bg-gradient-to-r from-[#F4A7BB] to-[#D8A47F] px-7 py-3 text-sm font-semibold text-[#0B1026] shadow-lg shadow-[#F4A7BB]/20"
            >
              <Sparkles className="h-4 w-4" aria-hidden="true" />
              <span>Open Secret Final Surprise</span>
            </Link>
            <button
              type="button"
              onClick={handleStartQuiz}
              className="inline-flex min-h-11 items-center gap-2 rounded-full border border-[#C4A7E7]/30 bg-[#17102F]/80 px-5 py-2.5 text-sm font-medium text-[#FAF7FF]"
            >
              <RotateCcw className="h-4 w-4 text-[#C4A7E7]" aria-hidden="true" />
              <span>Replay Quiz</span>
            </button>
          </div>
        </section>
      )}
    </div>
  );
};
