import { loadTotal as readTotal } from "./barrel";
export const next = () => readTotal().total + 1;
