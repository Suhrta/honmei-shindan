import type { Horse, Race } from "./types";

export function horseTags(h: Horse): Set<string> {
  const t = new Set(h.tags);
  const p = h.popularity;
  t.add(p <= 3 ? "fav" : p <= 6 ? "pop" : p <= 10 ? "mid" : "long");
  if (p <= 6) t.add("top6");
  t.add(h.age >= 6 ? "age6up" : `age${h.age}`);
  if (h.sex === "牝") t.add("female");
  if (h.foreign) t.add("foreign");
  return t;
}

export type Scored = { horse: Horse; total: number; matched: number; reasons: { qi: number; points: number }[] };

/** answers[i] = 質問iで選んだ選択肢のindex */
export function score(race: Race, answers: number[]): Scored[] {
  return race.horses.map((horse) => {
    const tags = horseTags(horse);
    let total = 0;
    const reasons: Scored["reasons"] = [];
    race.questions.forEach((q, qi) => {
      const opt = q.options[answers[qi]];
      if (!opt) return;
      const pts = opt.rules.filter((r) => r.any.some((a) => tags.has(a))).map((r) => r.points);
      const p = opt.pick === "best" ? (pts.length ? Math.max(...pts) : 0) : pts.reduce((a, b) => a + b, 0);
      total += p;
      if (p > 0) reasons.push({ qi, points: p });
    });
    return { horse, total, matched: reasons.length, reasons };
  });
}

/** 最高得点の馬を返す。同点は一致した質問数が多い方、それも同じならランダム */
export function pickHorse(race: Race, answers: number[]): Horse {
  const s = score(race, answers);
  s.sort((a, b) => b.total - a.total || b.matched - a.matched);
  const top = s.filter((x) => x.total === s[0].total && x.matched === s[0].matched);
  return top[Math.floor(Math.random() * top.length)].horse;
}

/** 加点が大きかった質問上位3つの理由文 */
export function reasonsFor(race: Race, horse: Horse, answers: number[]): string[] {
  const s = score(race, answers).find((x) => x.horse.id === horse.id);
  if (!s) return [];
  return [...s.reasons]
    .sort((a, b) => b.points - a.points || a.qi - b.qi)
    .map((r) => race.questions[r.qi].options[answers[r.qi]].reason)
    .filter(Boolean)
    .slice(0, 3);
}
