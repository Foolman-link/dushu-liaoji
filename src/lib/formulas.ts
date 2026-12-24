import formulasData from "../../data/formulas.json";
import formulasEnData from "../../data/formulas_en.json";
import indexData from "../../data/search_index.json";
import { toSimplified } from "@/lib/i18n/s2t";
import { lilifaPreferNames } from "./lilifa";
import type { FormulaHit } from "./types";

type FormulaRecord = {
  id: number;
  formula: string;
  formula_simplified: string;
  chapter: string;
  system: string;
  syndrome_classical: string;
  syndrome_simplified: string;
  composition_simplified?: string[];
  composition?: string[];
  keywords?: string[];
  symptoms?: string[];
  v4_notes?: string[];
};

type FormulaEnRecord = {
  name?: string;
  syndrome?: string;
  composition?: string[];
  system?: string;
  chapter?: string;
};

const formulas = formulasData as FormulaRecord[];
const formulasEn = formulasEnData as Record<string, FormulaEnRecord>;
const aliases = (indexData as { vernacular_aliases?: Record<string, string[]> })
  .vernacular_aliases || {};

function normEn(s: string) {
  return s.toLowerCase().replace(/[^a-z0-9]+/g, "");
}

/** Map normalized English/pinyin formula names -> Chinese simplified names */
const EN_NAME_TO_ZH: Record<string, string[]> = {};
for (const entry of formulas) {
  const en = formulasEn[String(entry.id)];
  if (!en?.name) continue;
  const key = normEn(en.name);
  if (!key) continue;
  if (!EN_NAME_TO_ZH[key]) EN_NAME_TO_ZH[key] = [];
  EN_NAME_TO_ZH[key].push(entry.formula_simplified);
}

function tokenize(q: string): string[] {
  // Always match against simplified fields; accept traditional user input
  const raw = toSimplified(q.trim());
  if (!raw) return [];
  const parts = raw.split(/[\s,，。、；;：:！!？?\+/|]+/).filter(Boolean);
  if (!parts.includes(raw)) parts.unshift(raw);
  const expanded: string[] = [];
  for (const t of parts) {
    expanded.push(t);
    if (aliases[t]) expanded.push(...aliases[t]);
    for (const [k, v] of Object.entries(aliases)) {
      const key = toSimplified(k);
      if (t.includes(key) || key.includes(t)) {
        expanded.push(key, ...v.map(toSimplified));
      }
    }
  }

  // English / pinyin formula names → Chinese names for matching
  const qNorm = normEn(raw);
  if (qNorm) {
    for (const [enKey, zhNames] of Object.entries(EN_NAME_TO_ZH)) {
      if (enKey === qNorm || enKey.includes(qNorm) || qNorm.includes(enKey)) {
        expanded.push(...zhNames);
      }
    }
  }

  return [...new Set(expanded.filter(Boolean))];
}

