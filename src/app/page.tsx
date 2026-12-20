import Link from "next/link";
import { races } from "@/lib/races";

export default function Home() {
  return (
    <div className="space-y-6">
      <section className="rounded-3xl bg-gradient-to-b from-[var(--turf)] to-[var(--turf-dark)] text-white p-6 text-center shadow-lg">
        <p className="text-sm opacity-90">競馬の趣味趣向診断</p>
        <h1 className="mt-2 text-3xl font-black">あなたの本命は<br />どの馬？</h1>
        <p className="mt-3 text-sm opacity-90">質問に答えるだけ。出走馬から「あなたに合った1頭」が見つかる！</p>
      </section>
      <section className="space-y-3">
        <h2 className="font-bold">レース一覧</h2>
        {races.map((r) => (
          <div key={r.id} className="rounded-2xl bg-white p-5 shadow border-2 border-[var(--turf)]">
            <p className="text-xs text-[var(--turf-dark)] font-bold">{r.date}　{r.venue}</p>
            <p className="text-xl font-black mt-1">{r.name}診断</p>
            <p className="text-sm text-gray-600 mt-1">{r.description}</p>
            <Link href={`/${r.id}/quiz`} className="mt-4 block rounded-full bg-[var(--sun)] py-3 text-center font-black text-lg shadow active:translate-y-0.5">
              診断スタート！
            </Link>
          </div>
        ))}
      </section>
    </div>
  );
}
