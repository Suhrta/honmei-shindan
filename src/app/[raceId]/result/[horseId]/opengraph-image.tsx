import { ImageResponse } from "next/og";
import { getRace, races } from "@/lib/races";

export const alt = "あなたの本命診断";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const dynamicParams = false;
export const generateStaticParams = () =>
  races.flatMap((r) => r.horses.map((h) => ({ raceId: r.id, horseId: h.id })));

// 日本語フォントはビルド時にGoogle Fontsから必要文字だけ取得（失敗時はフォント指定なしで描画）
async function loadFont(text: string) {
  try {
    const css = await (await fetch(`https://fonts.googleapis.com/css2?family=Noto+Sans+JP:wght@900&text=${encodeURIComponent(text)}`)).text();
    const m = css.match(/src: url\((.+?)\) format\('(?:opentype|truetype)'\)/);
    if (!m) return undefined;
    return await (await fetch(m[1])).arrayBuffer();
  } catch {
    return undefined;
  }
}

export default async function Image({ params }: { params: Promise<{ raceId: string; horseId: string }> }) {
  const { raceId, horseId } = await params;
  const race = getRace(raceId)!;
  const horse = race.horses.find((h) => h.id === horseId)!;
  const line1 = `あなたの${race.name}は…`;
  const line2 = `${horse.sex}${horse.age}　父 ${horse.sire}`;
  const foot = "あなたの本命診断";
  const data = await loadFont(line1 + horse.name + line2 + foot);
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center",
        background: `linear-gradient(135deg, ${horse.color}, #0f6b3a)`, color: "white", fontFamily: "NotoSansJP" }}>
        <div style={{ fontSize: 48, display: "flex" }}>{line1}</div>
        <div style={{ fontSize: 120, display: "flex", marginTop: 20 }}>{horse.name}</div>
        <div style={{ fontSize: 40, display: "flex", marginTop: 20 }}>{line2}</div>
        <div style={{ fontSize: 32, display: "flex", marginTop: 60, background: "#ffd23f", color: "#17331f", padding: "8px 32px", borderRadius: 999 }}>{foot}</div>
      </div>
    ),
    { ...size, fonts: data ? [{ name: "NotoSansJP", data, weight: 900, style: "normal" }] : undefined },
  );
}