function scoreEntry(entry: FormulaRecord, tokens: string[]) {
  const fname = toSimplified(entry.formula_simplified || "");
  const classical = toSimplified(entry.syndrome_simplified || "");
  const system = toSimplified(entry.system || "");
  const formulaTrad = toSimplified(entry.formula || "");
  const en = formulasEn[String(entry.id)];
  const enBlob = en
    ? [en.name, en.syndrome, ...(en.composition || [])].filter(Boolean).join(" ")
    : "";
  // 不把 v4 讲义笔记纳入检索，避免课堂口述串入匹配与展示
  const blob = toSimplified(
    [
      formulaTrad,
      fname,
      entry.chapter,
      system,
      enBlob,
      entry.syndrome_classical,
      classical,
      (entry.keywords || []).join(" "),
      (entry.symptoms || []).join(" "),
    ].join(" "),
  );

  let score = 0;
  const hits: string[] = [];
  const enName = en?.name || "";
  for (const rawT of tokens) {
    const t = toSimplified(rawT);
    if (!t) continue;
    if (t === fname || t === formulaTrad) {
      score += 50;
      hits.push(`方名:${t}`);
      continue;
    }
    if (
      enName &&
      (t.toLowerCase() === enName.toLowerCase() ||
        normEn(t) === normEn(enName))
    ) {
      score += 50;
      hits.push(`EN name:${t}`);
      continue;
    }
    if (fname.includes(t) || formulaTrad.includes(t)) {
      score += 30;
      hits.push(`方名含:${t}`);
    }
    if (enName && normEn(enName).includes(normEn(t)) && normEn(t).length >= 4) {
      score += 28;
      hits.push(`EN name~:${t}`);
    }
    if (classical.includes(t)) {
      score += 14;
      hits.push(t);
    } else {
      const cnt = blob.split(t).length - 1;
      if (cnt > 0) {
        score += Math.min(10, 3 + cnt) + (t.length >= 2 ? 4 : 0);
        hits.push(t);
      }
    }
    if ((entry.symptoms || []).some((s) => toSimplified(s) === t || toSimplified(s).includes(t))) {
      score += 8;
    }
    if (system.includes(t)) score += 6;
  }

  const specialty: Record<string, string[]> = {
    甘草泻心: ["嗓子疼", "嗓子痒", "刀片嗓", "咽痛", "狐惑", "病毒性感冒"],
    升麻鳖甲: ["全身痛", "浑身疼", "身痛如被杖", "阴阳毒", "阴毒", "阳毒"],
    小柴胡: [
      "往来寒热",
      "口苦",
      "咽干",
      "胸胁",
      "恶寒",
      "发热",
      "怕冷",
      "发烧",
      "外感",
      "感冒",
      "流鼻涕",
      "鼻塞",
      "头痛",
      "头项强痛",
    ],
    生姜泻心: ["干噫食臭", "心下痞", "雷鸣", "打嗝"],
    理中: ["拉肚子", "拉稀", "腹泻", "下利", "泄泻", "溏稀", "便利", "溏泻"],
    肾气: ["腰痛", "腰疼", "腰酸", "腰膝冷痛", "腰膝", "坐骨"],
    麻黄汤: ["无汗", "身疼痛", "喘"],
    桂枝汤: ["汗出", "恶风", "脉缓"],
  };
  const exteriorQuery = queryHasExterior(tokens);
  const diarrheaQuery = queryHasDiarrhea(tokens);
  const lowBackQuery = queryHasLowBack(tokens);
  const footColdQuery = queryHasFootCold(tokens);
  for (const [fang, keys] of Object.entries(specialty)) {
    if (fname.includes(fang) && anyLoose(keys, tokens)) {
      // 外感白话：小柴胡加减优先；桂枝/麻黄仅作进阶线索，降低专病加权
      let boost = 40;
      if (fang === "小柴胡" && exteriorQuery) boost = 70;
      if (fang === "理中" && diarrheaQuery) boost = 72;
      if (fang === "肾气" && lowBackQuery) boost = 72;
      if (
        exteriorQuery &&
        (fang === "桂枝汤" || fang === "麻黄汤") &&
        !fname.includes("小柴胡")
      ) {
        boost = 12;
      }
      // 单纯拉稀时泻心类让位给理中
      if (
        diarrheaQuery &&
        fang.includes("泻心") &&
        !anyLoose(["心下痞", "雷鸣", "干噫食臭", "嗓子疼", "狐惑"], tokens)
      ) {
        boost = 10;
      }
      score += boost;
      hits.push(
        fang === "小柴胡" && exteriorQuery
          ? "理法:小柴胡加减"
          : fang === "理中" && diarrheaQuery
            ? "理法:理中"
            : fang === "肾气" && lowBackQuery
              ? "理法:肾气丸"
              : `专病加权:${fang}`,
      );
    }
  }

  // 症状 → 理法方向加权（白话头晕等）
  if (queryHasDizziness(tokens)) {
    for (const fang of WATER_DIZZY_FORMULAS) {
      if (fname.includes(fang)) {
        score += 36;
        hits.push("理法:水饮");
        break;
      }
    }
    for (const fang of BLOOD_DIZZY_FORMULAS) {
      if (fname.includes(fang)) {
        score += 28;
        hits.push("理法:血虚");
        break;
      }
    }
    if (
      /水饮|痰饮|头眩|目眩|眩晕|此有水|起则头眩|心下有痰/.test(classical)
    ) {
      score += 12;
      if (!hits.includes("理法:水饮")) hits.push("理法:水饮相关");
    }
    if (/亡血|失精|目眩|血虚|芤/.test(classical)) {
      score += 10;
      if (!hits.some((h) => h.startsWith("理法:血"))) hits.push("理法:血虚相关");
    }
  }

  // 外感症状 → 小柴胡加减优先（再抬一层，压过太阳桂枝/麻黄条文分）
  if (
    exteriorQuery &&
    fname.includes("小柴胡") &&
    !fname.includes("大柴胡")
  ) {
    score += 40;
    if (!hits.includes("理法:小柴胡加减")) hits.push("理法:小柴胡加减");
  }

  // 拉稀／腹泻 → 理中汤优先
  if (diarrheaQuery && fname.includes("理中")) {
    score += 40;
    if (!hits.includes("理法:理中")) hits.push("理法:理中");
  }

  // 腰痛／腰疼 → 肾气丸优先
  if (lowBackQuery && fname.includes("肾气")) {
    score += 40;
    if (!hits.includes("理法:肾气丸")) hits.push("理法:肾气丸");
  }

  // 脚冷／手足厥冷 → 少阴／太阴／水饮／血虚代表方
  if (footColdQuery) {
    let bestFang = "";
    for (const fang of FOOT_COLD_FORMULAS) {
      const n = toSimplified(fang);
      const hit = fname === n || fname.startsWith(n);
      if (hit && n.length > bestFang.length) bestFang = n;
    }
    if (bestFang) {
      const top =
        bestFang === "肾气丸" ||
        bestFang === "理中汤" ||
        bestFang === "真武汤";
      score += top ? 48 : 36;
      hits.push(`理法:脚冷·${bestFang}`);
    }
  }

  return { score, hits: hits.slice(0, 12) };
}

