import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getRace, races } from "@/lib/races";
import Reasons from "@/components/Reasons";

type P = { params: Promise<{ raceId: string; horseId: string }> };

export const dynamicParams = false;
export const generateStaticParams = () =>
  races.flatMap((r) => r.horses.map((h) => ({ raceId: r.id, horseId: h.id })));

export async function generateMetadata({ params }: P): Promise<Metadata> {
  const { raceId, horseId } = await params;
  const race = getRace(raceId);
  const horse = race?.horses.find((h) => h.id === horseId);
  if (!race || !horse) return {};
  const title = `私の${race.name}は「${horse.name}」｜あなたの本命診断`;
  return { title, description: horse.story, openGraph: { title, description: horse.story }, twitter: { title, description: horse.story } };
}

export default async function ResultPage({ params }: P) {
  const { raceId, horseId } = await params;
  const race = getRace(raceId);
  const horse = race?.horses.find((h) => h.id === horseId);
  if (!race || !horse) notFound();

  const base = process.env.NEXT_PUBLIC_SITE_URL ?? (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "");
  const url = `${base}/${race.id}/result/${horse.id}`;
  const text = `私の${race.name}は「${horse.name}」でした！ #あなたの本命診断 #${race.name}`;
  const shareHref = `https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}&url=${encodeURIComponent(url)}`;

  return (
    <div className="space-y-5">
      <div className="rounded-3xl bg-white shadow-xl overflow-hidden border-4" style={{ borderColor: horse.color }}>
        <div className="p-6 text-center text-white" style={{ background: horse.color }}>
          <p className="text-sm font-bold">あなたの{race.name}は…</p>
          <p className="mt-2 text-4xl font-black drop-shadow">{horse.name}</p>
          <p className="mt-2 text-sm">{horse.sex}{horse.age}　父 {horse.sire}</p>
        </div>
        <div className="p-5 space-y-4">
          <Suspense fallback={null}><Reasons race={race} horse={horse} /></Suspense>
          <p className="text-xs text-gray-500">{horse.story}</p>
        </div>
      </div>
      <a href={shareHref} target="_blank" rel="noopener noreferrer"
        className="block rounded-full bg-black py-3 text-center font-black text-white shadow">𝕏 で結果をシェア</a>
      <Link href={`/${race.id}/quiz`} className="block rounded-full bg-[var(--sun)] py-3 text-center font-black shadow">もう一度診断</Link>
      <Link href="/" className="block text-center text-sm text-[var(--turf-dark)] underline">他のレース診断を見る</Link>
    </div>
  );
}
