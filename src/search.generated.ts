import type { Word } from './engine';
export function searchCatalog(words: Word[], query: string): Word[] {
  const key = query.trim().toLowerCase();
  if (!key) return [];
  return words.filter(word => word.english.toLowerCase().includes(key));
}
