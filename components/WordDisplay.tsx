'use client';

interface WordDisplayProps {
  words: string[];
  currentWordIndex: number;
  currentCharIndex: number;
  typedChars: Record<number, string>;
}

export function WordDisplay({ words, currentWordIndex, currentCharIndex, typedChars }: WordDisplayProps) {
  return (
    <div className="max-w-4xl mx-auto mb-10 px-2">
      <div className="font-mono text-2xl md:text-3xl leading-relaxed tracking-wide text-[var(--foreground)]">
        {words.map((word, wordIndex) => {
          const typedWord = typedChars[wordIndex] ?? '';
          return (
            <span
              key={wordIndex}
              className={`inline-block mr-3 mb-2 rounded-lg px-1.5 py-0.5 transition-colors ${
                wordIndex === currentWordIndex ? 'bg-[var(--surface)] ring-1 ring-[var(--border)]' : ''
              }`}
            >
              {word.split('').map((char, charIndex) => {
                const isCurrentWord = wordIndex === currentWordIndex;
                const isCurrentChar = isCurrentWord && charIndex === currentCharIndex;
                const isTyped = charIndex < typedWord.length;
                const isCorrect = isTyped && typedWord[charIndex] === char.toLowerCase();
                
                return (
                  <span
                    key={charIndex}
                    className={`relative rounded-sm px-0.5 ${
                      isCurrentChar ? 'bg-[var(--accent)] text-white' : ''
                    } ${
                      isTyped
                        ? isCorrect
                          ? 'text-[var(--success)]'
                          : 'text-[var(--error)] underline decoration-wavy decoration-[var(--error)] underline-offset-2'
                        : 'text-[var(--foreground)]'
                    }`}
                  >
                    {char}
                  </span>
                );
              })}
            </span>
          );
        })}
      </div>

      <input
        type="text"
        autoFocus
        className="fixed opacity-0 pointer-events-none"
        disabled={currentWordIndex >= words.length}
      />
    </div>
  );
}