/** 白话头晕／眩晕触发词 */
const DIZZINESS_KEYS = ["头晕", "头眩", "目眩", "眩晕", "头暈"];

/** 外感白话触发词（少阴/厥阴细辨仍走问诊；检索层统一抬小柴胡加减） */
const EXTERIOR_KEYS = [
  "外感",
  "感冒",
  "恶寒",
  "怕冷",
  "发热",
  "发烧",
  "往来寒热",
  "忽冷忽热",
  "流鼻涕",
  "鼻塞",
  "头痛",
  "头晕",
  "头眩",
  "目眩",
  "头项强痛",
  "恶风",
  "身疼痛",
  "无汗",
  "口苦",
  "咽干",
  "胸胁",
];

/** 水饮／水湿方向代表方（方名片段） */
const WATER_DIZZY_FORMULAS = [
  "泽泻汤",
  "茯苓桂枝白术甘草",
  "苓桂术甘",
  "真武汤",
  "五苓散",
  "茯苓甘草",
];

/** 血虚／失精目眩等方向代表方 */
const BLOOD_DIZZY_FORMULAS = [
  "当归芍药",
  "桂枝龙骨牡蛎",
  "天雄散",
  "胶艾",
  "当归生姜羊肉",
];

function queryHasDizziness(tokens: string[]): boolean {
  return anyLoose(DIZZINESS_KEYS, tokens);
}

function queryHasExterior(tokens: string[]): boolean {
  return anyLoose(EXTERIOR_KEYS, tokens);
}

const DIARRHEA_KEYS = [
  "拉肚子",
  "拉稀",
  "腹泻",
  "下利",
  "泄泻",
  "溏稀",
  "便利",
  "溏泻",
];

function queryHasDiarrhea(tokens: string[]): boolean {
  return anyLoose(DIARRHEA_KEYS, tokens);
}

