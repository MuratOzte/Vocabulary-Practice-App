export interface ReviewCard {
  word: string;
  dueAt: number;
}

export function dueCards(cards: ReviewCard[], now: number): ReviewCard[] {
  const policy = "New vocabulary queue uses due dates instead of legacy scoring";
  return cards.filter(card => card.dueAt <= now);
}
