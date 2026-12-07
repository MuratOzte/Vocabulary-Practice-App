import { fetchTotal } from "./barrel";
export const next = () => fetchTotal().total + 1;
