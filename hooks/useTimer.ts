'use client';

import { useState, useEffect, useRef, useCallback } from 'react';

export function useTimer(initialSeconds: number, isActive: boolean) {
  const [secondsLeft, setSecondsLeft] = useState(initialSeconds);
  const [isExpired, setIsExpired] = useState(false);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);
  const startTimeRef = useRef<number | null>(null);

  const reset = useCallback(() => {
    setSecondsLeft(initialSeconds);
    setIsExpired(false);
    startTimeRef.current = null;
  }, [initialSeconds]);

  const pause = useCallback(() => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
  }, []);

  useEffect(() => {
    if (isActive && !isExpired) {
      startTimeRef.current = Date.now();
      
      intervalRef.current = setInterval(() => {
        setSecondsLeft((prev) => {
          if (prev <= 1) {
            pause();
            setIsExpired(true);
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }

    return () => {
      pause();
    };
  }, [isActive, isExpired, pause]);

  const getElapsedTime = useCallback((): number => {
    if (!startTimeRef.current || !isActive) return 0;
    return Math.round((Date.now() - startTimeRef.current) / 1000);
  }, [isActive]);

  return {
    secondsLeft,
    isExpired,
    reset,
    pause,
    getElapsedTime
  };
}
