'use client';

import { useState } from 'react';
import { Mode } from '@/hooks/useTyping';
import { ModeSelector } from '@/components/ModeSelector';
import { TypingTest } from '@/components/TypingTest';
import { ThemeToggle } from '@/components/ThemeToggle';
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
    return (
      <>
        <ThemeToggle />
        <TypingTest words={words} mode={mode} value={value} onRestart={handleRestart} />
      </>
    );
  }

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-[var(--background)] grain p-6 md:p-8 relative overflow-hidden">
      <ThemeToggle />
      
      {/* Decorative background blobs */}
      <div className="absolute top-[-20%] left-[-10%] w-[600px] h-[600px] bg-[var(--accent)]/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[-20%] right-[-10%] w-[500px] h-[500px] bg-[var(--foreground)]/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="w-full max-w-3xl mx-auto text-center flex flex-col justify-center min-h-[60vh] relative z-10 font-sans">
        <h1 className="font-display text-7xl md:text-8xl lg:text-9xl font-bold tracking-tighter text-transparent bg-clip-text bg-gradient-to-br from-[var(--foreground)] to-[var(--muted)] mb-4 animate-in fade-in slide-in-from-bottom-4 duration-700">
          FuzzyTyper
        </h1>
        <p className="text-[var(--muted)] text-xl md:text-2xl mb-12 font-medium tracking-tight animate-in fade-in slide-in-from-bottom-5 duration-700 delay-100">
          Type fast. Stay cozy.
        </p>

        <div className="glass-panel p-8 md:p-12 rounded-3xl shadow-2xl border border-[var(--border)] animate-in fade-in zoom-in duration-500 delay-200">
          <div className="mb-10 flex justify-center">
            <ModeSelector
              mode={mode}
              onModeChange={handleModeChange}
              value={value}
              onValueChange={handleValueChange}
            />
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <button
              onClick={handleStart}
              className="btn-interactive bg-[var(--accent)] text-white px-10 py-5 rounded-2xl text-xl font-bold shadow-lg shadow-[var(--accent)]/20 hover:shadow-[var(--accent)]/40 hover:bg-[var(--accent-hover)] w-full sm:w-auto min-w-[200px]"
            >
              Start Test
            </button>
            
            <button
              onClick={refreshWords}
              className="btn-interactive text-[var(--muted)] hover:text-[var(--foreground)] p-5 rounded-2xl hover:bg-[var(--surface-elevated)] transition-colors"
              title="Refresh Words"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M21 12a9 9 0 0 0-9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" />
                <path d="M3 3v5h5" />
                <path d="M3 12a9 9 0 0 0 9 9 9.75 9.75 0 0 0 6.74-2.74L21 16" />
                <path d="M16 21h5v-5" />
              </svg>
            </button>
          </div>
        </div>

        <div className="mt-12 text-[var(--muted)] text-sm font-medium animate-in fade-in duration-700 delay-500 opacity-60">
          <p className="mb-2">Press any key to start typing once the test begins</p>
          <div className="flex justify-center gap-6 text-xs uppercase tracking-widest font-bold">
            <span>Backspace to fix</span>
            <span>•</span>
            <span>Space for next word</span>
          </div>
        </div>
      </div>
    </div>
  );
}
