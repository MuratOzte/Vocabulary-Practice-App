export function Badge({ count }: { count: number }) {
  return <div>{count && <span>Cards</span>}</div>;
}