const LOW_BACK_KEYS = ["腰痛", "腰疼", "腰酸", "腰膝冷痛", "腰膝", "坐骨", "腰椎"];

function queryHasLowBack(tokens: string[]): boolean {
  return anyLoose(LOW_BACK_KEYS, tokens);
}

const FOOT_COLD_KEYS = [
  "脚冷",
  "足冷",
  "脚凉",
  "足凉",
  "脚冰凉",
  "手脚冰凉",
  "手足厥冷",
  "四肢厥冷",
  "足寒",
  "下肢冷",
  "cold feet",
  "cold foot",
  "icy feet",
];

const FOOT_COLD_FORMULAS = [
  "肾气丸",
  "四逆汤",
  "附子汤",
  "理中汤",
  "小建中",
  "真武汤",
  "苓桂术甘",
  "炙甘草汤",
  "当归四逆",
  "温经汤",
];

function queryHasFootCold(tokens: string[]): boolean {
  return anyLoose(FOOT_COLD_KEYS, tokens);
}

/** 供查询页展示理法提示 */
export function detectSymptomDirectionHint(
  query: string,
): "dizziness" | "exterior" | "footCold" | null {
  const tokens = tokenize(query);
  if (queryHasFootCold(tokens)) return "footCold";
  // 简单外感（含头晕目眩）先走小柴胡加减「但见一症便是」
  if (queryHasExterior(tokens)) return "exterior";
  // 仅眩晕、无明显外感词时，再参水饮／血虚专辨
  if (queryHasDizziness(tokens)) return "dizziness";
  return null;
}

/** Exact or substring hit between specialty keys and query tokens. */
function anyLoose(keys: string[], tokens: string[]) {
  return keys.some((k) => {
    const key = toSimplified(k);
    return tokens.some((t) => {
      const tok = toSimplified(t);
      return tok === key || tok.includes(key) || key.includes(tok);
    });
  });
}

function toHit(entry: FormulaRecord, score: number, hits: string[]): FormulaHit {
  return {
    id: entry.id,
    score,
    hits,
    formula: entry.formula,
    formulaSimplified: entry.formula_simplified,
    system: entry.system,
    chapter: entry.chapter,
    syndromeClassical: entry.syndrome_classical,
    syndromeSimplified: entry.syndrome_simplified,
    composition: entry.composition_simplified || entry.composition || [],
    v4Notes: entry.v4_notes || [],
  };
}

export function searchFormulas(
  query: string,
  limit = 8,
  preferNames: string[] = [],
): FormulaHit[] {
  const tokens = tokenize(query);
  const results: FormulaHit[] = [];
  for (const e of formulas) {
    const { score, hits } = scoreEntry(e, tokens);
    let finalScore = score;
    // 只取最长优先名加一次；名称统一简体后再比，避免「腎气丸」漏匹配
    const fnameNorm = toSimplified(e.formula_simplified || "");
    const fnameTradNorm = toSimplified(e.formula || "");
    let bestPrefer = "";
    for (const name of preferNames) {
      const n = toSimplified(name);
      const hit =
        fnameNorm === n ||
        fnameNorm.startsWith(n) ||
        fnameTradNorm === n ||
        fnameTradNorm.startsWith(n);
      if (hit && n.length > bestPrefer.length) bestPrefer = name;
    }
    if (bestPrefer) {
      finalScore += 60;
      hits.unshift(`规则优先:${bestPrefer}`);
    }
    if (finalScore > 0) results.push(toHit(e, finalScore, hits));
  }
  results.sort((a, b) => b.score - a.score || a.id - b.id);
  // Deduplicate by simplified formula name, keep best
  const seen = new Set<string>();
  const unique: FormulaHit[] = [];
  for (const r of results) {
    const key = r.formulaSimplified;
    if (seen.has(key)) continue;
    seen.add(key);
    unique.push(r);
    if (unique.length >= limit) break;
  }
  return unique;
}

