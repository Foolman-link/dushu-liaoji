import { toSimplified } from "./i18n/s2t";
import type { Locale } from "./i18n/messages";
import type { ConsultAnswers } from "./types";
import {
  buildFallbackBrief,
  LILIFA_FRAMES,
  type FrameDef,
} from "./lilifa-frames";

export type LilifaDirection = {
  title: string;
  mechanism: string;
  signs: string;
  formula: string;
  alts?: string;
};

export type LilifaTriage = {
  when: string;
  then: string;
};

export type LilifaBrief = {
  id: string;
  topic: string;
  overview: string;
  core: string;
  directions: LilifaDirection[];
  triage: LilifaTriage[];
  formulas: { when: string; formula: string; note?: string }[];
  remind: string;
  preferNames: string[];
};

function pickFrame(query: string): FrameDef | null {
  const q = toSimplified(query).toLowerCase();
  if (!q) return null;
  let best: { frame: FrameDef; len: number } | null = null;
  for (const frame of LILIFA_FRAMES) {
    for (const k of frame.keys) {
      const key = toSimplified(k).toLowerCase();
      if (!key || !q.includes(key)) continue;
      if (!best || key.length > best.len) best = { frame, len: key.length };
    }
  }
  return best?.frame ?? null;
}

function localizeFrame(frame: FrameDef, locale: Locale): LilifaBrief {
  return locale === "en" ? frame.en : frame.zh;
}

function formulaMatchesPrefer(formulaName: string, prefer: string): boolean {
  const fname = toSimplified(formulaName || "").replace(/龍/g, "龙");
  const p = toSimplified(prefer || "").replace(/龍/g, "龙");
  if (!fname || !p) return false;
  if (fname === p) return true;
  // 小青龙 → 小青龙汤；不要用「甘草汤」去套「芍药甘草汤」
  if (fname.startsWith(p) && fname.length - p.length <= 2) return true;
  if (p.startsWith(fname) && p.length - fname.length <= 2) return true;
  return false;
}

/** 按框架 id 取理法（无则 null） */
export function getLilifaByFrameId(
  frameId: string,
  locale: Locale,
): LilifaBrief | null {
  const frame = LILIFA_FRAMES.find((f) => f.id === frameId);
  if (!frame) return null;
  return localizeFrame(frame, locale);
}

/**
 * 方名 → 相关理法框架 id
 * 优先：该方出现在「对应主方」靠前位置；其次 preferNames 靠前且更长。
 * 问诊／快速问诊应传入 lilifaFrameId 覆盖，避免跨框架串味。
 */
export function findLilifaFrameIdForFormula(formulaName: string): string | null {
  const fname = toSimplified(formulaName || "");
  if (!fname) return null;
  let best: { id: string; score: number } | null = null;
  for (const frame of LILIFA_FRAMES) {
    let score = 0;
    frame.zh.formulas.forEach((row, i) => {
      const text = toSimplified(row.formula).replace(/龍/g, "龙");
      const tokens = text.match(/[\u4e00-\u9fff]{2,22}(?:汤|丸|散|饮|煎|丹|酒)/g) || [];
      if (tokens.some((token) => token === fname || token.replace(/加减$/, "") === fname)) {
        score = Math.max(score, 100 - i * 12);
      }
    });
    frame.zh.preferNames.forEach((prefer, i) => {
      if (!formulaMatchesPrefer(fname, prefer)) return;
      score = Math.max(score, 55 - i * 4 + Math.min(12, toSimplified(prefer).length));
    });
    if (score > 0 && (!best || score > best.score)) {
      best = { id: frame.id, score };
    }
  }
  return best?.id ?? null;
}

/** 查方结果旁：取该方对应的理法简析 */
export function getLilifaBriefForFormula(
  formulaName: string,
  locale: Locale,
): LilifaBrief | null {
  const id = findLilifaFrameIdForFormula(formulaName);
  if (!id) return null;
  return getLilifaByFrameId(id, locale);
}

