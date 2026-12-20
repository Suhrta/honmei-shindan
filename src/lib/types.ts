export type Horse = {
  id: string;
  name: string;
  sex: "牡" | "牝" | "せん";
  age: number;
  sire: string;
  record: string; // 主な実績
  story: string; // ストーリー性
  popularity: number; // 予想人気（確定後に更新）
  foreign?: boolean;
  color: string; // カードの色（権利物の写真は使わず色で表現）
  tags: string[]; // 脚質・父系・騎手区分・テーマなど
};

export type Rule = { any: string[]; points: number };

export type Option = {
  label: string;
  rules: Rule[];
  pick?: "sum" | "best"; // best: 一致したルールのうち最大の加点のみ採用
  reason: string; // 結果ページの理由文（この選択肢で加点された場合）
};

export type Question = { id: string; text: string; options: Option[] };

export type Race = {
  id: string;
  name: string; // 例: 有馬記念
  title: string; // 例: あなたの有馬記念は？
  date: string;
  venue: string;
  description: string;
  horses: Horse[];
  questions: Question[];
};
