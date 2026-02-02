'use client';

import { useState, useRef, useCallback, useEffect } from 'react';
import { Error, TimeSample } from '@/lib/calculations';
import { SAMPLE_INTERVAL_MS } from '@/lib/constants';

export type Mode = 'word' | 'time';

interface UseTypingProps {
  words: string[];
  mode: Mode;
  targetWords?: number;
  targetSeconds?: number;
}

export function useTyping({ words, mode, targetWords = 25, targetSeconds = 30 }: UseTypingProps) {
  const [currentWordIndex, setCurrentWordIndex] = useState(0);
  const [currentCharIndex, setCurrentCharIndex] = useState(0);
  const [typedChars, setTypedChars] = useState<Record<number, string>>({});
  const [errors, setErrors] = useState<Error[]>([]);
  const [isStarted, setIsStarted] = useState(false);
  const [isFinished, setIsFinished] = useState(false);
  const [startTime, setStartTime] = useState(0);
  const [endTime, setEndTime] = useState(0);
  const [elapsedTime, setElapsedTime] = useState(0);
  const [timeLeft, setTimeLeft] = useState(targetSeconds);

  const wpmHistoryRef = useRef<number[]>([]);
  const accuracyHistoryRef = useRef<number[]>([]);
  const sampleIntervalRef = useRef<NodeJS.Timeout | null>(null);
  const timerIntervalRef = useRef<NodeJS.Timeout | null>(null);

  const startTimeRef = useRef(0);
  const typedCharsRef = useRef<Record<number, string>>({});
  const wordsRef = useRef<string[]>([]);

  typedCharsRef.current = typedChars;
  wordsRef.current = words;

  const startTest = useCallback(() => {
    if (isStarted) return;
    
    setIsStarted(true);
    const now = Date.now();
    setStartTime(now);
    startTimeRef.current = now;
    setTimeLeft(targetSeconds || 0);
    
    wpmHistoryRef.current = [];
    accuracyHistoryRef.current = [];

    sampleIntervalRef.current = setInterval(() => {
      const now = Date.now();
      const elapsed = (now - startTimeRef.current) / 1000;
      const typed = typedCharsRef.current;
      const wordList = wordsRef.current;
      
      let correctCount = 0;
      let totalCount = 0;
      
      for (let wordIdx = 0; wordIdx < wordList.length; wordIdx++) {
        const typedWord = typed[wordIdx] || '';
        const expectedWord = wordList[wordIdx] || '';
        
        for (let charIdx = 0; charIdx < typedWord.length; charIdx++) {
          totalCount++;
          if (typedWord[charIdx] === expectedWord[charIdx]?.toLowerCase()) {
            correctCount++;
          }
        }
      }
      
      const wpm = elapsed > 0 ? Math.round((correctCount / 5) / (elapsed / 60)) : 0;
      const accuracy = totalCount > 0 ? Math.round((correctCount / totalCount) * 100) : 100;
      
      wpmHistoryRef.current.push(wpm);
      accuracyHistoryRef.current.push(accuracy);
    }, SAMPLE_INTERVAL_MS);

    if (mode === 'time') {
      timerIntervalRef.current = setInterval(() => {
        const elapsed = Math.round((Date.now() - startTimeRef.current) / 1000);
        setElapsedTime(elapsed);
        setTimeLeft(prev => {
          const newTime = Math.max(0, (targetSeconds || 0) - elapsed);
          if (newTime <= 0) {
            finishTest();
          }
          return newTime;
        });
      }, 100);
    }
  }, [isStarted, mode, targetSeconds]);

  const finishTest = useCallback(() => {
    if (isFinished) return;
    setIsFinished(true);
    setEndTime(Date.now());
    if (sampleIntervalRef.current) {
      clearInterval(sampleIntervalRef.current);
    }
    if (timerIntervalRef.current) {
      clearInterval(timerIntervalRef.current);
    }
  }, [isFinished]);

  const resetTest = useCallback(() => {
    setCurrentWordIndex(0);
    setCurrentCharIndex(0);
    setTypedChars({});
    setErrors([]);
    setIsStarted(false);
    setIsFinished(false);
    setStartTime(0);
    setEndTime(0);
    setElapsedTime(0);
    setTimeLeft(targetSeconds || 0);
    wpmHistoryRef.current = [];
    accuracyHistoryRef.current = [];
    if (sampleIntervalRef.current) {
      clearInterval(sampleIntervalRef.current);
    }
    if (timerIntervalRef.current) {
      clearInterval(timerIntervalRef.current);
    }
  }, [targetSeconds]);

  const handleKeyDown = useCallback((e: KeyboardEvent) => {
    if (isFinished || !words.length) return;

    if (!isStarted && e.key.length === 1 && !e.ctrlKey && !e.metaKey && !e.altKey) {
      startTest();
    }

    const currentWord = words[currentWordIndex];
    
    if (e.key === 'Backspace') {
      if (currentCharIndex > 0) {
        const newIndex = currentCharIndex - 1;
        setCurrentCharIndex(newIndex);
        setTypedChars(prev => {
          const newTyped = { ...prev };
          const currentTyped = newTyped[currentWordIndex] || '';
          newTyped[currentWordIndex] = currentTyped.slice(0, -1);
          if (newTyped[currentWordIndex] === '') {
            delete newTyped[currentWordIndex];
          }
          return newTyped;
        });
      } else if (currentWordIndex > 0) {
        const prevWordIndex = currentWordIndex - 1;
        const prevTyped = typedChars[prevWordIndex];
        if (prevTyped) {
          setCurrentWordIndex(prevWordIndex);
          setCurrentCharIndex(prevTyped.length);
        }
      }
      return;
    }

    if (e.key === ' ') {
      e.preventDefault();
      if (currentCharIndex > 0 || typedChars[currentWordIndex]) {
        const nextIndex = currentWordIndex + 1;
        setCurrentWordIndex(nextIndex);
        setCurrentCharIndex(0);
        
        if (mode === 'word' && nextIndex >= targetWords) {
          finishTest();
        }
      }
      return;
    }

    if (e.key.length === 1 && !e.ctrlKey && !e.metaKey && !e.altKey) {
      const expectedChar = currentWord[currentCharIndex]?.toLowerCase();
      const typedChar = e.key.toLowerCase();
      
      if (expectedChar) {
        setTypedChars(prev => ({
          ...prev,
          [currentWordIndex]: (prev[currentWordIndex] || '') + typedChar
        }));

        if (typedChar !== expectedChar) {
          setErrors(prev => [...prev, {
            char: typedChar,
            expected: expectedChar,
            actual: typedChar,
            timestamp: Date.now(),
            wordIndex: currentWordIndex,
            charIndex: currentCharIndex
          }]);
        }

        setCurrentCharIndex(prev => prev + 1);

        if (mode === 'time' && currentWordIndex >= words.length - 1 && currentCharIndex >= currentWord.length - 1) {
          finishTest();
        }
      }
    }
  }, [isStarted, isFinished, words, currentWordIndex, currentCharIndex, typedChars, mode, targetWords, startTest, finishTest]);

  useEffect(() => {
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleKeyDown]);

  useEffect(() => {
    return () => {
      if (sampleIntervalRef.current) {
        clearInterval(sampleIntervalRef.current);
      }
      if (timerIntervalRef.current) {
        clearInterval(timerIntervalRef.current);
      }
    };
  }, []);

  useEffect(() => {
    if (isStarted && mode === 'word' && !isFinished) {
      const interval = setInterval(() => {
        const elapsed = Math.round((Date.now() - startTimeRef.current) / 1000);
        setElapsedTime(elapsed);
      }, 100);
      return () => clearInterval(interval);
    }
  }, [isStarted, isFinished, mode]);

  const currentWord = words[currentWordIndex] || '';
  const typedText = typedChars[currentWordIndex] || '';

  const getWPM = useCallback((): number => {
    if (elapsedTime === 0) return 0;
    
    let correctCount = 0;
    const allTyped = Object.values(typedChars);
    
    for (let wordIdx = 0; wordIdx < allTyped.length; wordIdx++) {
      const typedWord = allTyped[wordIdx] || '';
      const expectedWord = words[wordIdx] || '';
      
      for (let charIdx = 0; charIdx < typedWord.length; charIdx++) {
        if (typedWord[charIdx] === expectedWord[charIdx]?.toLowerCase()) {
          correctCount++;
        }
      }
    }
    
    return Math.round((correctCount / 5) / (elapsedTime / 60));
  }, [elapsedTime, typedChars, words]);

  const getAccuracy = useCallback((): number => {
    const allTyped = Object.values(typedChars);
    let correctCount = 0;
    let totalCount = 0;
    
    for (let wordIdx = 0; wordIdx < allTyped.length; wordIdx++) {
      const typedWord = allTyped[wordIdx] || '';
      const expectedWord = words[wordIdx] || '';
      
      for (let charIdx = 0; charIdx < typedWord.length; charIdx++) {
        totalCount++;
        if (typedWord[charIdx] === expectedWord[charIdx]?.toLowerCase()) {
          correctCount++;
        }
      }
    }
    
    if (totalCount === 0) return 100;
    return Math.round((correctCount / totalCount) * 100);
  }, [typedChars, words]);

  const getTimeAnalysis = useCallback((): TimeSample[] => {
    return wpmHistoryRef.current.map((wpm, i) => ({
      time: i + 1,
      wpm,
      accuracy: accuracyHistoryRef.current[i] || 0
    }));
  }, []);

  return {
    currentWord,
    currentWordIndex,
    currentCharIndex,
    typedText,
    errors,
    isStarted,
    isFinished,
    elapsedTime,
    timeLeft,
    startTime,
    endTime,
    typedChars,
    handleKeyDown,
    startTest,
    finishTest,
    resetTest,
    getWPM,
    getAccuracy,
    getTimeAnalysis
  };
}
