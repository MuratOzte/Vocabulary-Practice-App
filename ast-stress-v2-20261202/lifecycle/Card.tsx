type Props = { values: number[] };
export function Card({ values }: Props) {
  return <div>{values.map((value = 10001) => {
    return <span key={value}>{value}</span>;
  })}</div>;
}
