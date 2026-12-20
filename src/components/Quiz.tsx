"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import type { Race } from "@/lib/types";
import { pickHorse } from "@/lib/scoring";

export default function Quiz({ race }: { race: Race }) {
  const router = useRouter();
  const [answers, setAnswers] = useState<number[]>([]);
  const step = answers.length;
  const total = race.questions.length;
  const q = race.questions[Math.min(step, total - 1)];

  function choose(i: number) {
    if (step >= total) return;
    const next = [...answers, i];
    setAnswers(next);
    if (next.length === total) {
      const horse = pickHorse(race, next);
      router.push(`/${race.id}/result/${horse.id}?a=${next.join("")}`);
    }
  }

  return (
    <div className="space-y-5">
      <div>
        <div className="flex justify-between text-sm font-bold text-[var(--turf-dark)]">
          <span>{race.name}診断</span>
          <span>{Math.min(step + 1, total)} / {total}</span>
        </div>
        <div className="mt-2 h-3 rounded-full bg-white overflow-hidden">
          <div className="h-full bg-[var(--turf)] transition-all" style={{ width: `${(step / total) * 100}%` }} />
        </div>
      </div>
      <h1 className="text-2xl font-black">Q{Math.min(step + 1, total)}. {q.text}</h1>
      <div className="space-y-3">
        {q.options.map((o, i) => (
          <button key={o.label} onClick={() => choose(i)}
            className="w-full rounded-2xl bg-white border-2 border-[var(--turf)] px-4 py-4 text-left font-bold text-lg shadow active:bg-[var(--turf-light)]">
            {o.label}
          </button>
        ))}
      </div>
      {step > 0 && step < total && (
        <button onClick={() => setAnswers(answers.slice(0, -1))} className="text-sm text-gray-500 underline">
          ← 前の質問にもどる
        </button>
      )}
    </div>
  );
}
