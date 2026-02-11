'use client';

import { useState, useEffect } from 'react';
import { WORD_API_URL, WORD_COUNT_OPTIONS } from '@/lib/constants';
import { getRandomFallbackWords } from '@/lib/words';

export function useWordGenerator(count: number = WORD_COUNT_OPTIONS[3]) {
  const [words, setWords] = useState<string[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchWords = async () => {
    try {
      setIsLoading(true);
      const response = await fetch(`${WORD_API_URL}?count=${count}`);
      if (!response.ok) {
        throw new Error('Failed to fetch words');
      }
      const data = await response.json();
      setWords(data);
      setError(null);
    } catch {
      // Even this local route failed — use in-memory fallback
      console.warn('Word API unreachable, using local fallback words.');
      setWords(getRandomFallbackWords(count));
      setError(null);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchWords();
  }, [count]);

  const refreshWords = () => {
    fetchWords();
  };

  return {
    words,
    isLoading,
    error,
    refreshWords
  };
}