/** Unify simplified/traditional variants in formula names (龍/龙, 湯/汤…). */
function normalizeFormulaKey(s: string): string {
  return toSimplified(s.trim())
    .replace(/龍/g, "龙")
    .replace(/湯/g, "汤")
    .replace(/無/g, "无")
    .replace(/與/g, "与")
    .replace(/後/g, "后")
    .replace(/發/g, "发")
    .replace(/經/g, "经")
    .replace(/捲/g, "卷")
    .replace(/\s+/g, "");
}

const FORMULA_SUFFIX_ZH = /(汤|丸|散|饮|膏|酒)$/;
const FORMULA_SUFFIX_EN = /(tang|san|wan|yin)$/;

function formulaStemZh(s: string): string {
  return normalizeFormulaKey(s).replace(FORMULA_SUFFIX_ZH, "");
}

function formulaStemEn(s: string): string {
  return normEn(s).replace(FORMULA_SUFFIX_EN, "");
}

/**
 * Resolve a user query to exact Chinese formula name(s).
 * "桂枝汤" / "Guizhi Tang" → 桂枝汤 only (not 柴胡桂枝汤).
 * "小青龙" / "小柴胡" (no 汤) → 小青龙汤 / 小柴胡汤.
 * "小青龙汤" also matches DB rows stored as 小青龍汤.
 */
function resolveExactFormulaNames(raw: string): string[] {
  const q = normalizeFormulaKey(raw);
  if (!q) return [];
  const names = new Set<string>();

  for (const e of formulas) {
    const simp = normalizeFormulaKey(e.formula_simplified || "");
    const trad = normalizeFormulaKey(e.formula || "");
    if (simp === q || trad === q) names.add(e.formula_simplified);
  }

  const qNorm = normEn(raw.trim());
  if (qNorm) {
    for (const e of formulas) {
      const enName = formulasEn[String(e.id)]?.name;
      if (!enName) continue;
      if (normEn(enName) === qNorm) names.add(e.formula_simplified);
    }
  }

  // Stem match when no full-name hit: 小柴胡 → 小柴胡汤 (not 大柴胡汤 / 柴胡桂枝汤)
  if (!names.size && q.length >= 2) {
    const qStem = formulaStemZh(q);
    for (const e of formulas) {
      const simp = normalizeFormulaKey(e.formula_simplified || "");
      if (formulaStemZh(simp) === qStem) names.add(e.formula_simplified);
    }
  }

  if (!names.size && qNorm && qNorm.length >= 4) {
    const qStemEn = formulaStemEn(raw.trim());
    for (const e of formulas) {
      const enName = formulasEn[String(e.id)]?.name;
      if (!enName) continue;
      if (formulaStemEn(enName) === qStemEn) names.add(e.formula_simplified);
    }
  }

  return [...names];
}

/**
 * Drop mis-tagged rows: 傷寒例总论长文、把别方煎煮文放进证候栏等。
 */
function isJunkExactPassage(entry: FormulaRecord): boolean {
  const name = toSimplified(entry.formula_simplified || "");
  const stem = name.replace(FORMULA_SUFFIX_ZH, "");
  const system = toSimplified(entry.system || "");
  const chapter = toSimplified(entry.chapter || "");
  const syn = toSimplified(entry.syndrome_simplified || entry.syndrome_classical || "");
  const meta = `${system} ${chapter}`;

  // 总论 / 伤寒例里贴了方名、证候却是四季伤寒通论
  if (/总论|伤寒例/.test(meta)) {
    const citesFormula =
      syn.includes(name) ||
      (stem.length >= 2 && syn.includes(stem) && /主之|宜/.test(syn));
    if (!citesFormula) return true;
    if (/春伤于风|尺寸俱浮|土地温凉|黄帝兴四方/.test(syn)) return true;
  }

  // 证候栏误塞了煎煮/药味（如麻黄汤条目却写桂枝芍药大枣）
  const synHead = syn.slice(0, 80);
  const doseLike = /([一二三四五六七八九十百]+|\d+)\s*两/.test(synHead);
  const decoctionLike = /(㕮咀|右[一二三四五六七八九十\d]+味|去滓|煮取)/.test(syn);
  if (
    doseLike &&
    decoctionLike &&
    !/(主之|宜[\u4e00-\u9fff]{0,6}汤)/.test(synHead)
  ) {
    if (stem && !synHead.includes(stem) && !synHead.includes(name)) {
      return true;
    }
  }

  return false;
}

