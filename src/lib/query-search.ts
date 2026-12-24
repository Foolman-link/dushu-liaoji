import { EN_SEARCH_ALIASES } from "@/lib/i18n/labels";
import { toSimplified } from "@/lib/i18n/s2t";

/** quick 已下线，仅保留类型兼容旧链接，解析时归入 formula */
export type PromptMode = "quick" | "formula" | "external";

export function buildSearchQuery(raw: string, locale: string): string {
  let query = locale === "zh-Hant" ? toSimplified(raw) : raw;
  if (locale === "en") {
    const lower = raw.toLowerCase();
    const extras: string[] = [];
    for (const [phrase, tokens] of Object.entries(EN_SEARCH_ALIASES)) {
      if (lower.includes(phrase)) extras.push(...tokens);
    }
    const map: Record<string, string[]> = {
      dizziness: ["头晕", "目眩", "头眩"],
      vertigo: ["目眩", "眩晕"],
      fever: ["发热"],
      chills: ["恶寒"],
      "runny nose": ["流鼻涕", "鼻鸣", "鼻炎"],
      headache: ["头痛"],
      neck: ["颈椎", "落枕", "脖子"],
      shoulder: ["肩周", "肩痛"],
      "low back": ["腰痛", "腰酸"],
      elbow: ["网球肘", "肘痛"],
      breast: ["乳腺", "乳胀"],
      cough: ["咳嗽", "气喘"],
    };
    for (const [k, v] of Object.entries(map)) {
      if (lower.includes(k)) extras.push(...v);
    }
    if (extras.length) query = `${raw} ${extras.join(" ")}`;
  }
  return query;
}

export function parsePromptMode(value: string | null | undefined): PromptMode {
  if (value === "external") return "external";
  // 旧版 mode=quick 一并归入查方，不再提供症状「快速问诊」
  return "formula";
}
