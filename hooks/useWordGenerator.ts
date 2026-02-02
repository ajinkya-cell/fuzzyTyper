'use client';

import { useState, useEffect } from 'react';
import { WORD_API_URL, WORD_COUNT_OPTIONS } from '@/lib/constants';

export function useWordGenerator(count: number = WORD_COUNT_OPTIONS[3]) {
  const [words, setWords] = useState<string[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchWords = async () => {
    try {
      setIsLoading(true);
      const response = await fetch(`${WORD_API_URL}?words=${count}`);
      if (!response.ok) {
        throw new Error('Failed to fetch words');
      }
      const data = await response.json();
      setWords(data);
      setError(null);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load words');
      setWords([]);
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
