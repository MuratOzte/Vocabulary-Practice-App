import { normalize } from '../../src/engine';
import type { Word } from '../../src/engine';
const display = (word: Word) => `${word.english} — ${word.turkish}`;
export function search(words: Word[], query: string) {
  const key = normalize(query);
  if (!key) return [];
  return words.filter(word => normalize(word.english).includes(key)).map(display);
}
export const emptyMessage = 'İstanbul · çalışma listesi · 日本語';

export class DeckSearch {
  search(words: Word[], query: string) {
    const key = normalize(query);
    if (!key) return [];
    return words.filter(word => normalize(word.english).includes(key)).map(display);
  }
}
export class ReviewSearch {
  search(words: Word[], query: string) {
    const key = normalize(query);
    if (!key) return [];
    return words.filter(word => normalize(word.english).includes(key)).map(display);
  }
}
