import type { FormulaHit } from "@/lib/types";
import type { Locale } from "./messages";
import { toTraditional } from "./s2t";

export type FormulaEnEntry = {
  name: string;
  syndrome: string;
  composition: string[];
  system?: string;
  chapter?: string;
};

/** id -> English display fields (loaded from data/formulas_en.json) */
import formulasEnData from "../../../data/formulas_en.json";

const FORMULAS_EN = formulasEnData as Record<string, FormulaEnEntry>;

const SYSTEM_EN: Record<string, string> = {
  "其他/总论": "General / other",
  温热病体系: "Warm-heat disease system",
  太阳病系统: "Taiyang system",
  阳明病系统: "Yangming system",
  少阳病系统: "Shaoyang system",
  太阴病系统: "Taiyin system",
  少阴病系统: "Shaoyin system",
  厥阴病系统: "Jueyin system",
  霍乱病体系: "Huo-luan (cholera-like) system",
  百合狐惑阴阳毒体系: "Baihe / Hu-huo / Yin-yang toxin system",
  疟病: "Malaria-like disease",
  虚劳病: "Deficiency taxation",
  咳嗽水饮病体系: "Cough and water-rheum system",
  瘀血病: "Blood stasis disease",
  "脏结/胸痹": "Zang-jie / chest bi",
  妇人病体系: "Women’s disease system",
};

const CHAPTER_EN: Record<string, string> = {
  傷寒例: "Shanghan examples",
  "卷四 溫病脈證並治": "Vol. 4 Warm disease pulse & treatment",
  "卷五 傷暑脈證並治": "Vol. 5 Summerheat pulse & treatment",
  "卷六 辨太陽病脈證並治上": "Vol. 6 Taiyang pulse & treatment I",
  "卷七 辨太陽病脈證並治中": "Vol. 7 Taiyang pulse & treatment II",
  "卷八 辨太陽病脈證並治下": "Vol. 8 Taiyang pulse & treatment III",
  "卷九 辨陽明病脈證並治": "Vol. 9 Yangming pulse & treatment",
  "卷十 辨少陽病脈證並治": "Vol. 10 Shaoyang pulse & treatment",
  辨太陰病脈證並治: "Taiyin pulse & treatment",
  "卷十一 辨少陰病脈證並治": "Vol. 11 Shaoyin pulse & treatment",
  辨厥陰病脈證並治: "Jueyin pulse & treatment",
  "卷十二 辨霍亂吐利病脈證並治": "Vol. 12 Huo-luan vomiting & diarrhea",
  辨痙陰陽易差後病脈證並治: "Spasm / yin-yang exchange / after recovery",
  "卷十三 辨百合狐惑陰陽毒病脈證並治":
    "Vol. 13 Baihe, Hu-huo, Yin-yang toxin",
  辨瘧病脈證並治: "Malaria-like disease pulse & treatment",
  辨血痹虚劳病脉证并治: "Blood bi & deficiency taxation",
  "卷十四 辨咳嗽水飲黃汗歷節病脈證並治":
    "Vol. 14 Cough, water-rheum, yellow sweat, joint disease",
  "卷十五 辨瘀血吐衄下血瘡癰病脈證並治":
    "Vol. 15 Blood stasis, bleeding, sores & abscess",
  辨胸痹病脉证并治: "Chest bi pulse & treatment",
  "卷十六 辨婦人各病脈證並治": "Vol. 16 Women’s diseases",
};

export function getFormulaEn(id: number): FormulaEnEntry | undefined {
  return FORMULAS_EN[String(id)] || FORMULAS_EN[id as unknown as string];
}

export function formulaName(hit: FormulaHit, locale: Locale): string {
  if (locale === "en") {
    return getFormulaEn(hit.id)?.name || hit.formulaSimplified;
  }
  if (locale === "zh-Hant") return toTraditional(hit.formulaSimplified);
  return hit.formulaSimplified;
}

export function formulaSyndrome(hit: FormulaHit, locale: Locale): string {
  if (locale === "en") {
    return getFormulaEn(hit.id)?.syndrome || hit.syndromeSimplified;
  }
  if (locale === "zh-Hant") return toTraditional(hit.syndromeSimplified);
  return hit.syndromeSimplified;
}

export function formulaComposition(hit: FormulaHit, locale: Locale): string[] {
  if (locale === "en") {
    const en = getFormulaEn(hit.id)?.composition;
    if (en?.length) return en;
  }
  if (locale === "zh-Hant") return hit.composition.map(toTraditional);
  return hit.composition;
}

/** Dose / sentence breaks that usually end the base decoction before 加减. */
const DOSE_BREAK_CHARS = "两兩半升降枚匕服差愈莖茎合余剂劑分寸升斗";

/**
 * Locate starts of “…者加 / …者去” modification clauses.
 * Anchors each clause after the nearest prior dose unit when possible.
 */
