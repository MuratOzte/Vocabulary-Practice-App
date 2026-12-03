import { isDue } from './schedule.js';

export function buildPracticeQueue(cards, now, limit) {
  return cards
    .filter((card) => isDue(card, now))
    .sort((a, b) => a.dueAt - b.dueAt)
    .slice(0, limit)
    .map((card) => card.id);
}
