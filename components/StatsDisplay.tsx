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
    <div className="flex flex-wrap gap-4 md:gap-8 justify-center mb-10 font-sans">
      <div className="glass-panel px-6 py-4 rounded-2xl min-w-[120px] text-center transition-all hover:scale-105 duration-300">
        <span className="text-sm font-medium text-[var(--muted)] block mb-1">WPM</span>
        <span className="text-4xl md:text-5xl font-bold text-[var(--foreground)] font-display">{wpm}</span>
      </div>

      <div className="glass-panel px-6 py-4 rounded-2xl min-w-[120px] text-center transition-all hover:scale-105 duration-300">
        <span className="text-sm font-medium text-[var(--muted)] block mb-1">Accuracy</span>
        <span className="text-4xl md:text-5xl font-bold text-[var(--foreground)] font-display">{accuracy}%</span>
      </div>

      {mode === 'time' && timeLeft !== undefined && (
        <div className="glass-panel px-6 py-4 rounded-2xl min-w-[120px] text-center transition-all hover:scale-105 duration-300">
          <span className="text-sm font-medium text-[var(--muted)] block mb-1">Time Left</span>
          <span className={`text-4xl md:text-5xl font-bold font-display ${timeLeft <= 10 ? 'text-[var(--error)]' : 'text-[var(--foreground)]'}`}>
            {timeLeft}s
          </span>
        </div>
      )}

      {mode === 'word' && (
        <div className="glass-panel px-6 py-4 rounded-2xl min-w-[120px] text-center transition-all hover:scale-105 duration-300">
          <span className="text-sm font-medium text-[var(--muted)] block mb-1">Progress</span>
          <span className="text-4xl md:text-5xl font-bold text-[var(--foreground)] font-display">
            {wordsCompleted}<span className="text-2xl text-[var(--muted)]">/{totalWords}</span>
          </span>
        </div>
      )}
    </div>
  );
}
