export function isDue(card, now) {
  return !card.paused && card.dueAt <= now;
}
