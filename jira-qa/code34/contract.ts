export function port(value: unknown): number {
  if (typeof value !== "number") throw new Error("invalid port");
  return value + 1;
}
