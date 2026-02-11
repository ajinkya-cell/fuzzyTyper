'use client';

interface WordDisplayProps {
  words: string[];
  currentWordIndex: number;
  currentCharIndex: number;
  typedChars: Record<number, string>;
}

export function WordDisplay({ words, currentWordIndex, currentCharIndex, typedChars }: WordDisplayProps) {
  return (
    <div className="max-w-5xl mx-auto mb-12 px-4 font-mono relative min-h-[200px] flex flex-wrap items-start content-start select-none outline-none">
      <div className="text-2xl md:text-3xl lg:text-4xl leading-relaxed tracking-wide text-left break-words w-full">
        {words.map((word, wordIndex) => {
          const isCurrentWord = wordIndex === currentWordIndex;
          const typedWord = typedChars[wordIndex] || '';
          
          return (
            <span
              key={wordIndex}
              className={`inline-block mr-4 mb-4 rounded-xl px-2 py-1 transition-all duration-200 ${
                isCurrentWord 
                  ? 'bg-[var(--surface-elevated)] shadow-lg scale-105 z-10 ring-1 ring-[var(--border)]' 
                  : 'opacity-70 grayscale-[0.5]'
              }`}
            >
              {word.split('').map((char, charIndex) => {
                const isCurrentChar = isCurrentWord && charIndex === currentCharIndex;
                const isTyped = charIndex < typedWord.length;
                const isCorrect = isTyped && typedWord[charIndex] === char.toLowerCase();
                
                let charClass = 'relative inline-block transition-colors duration-100 ';
                
                if (isCurrentChar) {
                  charClass += 'text-[var(--foreground)] after:content-[""] after:absolute after:inset-0 after:bg-[var(--accent)]/40 after:animate-pulse after:rounded-[2px] ';
                } else if (isTyped) {
                  charClass += isCorrect ? 'text-[var(--foreground)] ' : 'text-[var(--error)] underline decoration-wavy decoration-2 decoration-[var(--error)] underline-offset-4 ';
                } else {
                  charClass += 'text-[var(--muted)]/60 ';
                }

                return (
                  <span key={charIndex} className={charClass}>
                    {char}
                  </span>
                );
              })}
              {/* Cursor at end of word if needed */}
              {isCurrentWord && currentCharIndex === word.length && (
                <span className="relative inline-block w-2.5 h-[1em] align-middle -ml-1">
                  <span className="absolute inset-0 bg-[var(--accent)]/40 animate-pulse rounded-[2px]" />
                </span>
              )}
            </span>
          );
        })}
      </div>
    </div>
  );
}

