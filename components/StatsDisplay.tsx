'use client';

interface StatsDisplayProps {
  wpm: number;
  accuracy: number;
  timeLeft?: number;
  wordsCompleted: number;
  totalWords: number;
  mode: 'word' | 'time';
}

export function StatsDisplay({ wpm, accuracy, timeLeft, wordsCompleted, totalWords, mode }: StatsDisplayProps) {
  return (
    <div className="flex flex-wrap gap-10 md:gap-14 justify-center mb-10 font-sans">
      <div className="flex flex-col items-center">
        <span className="text-xs font-semibold text-[var(--muted)] uppercase tracking-widest">WPM</span>
        <span className="text-4xl md:text-5xl font-bold text-[var(--foreground)] font-display mt-0.5">{wpm}</span>
      </div>

      <div className="flex flex-col items-center">
        <span className="text-xs font-semibold text-[var(--muted)] uppercase tracking-widest">Accuracy</span>
        <span className="text-4xl md:text-5xl font-bold text-[var(--foreground)] font-display mt-0.5">{accuracy}%</span>
      </div>

      {mode === 'time' && timeLeft !== undefined && (
        <div className="flex flex-col items-center">
          <span className="text-xs font-semibold text-[var(--muted)] uppercase tracking-widest">Time left</span>
          <span className={`text-4xl md:text-5xl font-bold font-display mt-0.5 ${timeLeft <= 10 ? 'text-[var(--error)]' : 'text-[var(--foreground)]'}`}>
            {timeLeft}s
          </span>
        </div>
      )}

      {mode === 'word' && (
        <div className="flex flex-col items-center">
          <span className="text-xs font-semibold text-[var(--muted)] uppercase tracking-widest">Progress</span>
          <span className="text-4xl md:text-5xl font-bold text-[var(--foreground)] font-display mt-0.5">
            {wordsCompleted}/{totalWords}
          </span>
        </div>
      )}
    </div>
  );
}
