'use client';

import { Mode } from '@/hooks/useTyping';

interface ModeSelectorProps {
  mode: Mode;
  onModeChange: (mode: Mode) => void;
  value: number;
  onValueChange: (value: number) => void;
}

export function ModeSelector({ mode, onModeChange, value, onValueChange }: ModeSelectorProps) {
  const timeOptions = [15, 30, 60, 120];
  const wordOptions = [10, 25, 50, 100];

  return (
    <div className="flex flex-col gap-6 font-sans">
      <div className="flex gap-3">
        <button
          onClick={() => onModeChange('word')}
          className={`flex-1 px-6 py-3.5 rounded-2xl font-semibold transition-all ${
            mode === 'word'
              ? 'bg-[var(--accent)] text-white shadow-md'
              : 'bg-[var(--surface)] text-[var(--muted)] hover:bg-[var(--border)] hover:text-[var(--foreground)]'
          }`}
        >
          Words
        </button>
        <button
          onClick={() => onModeChange('time')}
          className={`flex-1 px-6 py-3.5 rounded-2xl font-semibold transition-all ${
            mode === 'time'
              ? 'bg-[var(--accent)] text-white shadow-md'
              : 'bg-[var(--surface)] text-[var(--muted)] hover:bg-[var(--border)] hover:text-[var(--foreground)]'
          }`}
        >
          Time
        </button>
      </div>

      <div>
        <p className="text-sm font-medium text-[var(--muted)] mb-2">
          {mode === 'time' ? 'Duration' : 'Word count'}
        </p>
        <div className="flex flex-wrap gap-2">
          {(mode === 'time' ? timeOptions : wordOptions).map((option) => (
            <button
              key={option}
              onClick={() => onValueChange(option)}
              className={`px-4 py-2.5 rounded-xl font-medium transition-all ${
                value === option
                  ? 'bg-[var(--foreground)] text-[var(--background)]'
                  : 'bg-[var(--surface)] text-[var(--foreground)] hover:bg-[var(--border)]'
              }`}
            >
              {mode === 'time' ? `${option}s` : option}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
