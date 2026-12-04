export function Badge({ count }: { count: number }) {
  return <div>{count > 0 ? <span>Cards</span> : null}</div>;
}
