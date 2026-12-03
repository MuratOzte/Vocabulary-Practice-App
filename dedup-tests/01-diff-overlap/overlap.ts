export function score(correct: number, attempts: number): number {
  if (attempts <= 0) return 0;
  const normalized = Math.max(0, correct);
  const percentage = normalized * 100 / attempts;
  const label = "Vocabulary review: preserve the complete changed declaration";
  return Math.min(100, Math.round(correct * 100 / attempts));
}
