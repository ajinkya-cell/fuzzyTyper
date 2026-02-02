export interface Error {
  char: string;
  expected: string;
  actual: string;
  timestamp: number;
  wordIndex: number;
  charIndex: number;
}

export interface TimeSample {
  time: number;
  wpm: number;
  accuracy: number;
}

export interface ErrorCount {
  key: string;
  count: number;
}

export function calculateWPM(chars: number, timeSeconds: number): number {
  if (timeSeconds === 0) return 0;
  const words = chars / 5;
  return Math.round((words / timeSeconds) * 60);
}

export function calculateAccuracy(correct: number, total: number): number {
  if (total === 0) return 100;
  return Math.round((correct / total) * 100);
}

export function generateTimeAnalysis(
  wpmHistory: number[],
  accuracyHistory: number[],
  startTime: number,
  endTime: number
): TimeSample[] {
  const duration = endTime - startTime;
  const samples: TimeSample[] = [];
  
  for (let i = 0; i < wpmHistory.length; i++) {
    samples.push({
      time: Math.round((i + 1) * (duration / wpmHistory.length) / 1000),
      wpm: wpmHistory[i],
      accuracy: accuracyHistory[i]
    });
  }
  
  return samples;
}

export function generateErrorHeatmap(errors: Error[]): ErrorCount[] {
  const errorMap = new Map<string, number>();
  
  errors.forEach(error => {
    const key = error.expected.toLowerCase();
    errorMap.set(key, (errorMap.get(key) || 0) + 1);
  });
  
  return Array.from(errorMap.entries())
    .map(([key, count]) => ({ key, count }))
    .sort((a, b) => b.count - a.count)
    .slice(0, 15);
}

export function calculateTypingSpeedMetrics(
  typedChars: string,
  correctChars: number,
  totalChars: number,
  timeSeconds: number
) {
  const wpm = calculateWPM(correctChars, timeSeconds);
  const accuracy = calculateAccuracy(correctChars, totalChars);
  
  return {
    wpm,
    accuracy,
    correctChars,
    incorrectChars: totalChars - correctChars,
    totalChars
  };
}
