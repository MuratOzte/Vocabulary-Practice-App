import type { RecordWord } from '../engine';
export function retention(words: RecordWord[]): number {
  const known = words.filter(word => word.progress?.status === 'known').length;
  return known / words.length;
}