function findZheJiaStarts(text: string): number[] {
  const starts: number[] = [];
  const re = /者(?:加|去)/g;
  let m: RegExpExecArray | null;
  while ((m = re.exec(text)) !== null) {
    const zhePos = m.index;
    const min = Math.max(0, zhePos - 12);
    const window = text.slice(min, zhePos);
    let start = min;
    let lastBreak = -1;
    for (let i = 0; i < window.length; i++) {
      if (DOSE_BREAK_CHARS.includes(window[i]!)) lastBreak = i;
    }
    if (lastBreak >= 0) start = min + lastBreak + 1;
    const symptom = text.slice(start, zhePos);
    const innerZhe = symptom.lastIndexOf("者");
    if (innerZhe >= 0) start = start + innerZhe + 1;
    if (start < zhePos) starts.push(start);
  }
  return [...new Set(starts)].sort((a, b) => a - b);
}

function splitByZheJiaQu(text: string): string[] {
  const starts = findZheJiaStarts(text);
  if (!starts.length) return [text];

  // 若… lines are already one branch; only split further 者加/去 after the head
  const usable =
    text.startsWith("若") && starts[0] === 0 ? starts.slice(1) : starts;

  if (!usable.length) return [text];

  const first = usable[0]!;
  const parts: string[] = [];
  if (first > 0) {
    const base = text.slice(0, first).trim();
    if (base) parts.push(base);
  }
  for (let i = 0; i < usable.length; i++) {
    const a = usable[i]!;
    const b = usable[i + 1] ?? text.length;
    const clause = text.slice(a, b).trim();
    if (clause) parts.push(clause);
  }
  return parts.length ? parts : [text];
}

/**
 * Split multi-branch 加减 onto their own lines for readability, e.g.
 * 若咳者加… / 若小便不利者加… / 气短胸满者加…
 */
export function formatJiajianLines(text: string): string {
  let t = text.replace(/\r\n/g, "\n").trim();
  if (!t) return t;

  // English: keep "If …" clauses on separate lines when packed
  if (/\bIf\b/.test(t) && !t.includes("\n")) {
    t = t.replace(/(?!^)(?=\bIf\b)/g, "\n");
    return t.replace(/\n{2,}/g, "\n").trim();
  }

  // 1) Newline before each 若… branch (真武、小青龙、小柴胡方后等)
  const byRuo = t
    .replace(/(?!^)(?=若)/g, "\n")
    .split("\n")
    .map((l) => l.trim())
    .filter(Boolean);

  // 2) Within non-若 chunks, also split “…者加 / …者去”（黄芪建中等）
  const lines = byRuo.flatMap((chunk) =>
    chunk.startsWith("若") ? [chunk] : splitByZheJiaQu(chunk),
  );

  // 3) Merge orphan short lead-ins: 「若微利」+「若噎者去…」→ one line
  const merged: string[] = [];
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i]!;
    const next = lines[i + 1];
    if (
      next &&
      /^若[^加去\n]{1,6}$/.test(line) &&
      next.startsWith("若")
    ) {
      merged.push(`${line}${next}`);
      i += 1;
      continue;
    }
    merged.push(line);
  }

  return merged.join("\n");
}

/** Composition as separate lines (herb rows + decoction + 加减), for columnar layout. */
export function formulaCompositionLines(
  hit: FormulaHit,
  locale: Locale,
  maxLen?: number,
): string[] {
  const lines = formulaComposition(hit, locale)
    .flatMap((part) => formatJiajianLines(part).split("\n"))
    .map((l) => l.trim())
    .filter(Boolean);

  if (!maxLen) return lines;

  const kept: string[] = [];
  let used = 0;
  for (const line of lines) {
    const add = (kept.length ? 1 : 0) + line.length;
    if (used + add > maxLen) {
      if (kept.length) kept.push("…");
      else kept.push(`${line.slice(0, Math.max(1, maxLen - 1))}…`);
      break;
    }
    kept.push(line);
    used += add;
  }
  return kept;
}

export function formulaCompositionText(
  hit: FormulaHit,
  locale: Locale,
  maxLen?: number,
): string {
  return formulaCompositionLines(hit, locale, maxLen).join("\n");
}

export function formulaSystem(hit: FormulaHit, locale: Locale): string {
  if (locale === "en") {
    return (
      getFormulaEn(hit.id)?.system ||
      SYSTEM_EN[hit.system] ||
      hit.system
    );
  }
  if (locale === "zh-Hant") return toTraditional(hit.system);
  return hit.system;
}

export function formulaChapter(hit: FormulaHit, locale: Locale): string {
  if (locale === "en") {
    return (
      getFormulaEn(hit.id)?.chapter ||
      CHAPTER_EN[hit.chapter] ||
      hit.chapter
    );
  }
  if (locale === "zh-Hant") return toTraditional(hit.chapter);
  return hit.chapter;
}
