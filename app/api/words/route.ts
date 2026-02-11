import { NextRequest, NextResponse } from 'next/server';
import { getRandomFallbackWords } from '@/lib/words';

// Seed words used to generate varied word associations from Datamuse
const SEED_WORDS = [
  'time', 'world', 'life', 'hand', 'work', 'place', 'water', 'house',
  'light', 'story', 'night', 'point', 'heart', 'music', 'earth',
  'change', 'power', 'nature', 'sound', 'space', 'game', 'color',
  'river', 'field', 'fire', 'dream', 'stone', 'wind', 'cloud',
  'forest', 'ocean', 'mountain', 'garden', 'silver', 'golden',
];

function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

/**
 * GET /api/words?count=100
 *
 * Primary: Datamuse API (free, no key, very reliable)
 * Fallback: local word list
 */
export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const count = Math.min(Number(searchParams.get('count')) || 100, 500);

  // --- Primary: Datamuse API ---
  try {
    // Pick 2-3 random seed words and fetch related words for variety
    const seeds = shuffle(SEED_WORDS).slice(0, 3);
    const perSeed = Math.ceil(count / seeds.length) + 10; // fetch extra to account for deduplication

    const fetches = seeds.map(seed =>
      fetch(`https://api.datamuse.com/words?ml=${seed}&max=${perSeed}`, {
        signal: AbortSignal.timeout(5000),
      }).then(res => (res.ok ? res.json() : []))
        .catch(() => [])
    );

    const results = await Promise.all(fetches);
    const allWords: string[] = results
      .flat()
      .map((item: { word: string }) => item.word)
      .filter((w: string) => /^[a-z]+$/.test(w) && w.length >= 2 && w.length <= 10); // only clean lowercase words

    // Deduplicate and shuffle
    const unique = shuffle([...new Set(allWords)]);

    if (unique.length >= count) {
      return NextResponse.json(unique.slice(0, count));
    }

    // If we didn't get enough, pad with fallback words
    const fallback = getRandomFallbackWords(count - unique.length);
    return NextResponse.json(shuffle([...unique, ...fallback]).slice(0, count));
  } catch {
    // Datamuse completely failed
  }

  // --- Fallback: local word list ---
  const words = getRandomFallbackWords(count);
  return NextResponse.json(words);
}
