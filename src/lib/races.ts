import type { Race } from "./types";
import arima2026 from "@/data/races/arima-2026";

// レース追加 = data/races/ にファイルを足して、ここに1行追加する
export const races: Race[] = [arima2026];

export const getRace = (id: string) => races.find((r) => r.id === id);