export function lilifaPageHref(frameId: string, formulaName?: string): string {
  const params = new URLSearchParams();
  params.set("frame", frameId);
  if (formulaName?.trim()) params.set("fang", formulaName.trim());
  return `/lilifa?${params.toString()}`;
}

/** 从「小柴胡汤加减」「真武汤或苓桂」等文案里抽出可查的方名 */
export function extractFormulaQueryName(text: string): string | null {
  const t = toSimplified(text || "");
  if (!t) return null;
  const m = t.match(/[\u4e00-\u9fffA-Za-z]{2,16}(?:汤|丸|散|饮)/);
  return m ? m[0] : null;
}

/** 跳到查方模式的方剂介绍（古本条文） */
export function formulaIntroHref(formulaText: string): string | null {
  const name = extractFormulaQueryName(formulaText);
  if (!name) return null;
  return `/query?mode=formula&q=${encodeURIComponent(name)}`;
}

/** 方名在理法文本里是否被点到（用于高亮对应方向） */
export function textMentionsFormula(text: string, formulaName: string): boolean {
  const t = toSimplified(text || "");
  const f = toSimplified(formulaName || "");
  if (!t || !f) return false;
  if (t.includes(f) || f.includes(t)) return true;
  // 去掉汤/丸/散后再比核心名
  const core = f.replace(/(汤|丸|散|饮)$/, "");
  return core.length >= 2 && t.includes(core);
}

/**
 * 在某框架内，找出与该方对应的方向／主方条目下标。
 * 用于理法页「本方对应」与「同症其他」分区。
 */
export function matchLilifaFocus(
  brief: LilifaBrief,
  formulaName: string,
): { directionIdx: number[]; formulaIdx: number[] } {
  const directionIdx: number[] = [];
  const formulaIdx: number[] = [];
  brief.directions.forEach((d, i) => {
    if (
      textMentionsFormula(d.formula, formulaName) ||
      textMentionsFormula(d.title, formulaName)
    ) {
      directionIdx.push(i);
    }
  });
  brief.formulas.forEach((row, i) => {
    if (textMentionsFormula(row.formula, formulaName)) formulaIdx.push(i);
  });
  // 若方向未点到但主方条目有，用主方 when 再扫一遍方向 title/signs
  if (!directionIdx.length && formulaIdx.length) {
    for (const i of formulaIdx) {
      const when = brief.formulas[i]?.when || "";
      brief.directions.forEach((d, di) => {
        if (
          textMentionsFormula(d.title, when) ||
          textMentionsFormula(d.mechanism, when) ||
          (when && toSimplified(d.title).includes(toSimplified(when).slice(0, 2)))
        ) {
          if (!directionIdx.includes(di)) directionIdx.push(di);
        }
      });
    }
  }
  return { directionIdx, formulaIdx };
}

/**
 * 快速问诊／查症状：一律先跑理法。
 * 命中专病框架用专病；否则给通用六经出口简析。
 */
export function resolveLilifaBrief(query: string, locale: Locale): LilifaBrief {
  const q = (query || "").trim() || (locale === "en" ? "Symptom" : "当前不适");
  const frame = pickFrame(q);
  if (frame) return localizeFrame(frame, locale);
  const topic =
    locale === "en"
      ? q.slice(0, 40)
      : toSimplified(q).slice(0, 24) || "当前不适";
  return buildFallbackBrief(topic, locale === "en" ? "en" : "zh");
}

/** @deprecated 使用 resolveLilifaBrief；保留兼容 */
export function matchLilifaBrief(
  query: string,
  locale: Locale,
): LilifaBrief | null {
  if (!(query || "").trim()) return null;
  return resolveLilifaBrief(query, locale);
}

export function lilifaPreferNames(query: string): string[] {
  return resolveLilifaBrief(query || "症", "zh").preferNames;
}

