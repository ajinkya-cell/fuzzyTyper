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
    <div className="glass-panel p-2 rounded-3xl inline-flex flex-col md:flex-row gap-4 items-center font-sans backdrop-blur-xl border border-[var(--border)] shadow-xl">
      {/* Mode Toggle */}
      <div className="flex bg-[var(--surface)]/50 p-1.5 rounded-2xl border border-[var(--border)]/50">
        <button
          onClick={() => onModeChange('word')}
          className={`px-6 py-2.5 rounded-xl text-sm font-bold transition-all relative btn-interactive ${
            mode === 'word'
              ? 'bg-[var(--accent)] text-white shadow-sm ring-1 ring-black/5'
              : 'text-[var(--muted)] hover:text-[var(--foreground)]'
          }`}
        >
          Words
        </button>
        <button
          onClick={() => onModeChange('time')}
          className={`px-6 py-2.5 rounded-xl text-sm font-bold transition-all relative btn-interactive ${
            mode === 'time'
              ? 'bg-[var(--accent)] text-white shadow-sm ring-1 ring-black/5'
              : 'text-[var(--muted)] hover:text-[var(--foreground)]'
          }`}
        >
          Time
        </button>
      </div>

      <div className="w-px h-8 bg-[var(--border)] hidden md:block" />

      {/* Value Options */}
      <div className="flex gap-1.5 flex-wrap justify-center">
        {(mode === 'time' ? timeOptions : wordOptions).map((option) => (
          <button
            key={option}
            onClick={() => onValueChange(option)}
            className={`w-12 h-10 rounded-xl text-sm font-bold transition-all btn-interactive flex items-center justify-center ${
              value === option
                ? 'bg-[var(--foreground)] text-[var(--background)] shadow-lg scale-105 ring-2 ring-[var(--border)]'
                : 'text-[var(--muted)] hover:bg-[var(--surface-elevated)] hover:text-[var(--foreground)]'
            }`}
          >
            {option}
          </button>
        ))}
      </div>
    </div>
  );
}