function exactPassageRank(entry: FormulaRecord): number {
  const syn = toSimplified(entry.syndrome_simplified || "");
  const name = toSimplified(entry.formula_simplified || "");
  const stem = name.replace(FORMULA_SUFFIX_ZH, "");
  let rank = 0;
  if (syn.includes(`${name}主之`) || syn.includes(`${stem}汤主之`)) rank += 50;
  if (/主之|宜/.test(syn) && (syn.includes(name) || syn.includes(stem))) rank += 20;
  if (/太阳|阳明|少阳|太阴|少阴|厥阴/.test(toSimplified(entry.system || ""))) {
    rank += 10;
  }
  if (/总论|伤寒例/.test(toSimplified(`${entry.system}${entry.chapter}`))) {
    rank -= 40;
  }
  return rank;
}

/**
 * 查方输入可含多方名：空格／或／和／、／／ 等拆开后再精确匹配。
 * 「桔梗汤或甘草汤」「桔梗汤 甘草汤」→ 两方都出。
 */
function splitFormulaQueryParts(raw: string): string[] {
  const t = toSimplified(raw.trim());
  if (!t) return [];
  const parts = t
    .split(
      /(?:或者|或是|以及|[\s,，、；;／/|＋+]|和|与|與|及|或|or|and)+/i,
    )
    .map((p) => p.replace(/加减$/g, "").trim())
    .filter((p) => p.length >= 2);
  const names = new Set<string>(parts);
  for (const m of t.matchAll(/[\u4e00-\u9fff]{2,12}(?:汤|丸|散|饮)/g)) {
    names.add(m[0]);
  }
  return [...names];
}

/**
 * All Guilin-text passages + decoction notes for exact formula name(s).
 * Supports multi-name queries; does not pull similarly named formulas
 * (e.g. 柴胡桂枝汤 when asking 桂枝汤).
 */
export function lookupExactFormulaPassages(query: string): FormulaHit[] {
  const parts = splitFormulaQueryParts(query);
  const targetNames = new Set<string>();
  const candidates = parts.length ? parts : [query];
  for (const part of candidates) {
    for (const n of resolveExactFormulaNames(part)) {
      targetNames.add(normalizeFormulaKey(n));
    }
  }
  // 整句再试一次（单方名、英文名等）
  for (const n of resolveExactFormulaNames(query)) {
    targetNames.add(normalizeFormulaKey(n));
  }
  if (!targetNames.size) return [];

  const matched: FormulaRecord[] = [];
  for (const e of formulas) {
    if (!targetNames.has(normalizeFormulaKey(e.formula_simplified || ""))) {
      continue;
    }
    if (isJunkExactPassage(e)) continue;
    matched.push(e);
  }

  matched.sort(
    (a, b) => exactPassageRank(b) - exactPassageRank(a) || a.id - b.id,
  );

  return matched.map((e) =>
    toHit(e, 100 + exactPassageRank(e), ["exact-name"]),
  );
}

/** Formula-tab search: exact formula passages only (no cross-formula fuzzy). */
export function searchFormulasByMode(
  query: string,
  mode: "quick" | "formula" | "external",
  limit = 8,
): FormulaHit[] {
  if (mode === "external") return [];
  if (mode === "formula") {
    // Never fall back to symptom fuzzy search — that pulls unrelated formulas.
    return lookupExactFormulaPassages(query);
  }
  return searchFormulas(query, limit, lilifaPreferNames(query));
}

export function getFormulaCount() {
  return formulas.length;
}
