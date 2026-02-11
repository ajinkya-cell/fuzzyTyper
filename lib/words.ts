// Fallback word list used when the external API is unreachable
const FALLBACK_WORDS: string[] = [
  "the", "be", "to", "of", "and", "a", "in", "that", "have", "it",
  "for", "not", "on", "with", "he", "as", "you", "do", "at", "this",
  "but", "his", "by", "from", "they", "we", "say", "her", "she", "or",
  "an", "will", "my", "one", "all", "would", "there", "their", "what",
  "so", "up", "out", "if", "about", "who", "get", "which", "go", "me",
  "when", "make", "can", "like", "time", "no", "just", "him", "know",
  "take", "people", "into", "year", "your", "good", "some", "could",
  "them", "see", "other", "than", "then", "now", "look", "only", "come",
  "its", "over", "think", "also", "back", "after", "use", "two", "how",
  "our", "work", "first", "well", "way", "even", "new", "want", "because",
  "any", "these", "give", "day", "most", "us", "great", "between", "need",
  "large", "often", "hand", "high", "place", "hold", "find", "here",
  "thing", "many", "right", "still", "own", "point", "form", "each",
  "hear", "long", "both", "little", "very", "after", "word", "help",
  "where", "much", "before", "line", "move", "live", "found", "next",
  "world", "below", "went", "last", "might", "hard", "begin", "life",
  "country", "never", "start", "city", "earth", "seem", "light", "group",
  "under", "keep", "feet", "land", "head", "near", "build", "self",
  "fact", "area", "water", "north", "small", "part", "turn", "real",
  "leave", "class", "sure", "grow", "fish", "story", "type", "book",
  "carry", "took", "science", "paper", "music", "river", "state",
  "once", "base", "hear", "horse", "left", "page", "door", "open",
  "fire", "half", "rain", "power", "town", "plant", "cover", "food",
  "sun", "four", "thought", "color", "cross", "farm", "clear", "easy",
  "shape", "check", "family", "change", "body", "lead", "play", "stand",
  "learn", "should", "study", "still", "house", "talk", "game", "down",
  "system", "made", "full", "east", "must", "plan", "run", "side",
  "being", "while", "idea", "love", "head", "face", "above", "heart",
  "south", "west", "drive", "ship", "bring", "dark", "past", "best",
  "unit", "told", "fast", "voice", "sit", "upon", "done", "below",
  "true", "name", "read", "test", "kind", "call", "sure", "five",
  "step", "early", "white", "reach", "fact", "young", "less", "field",
  "sound", "table", "level", "seven", "pull", "free", "simple", "mark",
  "note", "order", "hands", "local", "tried", "close", "power", "front",
  "along", "late", "race", "given", "draw", "seen", "wrote", "inside",
  "black", "green", "stood", "space", "force", "rule", "known", "money",
  "deep", "happy", "child", "eight", "allow", "print", "dead", "focus",
  "whole", "woman", "short", "night", "case", "view", "today", "human"
];

/**
 * Returns a shuffled selection of `count` words from the fallback list.
 */
export function getRandomFallbackWords(count: number): string[] {
  const shuffled = [...FALLBACK_WORDS].sort(() => Math.random() - 0.5);
  return shuffled.slice(0, Math.min(count, shuffled.length));
}
