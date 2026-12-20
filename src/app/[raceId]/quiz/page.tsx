import { notFound } from "next/navigation";
import { getRace, races } from "@/lib/races";
import Quiz from "@/components/Quiz";

export const dynamicParams = false;
export const generateStaticParams = () => races.map((r) => ({ raceId: r.id }));

export default async function QuizPage({ params }: { params: Promise<{ raceId: string }> }) {
  const race = getRace((await params).raceId);
  if (!race) notFound();
  return <Quiz race={race} />;
}
