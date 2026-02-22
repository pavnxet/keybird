import { DICTIONARY } from './dictionary';
import { TypingMode } from '@/types';

const canType = (word: string, keys: string[]) => {
  const keySet = new Set(keys.map(k => k.toLowerCase()));
  return word.split('').every(char => keySet.has(char.toLowerCase()));
};

export const generatePseudoWord = (
  availableKeys: string[],
  focusKeys: string[],
  length: number = 5
): string => {
  let word = '';
  // Ensure we can actually generate something
  if (availableKeys.length === 0) return '';

  for (let i = 0; i < length; i++) {
    // 60% chance to use focus keys if available
    let pool = availableKeys;
    if (focusKeys.length > 0 && Math.random() < 0.6) {
      pool = focusKeys;
    }

    // If pool is empty (shouldn't happen if logic is right), fallback to available
    if (pool.length === 0) pool = availableKeys;

    const char = pool[Math.floor(Math.random() * pool.length)];
    word += char;
  }
  return word;
};

export const generateWordBatch = (
  count: number,
  availableKeys: string[],
  focusKeys: string[],
  mode: TypingMode
): string[] => {
  const words: string[] = [];

  // Normalize keys to lowercase for matching
  const allKeysLower = availableKeys.map(k => k.toLowerCase());
  const focusKeysLower = focusKeys.map(k => k.toLowerCase());

  // Filter dictionary for valid words
  const validDictionaryWords = DICTIONARY.filter(w => canType(w, allKeysLower));

  // Words that contain at least one focus key
  const focusDictionaryWords = validDictionaryWords.filter(w =>
    focusKeysLower.some(k => w.includes(k))
  );

  for (let i = 0; i < count; i++) {
    let type = mode;
    if (mode === 'hybrid') {
      // 70% Real Words (if possible), 30% Drill
      type = Math.random() < 0.7 ? 'dictionary' : 'drill';
    }

    if (type === 'dictionary') {
      // If we have focus words, prioritize them (70% chance)
      let pool = validDictionaryWords;
      if (focusDictionaryWords.length > 0 && Math.random() < 0.7) {
        pool = focusDictionaryWords;
      }

      if (pool.length > 0) {
        words.push(pool[Math.floor(Math.random() * pool.length)]);
      } else {
        // Fallback if no words match current keys
        type = 'drill';
      }
    }

    if (type === 'drill') {
      // Scale length based on key count (approx level)
      // early levels: 3-4 chars, later: 5-8
      const minLen = availableKeys.length < 6 ? 3 : 5;
      const maxLen = availableKeys.length < 6 ? 4 : 8;
      const len = Math.floor(Math.random() * (maxLen - minLen + 1)) + minLen;

      words.push(generatePseudoWord(availableKeys, focusKeys, len));
    }
  }
  return words;
};
