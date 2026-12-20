"use client";
import { useSearchParams } from "next/navigation";
import type { Horse, Race } from "@/lib/types";
import { reasonsFor } from "@/lib/scoring";

// 回答はクエリ(?a=01201...)で受け取る。ない/不正な場合は馬の紹介文を表示（共有URL経由など）
export default function Reasons({ race, horse }: { race: Race; horse: Horse }) {
  const a = useSearchParams().get("a") ?? "";
  const answers = a.split("").map(Number);
  const valid = answers.length === race.questions.length &&
    answers.every((n, i) => Number.isInteger(n) && n < race.questions[i].options.length);
  const reasons = valid ? reasonsFor(race, horse, answers) : [];
  return (
    <div>
      <h2 className="font-black text-[var(--turf-dark)]">{reasons.length ? "選ばれた理由" : "この馬のみりょく"}</h2>
      <ul className="mt-2 space-y-2 text-sm">
        {(reasons.length ? reasons : [horse.story, `主な実績：${horse.record}`]).map((r) => (
          <li key={r} className="flex gap-2"><span>✅</span><span>{r}</span></li>
        ))}
      </ul>
    </div>
  );
}
