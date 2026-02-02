'use client';

import { useEffect, useMemo } from 'react';
import { Mode, useTyping } from '@/hooks/useTyping';
import { WordDisplay } from './WordDisplay';
import { StatsDisplay } from './StatsDisplay';
import { Results } from './Results';
import { Error, TimeSample } from '@/lib/calculations';

interface TypingTestProps {
  words: string[];
  mode: Mode;
  value: number;
  onRestart: () => void;
}

export function TypingTest({ words, mode, value, onRestart }: TypingTestProps) {
  const {
    currentWordIndex,
    currentCharIndex,
    errors,
    isStarted,
    isFinished,
    elapsedTime,
    timeLeft,
    startTime,
    endTime,
    typedChars,
    getWPM,
    getAccuracy,
    getTimeAnalysis
  } = useTyping({
    words,
    mode,
    targetWords: mode === 'word' ? value : undefined,
    targetSeconds: mode === 'time' ? value : undefined
  });

  const wpm = getWPM();
  const accuracy = getAccuracy();

  const timeTaken = startTime > 0 ? (endTime - startTime) / 1000 : 0;

  const { totalChars, correctChars } = useMemo(() => {
    const allTyped = Object.values(typedChars);
    let total = 0;
    let correct = 0;
    
    for (let wordIdx = 0; wordIdx < allTyped.length; wordIdx++) {
      const typedWord = allTyped[wordIdx] || '';
      const expectedWord = words[wordIdx] || '';
      
      for (let charIdx = 0; charIdx < typedWord.length; charIdx++) {
        total++;
        if (typedWord[charIdx] === expectedWord[charIdx]?.toLowerCase()) {
          correct++;
        }
      }
    }
    
    return { totalChars: total, correctChars: correct };
  }, [typedChars, words]);

  const timeAnalysis: TimeSample[] = getTimeAnalysis();

  if (isFinished) {
    return (
      <Results
        wpm={wpm}
        accuracy={accuracy}
        correctChars={correctChars}
        incorrectChars={totalChars - correctChars}
        totalChars={totalChars}
        timeTaken={timeTaken}
        errors={errors}
        timeAnalysis={timeAnalysis}
        onRestart={onRestart}
      />
    );
  }

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-[var(--background)] grain p-6 md:p-8">
      {!isStarted && (
        <div className="mb-10 text-center font-sans">
          <h2 className="font-display text-2xl md:text-3xl font-bold text-[var(--foreground)] mb-2">Start typing to begin</h2>
          <p className="text-[var(--muted)] font-medium">Press any key to start the test</p>
        </div>
      )}

      <StatsDisplay
        wpm={wpm}
        accuracy={accuracy}
        timeLeft={timeLeft}
        wordsCompleted={currentWordIndex}
        totalWords={mode === 'word' ? value : words.length}
        mode={mode}
      />

      <WordDisplay
        words={words}
        currentWordIndex={currentWordIndex}
        currentCharIndex={currentCharIndex}
        typedChars={typedChars}
      />
    </div>
  );
}
