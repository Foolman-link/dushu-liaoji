export type SystemId =
  | "taiyang"
  | "yangming"
  | "shaoyang"
  | "taiyin"
  | "shaoyin"
  | "jueyin"
  | "other_wenre"
  | "other_special";

export type Currency = "CNY" | "USD";

export interface ConsultAnswers {
  system: SystemId | null;
  coldHeat: string | null;
  sweat: string | null;
  headBody: string | null;
  stoolUrine: string | null;
  diet: string | null;
  chestAbdomen: string | null;
  ear: string | null;
  thirst: string | null;
  oldDisease: string[];
  cause: string | null;
  medicine: string;
  menses: string | null;
  virusThroat: boolean;
  bodyPainSevere: boolean;
  externalNeeds: string[];
  breastSide: "left" | "right" | "both" | null;
}

export interface FormulaHit {
  id: number;
  score: number;
  hits: string[];
  formula: string;
  formulaSimplified: string;
  system: string;
  chapter: string;
  syndromeClassical: string;
  syndromeSimplified: string;
  composition: string[];
  v4Notes: string[];
}

export interface ExternalProtocol {
  id: string;
  title: string;
  category: string;
  indications: string[];
  points: { name: string; locate: string }[];
  meridians?: string[];
  method: string;
  illustrationNote: string;
  relatedSystems: string[];
  auxFormulas: string[];
}

export interface FeedbackItem {
  id: string;
  name: string;
  contact: string;
  message: string;
  createdAt: string;
}

export type BookOrderPayMethod = "wechat" | "alipay" | "paypal";

export type BookShipScope = "domestic" | "international";

export type BookOrderStatus = "pending" | "awaiting_ship";

export interface BookOrder {
  id: string;
  /** 展示给买家：YYYYMMDD-HHmmss-XXXX */
  orderNo: string;
  status: BookOrderStatus;
  name: string;
  phone: string;
  address: string;
  note: string;
  payMethod: BookOrderPayMethod;
  currency: "CNY" | "USD";
  amount: number;
  shipScope?: BookShipScope;
  courier?: string;
  destRegion?: string;
  freightEstimate?: string;
  createdAt: string;
  completedAt?: string;
}

export interface ConsultLilifaBrief {
  id: string;
  topic: string;
  overview: string;
  core: string;
  directions: {
    title: string;
    mechanism: string;
    signs: string;
    formula: string;
    alts?: string;
  }[];
  triage: { when: string; then: string }[];
  formulas: { when: string; formula: string; note?: string }[];
  remind: string;
}

export interface ConsultResult {
  systemLabel: string;
  pathSummary: string;
  xuShi: "不通则痛（偏实）" | "不荣则痛（偏虚）" | "虚实夹杂" | "待进一步辨";
  /** Single classical-formula direction (not a ranked list of many formulas). */
  directionName: string;
  /** How to handle: order of external care → one formula direction → when to switch. */
  handlingSteps: string[];
  /** Optional refinement clues as text only—not extra formula cards. */
  relatedClues: string[];
  /** 理法简析：整体思路 → 若干方向 → 主方（问诊／快速问诊一律先出） */
  lilifa: ConsultLilifaBrief;
  primaryFormulas: FormulaHit[];
  external: ExternalProtocol[];
  rulesApplied: string[];
  queryUsed: string;
}