/** 从十问答案拼检索语，再解析理法 */
export function answersToLilifaQuery(answers: ConsultAnswers): string {
  const parts: string[] = [];
  if (answers.headBody === "脚冷肢凉") parts.push("脚冷");
  if (answers.headBody === "腰膝冷痛") parts.push("腰痛", "腰膝冷痛");
  if (answers.headBody === "一身尽痛" || answers.bodyPainSevere)
    parts.push("全身痛", "身痛如被杖");
  if (answers.headBody === "头项强痛") parts.push("头项强痛", "恶寒");
  if (answers.virusThroat) parts.push("嗓子疼痒", "咽痛");
  if (answers.stoolUrine === "溏稀下利") parts.push("拉肚子", "便溏");
  if (answers.stoolUrine === "夜尿多") parts.push("夜尿多", "腰冷");
  if (answers.chestAbdomen === "心下痞") parts.push("心下痞", "胃胀");
  if (answers.diet === "嗳腐吞酸") parts.push("嗳腐", "心下痞");
  if (answers.menses || answers.oldDisease.includes("妇科乳疾"))
    parts.push("妇人", "月经");
  if (answers.externalNeeds.includes("乳腺")) parts.push("乳腺");
  if (answers.externalNeeds.includes("腰痛坐骨")) parts.push("腰痛");
  if (answers.system === "shaoyin") parts.push("手足厥冷", "少阴");
  if (answers.system === "taiyin") parts.push("便溏", "太阴");
  if (answers.system === "jueyin") parts.push("厥阴", "上热下寒");
  if (
    answers.coldHeat === "恶寒发热同见" ||
    answers.coldHeat === "往来寒热" ||
    answers.cause === "受凉吹风"
  ) {
    parts.push("感冒", "恶寒", "发热");
  }
  if (answers.system === "taiyang" || answers.system === "shaoyang") {
    parts.push("外感", "感冒");
  }
  // 头晕等写在 medicine 自由文本里时也能带上
  if (answers.medicine?.trim()) parts.push(answers.medicine.trim());
  return parts.filter(Boolean).join(" ") || "外感不适";
}

/** 问诊答案 → 理法简析（始终有结果） */
export function matchLilifaFromAnswers(
  answers: ConsultAnswers,
  locale: Locale,
): LilifaBrief {
  return resolveLilifaBrief(answersToLilifaQuery(answers), locale);
}

export function answersSuggestFootCold(answers: ConsultAnswers): boolean {
  return (
    answers.headBody === "脚冷肢凉" ||
    answers.headBody === "腰膝冷痛" ||
    answers.system === "shaoyin"
  );
}

/**
 * 脚冷伴随症 → 主方名（一次一个方向）
 */
export function resolveFootColdFormula(answers: ConsultAnswers): {
  directionName: string;
  formulaName: string;
  rule: string;
} {
  if (answers.system === "shaoyin") {
    return {
      directionName: "四逆汤方向（少阴）",
      formulaName: "四逆汤",
      rule: "脚冷理法 · 少阴重 → 四逆汤",
    };
  }
  if (
    answers.stoolUrine === "溏稀下利" ||
    answers.system === "taiyin" ||
    answers.diet === "口淡纳差" ||
    answers.diet === "吃凉不适"
  ) {
    return {
      directionName: "理中汤方向",
      formulaName: "理中汤",
      rule: "脚冷理法 · 太阴脾阳虚 → 理中汤",
    };
  }
  if (
    answers.system === "jueyin" ||
    answers.menses ||
    answers.oldDisease.includes("妇科乳疾")
  ) {
    return {
      directionName: "温经汤方向",
      formulaName: "温经汤",
      rule: "脚冷理法 · 厥阴／妇人寒 → 温经汤",
    };
  }
  if (
    answers.stoolUrine === "夜尿多" ||
    answers.headBody === "腰膝冷痛" ||
    answers.coldHeat === "但寒不热"
  ) {
    return {
      directionName: "肾气丸方向",
      formulaName: "肾气丸",
      rule: "脚冷理法 · 少阴肾阳虚 → 肾气丸",
    };
  }
  return {
    directionName: "肾气丸方向",
    formulaName: "肾气丸",
    rule: "脚冷理法 · 默认少阴肾阳方向 → 肾气丸",
  };
}
