'use client';

import { useState } from 'react';
import { Mode } from '@/hooks/useTyping';
import { ModeSelector } from '@/components/ModeSelector';
import { TypingTest } from '@/components/TypingTest';
import { useWordGenerator } from '@/hooks/useWordGenerator';
import { DEFAULT_TIME_OPTION, DEFAULT_WORD_COUNT, WORD_COUNT_OPTIONS } from '@/lib/constants';

export default function Home() {
  const [mode, setMode] = useState<Mode>('time');
  const [value, setValue] = useState(DEFAULT_TIME_OPTION);
  const [isTestActive, setIsTestActive] = useState(false);
  
  const { words, isLoading, error, refreshWords } = useWordGenerator(WORD_COUNT_OPTIONS[3]);

  const handleStart = () => {
    setIsTestActive(true);
  };

  const handleRestart = () => {
    refreshWords();
    setIsTestActive(false);
  };

  const handleModeChange = (newMode: Mode) => {
    setMode(newMode);
    setValue(newMode === 'time' ? DEFAULT_TIME_OPTION : DEFAULT_WORD_COUNT);
  };

  const handleValueChange = (newValue: number) => {
    setValue(newValue);
  };

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[var(--background)] grain p-4">
        <div className="text-center font-sans">
          <p className="text-[var(--error)] mb-6 font-medium">Failed to load words: {error}</p>
          <button
            onClick={refreshWords}
            className="bg-[var(--accent)] text-white px-6 py-3 rounded-2xl font-semibold hover:bg-[var(--accent-hover)] transition-colors"
          >
            Retry
          </button>
        </div>
      </div>
    );
  }

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[var(--background)] grain p-4">
        <div className="text-center font-sans">
          <div className="animate-spin rounded-full h-14 w-14 border-2 border-[var(--border)] border-t-[var(--accent)] mx-auto mb-6" />
          <p className="text-[var(--muted)] font-medium">Loading words...</p>
        </div>
      </div>
    );
  }

  if (isTestActive) {
    return <TypingTest words={words} mode={mode} value={value} onRestart={handleRestart} />;
  }

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-[var(--background)] grain p-6 md:p-8">
      <div className="w-full max-w-xl mx-auto text-center">
        <h1 className="font-display text-6xl md:text-7xl lg:text-8xl font-extrabold tracking-tight text-[var(--foreground)] mb-2">
          FuzzyTyper
        </h1>
        <p className="text-[var(--muted)] font-sans text-lg md:text-xl mb-14 font-medium">
          Type fast. Stay cozy.
        </p>

        <div className="bg-[var(--surface-elevated)] rounded-3xl p-8 md:p-10 shadow-lg border border-[var(--border)]">
          <ModeSelector
            mode={mode}
            onModeChange={handleModeChange}
            value={value}
            onValueChange={handleValueChange}
          />

          <div className="flex flex-col sm:flex-row gap-4 justify-center mt-8">
            <button
              onClick={handleStart}
              className="bg-[var(--accent)] text-white px-8 py-4 rounded-2xl font-semibold text-lg hover:bg-[var(--accent-hover)] transition-colors shadow-md hover:shadow-lg font-sans"
            >
              Start Test
            </button>
            <button
              onClick={refreshWords}
              className="bg-[var(--surface)] text-[var(--foreground)] px-8 py-4 rounded-2xl font-semibold text-lg border border-[var(--border)] hover:bg-[var(--border)] transition-colors font-sans"
            >
              Refresh Words
            </button>
          </div>
        </div>

        <p className="mt-10 text-[var(--muted)] text-sm font-medium font-sans">
          Press any key to start typing once the test begins
        </p>
        <p className="mt-1 text-[var(--muted)] text-sm font-sans">
          Backspace to fix • Space for next word
        </p>
      </div>
    </div>
  );
}
