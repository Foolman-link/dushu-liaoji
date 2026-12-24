import { pickExternal } from "./external";
import { lookupExactFormulaPassages, searchFormulas } from "./formulas";
import { matchLilifaFromAnswers, resolveFootColdFormula } from "./lilifa";
import { SYSTEM_LABEL } from "./questionnaire";
import type { ConsultAnswers, ConsultResult, FormulaHit, SystemId } from "./types";

function isShaoyinOrJueyin(system: SystemId | null) {
  return system === "shaoyin" || system === "jueyin";
}

function needsOpenMiddle(answers: ConsultAnswers): boolean {
  return (
    answers.system === "taiyin" ||
    answers.chestAbdomen === "心下痞" ||
    answers.diet === "嗳腐吞酸"
  );
}

/** 拉稀／溏泻为主、无心下痞时 → 理中汤方向 */
function diarrheaLean(answers: ConsultAnswers): boolean {
  return (
    answers.stoolUrine === "溏稀下利" &&
    answers.chestAbdomen !== "心下痞" &&
    answers.diet !== "嗳腐吞酸"
  );
}

function exteriorLike(answers: ConsultAnswers): boolean {
  return (
    answers.system === "taiyang" ||
    answers.system === "shaoyang" ||
    answers.coldHeat === "恶寒发热同见" ||
    answers.coldHeat === "往来寒热" ||
    answers.coldHeat === "但热不寒" ||
    answers.coldHeat === "但寒不热" ||
    answers.cause === "受凉吹风" ||
    answers.headBody === "头项强痛"
  );
}

type DirectionPlan = {
  directionName: string;
  formulaName: string;
  handling: string[];
  rules: string[];
  relatedClues: string[];
  queryParts: string[];
  pathSummary: string;
};

/**
 * Product rule: one classical-formula *direction* + how to handle—
 * not a dump of many ranked formulas.
 */
function resolveDirection(answers: ConsultAnswers): DirectionPlan {
  const rules: string[] = [];
  const queryParts: string[] = [];

  if (answers.coldHeat) queryParts.push(answers.coldHeat);
  if (answers.sweat) queryParts.push(answers.sweat);
  if (answers.headBody) queryParts.push(answers.headBody);
  if (answers.stoolUrine) queryParts.push(answers.stoolUrine);
  if (answers.diet) queryParts.push(answers.diet);
  if (answers.chestAbdomen) queryParts.push(answers.chestAbdomen);
  if (answers.ear && answers.ear !== "正常") queryParts.push(answers.ear);
  if (answers.thirst) queryParts.push(answers.thirst);
  if (answers.cause) queryParts.push(answers.cause);
  queryParts.push(...answers.oldDisease.filter((x) => x !== "无明显"));

  const systemLabel = answers.system
    ? SYSTEM_LABEL[answers.system]
    : "未选定";
  const pathBits = [
    `入口：${systemLabel}`,
    answers.virusThroat ? "咽痛痒分支" : null,
    answers.bodyPainSevere ? "全身痛分支" : null,
  ];

  // —— Priority branches (one winner) ——
  if (answers.virusThroat) {
    rules.push("病毒性感冒咽痛痒 → 甘草泻心汤");
    pathBits.push("外感→狐惑·甘草泻心");
    return {
      directionName: "甘草泻心汤方向",
      formulaName: "甘草泻心汤",
      handling: ["当前主方向：甘草泻心汤。"],
      rules,
      relatedClues: [],
      queryParts: [...queryParts, "嗓子疼痒", "狐惑", "病毒性感冒"],
      pathSummary: pathBits.filter(Boolean).join(" · "),
    };
  }

  if (answers.bodyPainSevere) {
    rules.push("全身痛明显 → 升麻鳖甲汤方向");
    pathBits.push("全身痛→升麻鳖甲");
    return {
      directionName: "升麻鳖甲汤方向",
      formulaName: "升麻鳖甲汤",
      handling: ["当前主方向：升麻鳖甲汤。"],
      rules,
      relatedClues: [],
      queryParts: [...queryParts, "全身痛", "阴毒", "身痛如被杖"],
      pathSummary: pathBits.filter(Boolean).join(" · "),
    };
  }

  // 脚冷／手足不温：先出理法若干方向，再按伴随症收一个主方
  if (answers.headBody === "脚冷肢凉" || answers.headBody === "腰膝冷痛") {
    const picked = resolveFootColdFormula(answers);
    rules.push(picked.rule);
    pathBits.push("脚冷理法");
    return {
      directionName: picked.directionName,
      formulaName: picked.formulaName,
      handling: [`当前主方向：${picked.formulaName}。`],
      rules,
      relatedClues: [],
      queryParts: [...queryParts, "脚冷", "手足厥冷", picked.formulaName],
      pathSummary: pathBits.filter(Boolean).join(" · "),
    };
  }

  if (answers.system === "shaoyin") {
    rules.push("少阴/厥阴除外：不套用外感默认小柴胡");
    pathBits.push("少阴本路径");
    return {
      directionName: "四逆汤方向（少阴）",
      formulaName: "四逆汤",
      handling: ["当前主方向：少阴 · 四逆汤。"],
      rules,
      relatedClues: [],
      queryParts: [...queryParts, "少阴", "手足厥冷", "但欲寐"],
      pathSummary: pathBits.filter(Boolean).join(" · "),
    };
  }

  if (answers.system === "jueyin") {
    rules.push("少阴/厥阴除外：不套用外感默认小柴胡");
    pathBits.push("厥阴本路径");
    return {
      directionName: "乌梅丸方向（厥阴）",
      formulaName: "乌梅丸",
      handling: ["当前主方向：厥阴 · 乌梅丸。"],
      rules,
      relatedClues: [],
      queryParts: [...queryParts, "厥阴", "上热下寒"],
      pathSummary: pathBits.filter(Boolean).join(" · "),
    };
  }

  if (diarrheaLean(answers)) {
    rules.push("溏稀下利／拉稀 → 理中汤方向");
    pathBits.push("溏泻→理中");
    return {
      directionName: "理中汤方向",
      formulaName: "理中汤",
      handling: ["当前主方向：理中汤。"],
      rules,
      relatedClues: [],
      queryParts: [...queryParts, "下利", "溏泻", "理中"],
      pathSummary: pathBits.filter(Boolean).join(" · "),
    };
  }

  if (needsOpenMiddle(answers)) {
    rules.push("杂病/中焦不和：先开中焦（生姜泻心或甘草泻心）再入专方");
    pathBits.push("先开中焦");
    const openName = answers.virusThroat ? "甘草泻心汤" : "生姜泻心汤";
    return {
      directionName: `${openName}方向（先开中焦）`,
      formulaName: openName,
      handling: [`当前主方向：${openName}（先开中焦）。`],
      rules,
      relatedClues: [],
      queryParts: [...queryParts, "心下痞", "干噫食臭"],
      pathSummary: pathBits.filter(Boolean).join(" · "),
    };
  }

  if (exteriorLike(answers) && !isShaoyinOrJueyin(answers.system)) {
    rules.push("外感（非少阴/厥阴）默认少阳小柴胡加减路径");
    pathBits.push("外感→小柴胡加减默认");
    return {
      directionName: "小柴胡加减方向",
      formulaName: "小柴胡汤",
      handling: ["当前主方向：小柴胡加减。"],
      rules,
      relatedClues: [],
      queryParts: [...queryParts, "往来寒热", "口苦", "咽干", "小柴胡"],
      pathSummary: pathBits.filter(Boolean).join(" · "),
    };
  }

  if (answers.system === "yangming" || answers.thirst === "大渴" || answers.stoolUrine === "大便秘结") {
    pathBits.push("阳明路径");
    const formulaName =
      answers.stoolUrine === "大便秘结" ? "大承气汤" : "白虎汤";
    rules.push(
      answers.stoolUrine === "大便秘结"
        ? "阳明腑实倾向 → 承气方向"
        : "阳明热盛倾向 → 白虎汤方向",
    );
    return {
      directionName: `${formulaName}方向`,
      formulaName,
      handling: [`当前主方向：${formulaName}。`],
      rules,
      relatedClues: [],
      queryParts,
      pathSummary: pathBits.filter(Boolean).join(" · "),
    };
  }

  if (answers.menses || answers.oldDisease.includes("妇科乳疾")) {
    pathBits.push("妇人路径");
    rules.push("妇人病线索 → 温经汤方向");
    return {
      directionName: "温经汤方向",
      formulaName: "温经汤",
      handling: ["当前主方向：温经汤。"],
      rules,
      relatedClues: [],
      queryParts: [...queryParts, "妇人", "经水"],
      pathSummary: pathBits.filter(Boolean).join(" · "),
    };
  }

  if (answers.externalNeeds.includes("腰痛坐骨")) {
    rules.push("腰痛／腰膝 → 肾气丸方向");
    pathBits.push("腰痛→肾气丸");
    return {
      directionName: "肾气丸方向",
      formulaName: "肾气丸",
      handling: ["当前主方向：肾气丸。"],
      rules,
      relatedClues: [],
      queryParts: [...queryParts, "腰痛", "腰酸", "肾气"],
      pathSummary: pathBits.filter(Boolean).join(" · "),
    };
  }

  // Fallback by system entry
  const fallback: Record<string, { directionName: string; formulaName: string }> = {
    taiyang: {
      directionName: "小柴胡加减方向",
      formulaName: "小柴胡汤",
    },
    shaoyang: {
      directionName: "小柴胡加减方向",
      formulaName: "小柴胡汤",
    },
    other_wenre: {
      directionName: "白虎汤方向",
      formulaName: "白虎汤",
    },
    other_special: {
      directionName: "甘草泻心汤方向",
      formulaName: "甘草泻心汤",
    },
  };

  const fb =
    (answers.system && fallback[answers.system]) ||
    ({
      directionName: "小柴胡加减方向",
      formulaName: "小柴胡汤",
    } as const);

  pathBits.push("默认总方向");
  return {
    directionName: fb.directionName,
    formulaName: fb.formulaName,
    handling: [`当前主方向：${fb.directionName.replace(/方向$/, "")}。`],
    rules,
    relatedClues: [],
    queryParts,
    pathSummary: pathBits.filter(Boolean).join(" · "),
  };
}

function judgeXuShi(answers: ConsultAnswers): ConsultResult["xuShi"] {
  const excessHints = [
    answers.chestAbdomen === "腹痛拒按",
    answers.headBody === "一身尽痛",
    answers.bodyPainSevere,
    answers.coldHeat === "恶寒发热同见",
  ].filter(Boolean).length;
  const deficientHints = [
    answers.chestAbdomen === "腹痛喜按",
    answers.diet === "口淡纳差",
    answers.system === "shaoyin" || answers.system === "taiyin",
    answers.oldDisease.includes("胃肠弱"),
  ].filter(Boolean).length;

  if (excessHints && deficientHints) return "虚实夹杂";
  if (excessHints >= 2) return "不通则痛（偏实）";
  if (deficientHints >= 2) return "不荣则痛（偏虚）";
  return "待进一步辨";
}

function pickPrimaryFormula(formulaName: string, query: string): FormulaHit[] {
  const exact = lookupExactFormulaPassages(formulaName);
  if (exact.length) return [exact[0]];
  const fuzzy = searchFormulas(query || formulaName, 1, [formulaName]);
  return fuzzy.slice(0, 1);
}

export function buildConsultResult(answers: ConsultAnswers): ConsultResult {
  const plan = resolveDirection(answers);
  const query = plan.queryParts.join(" ");
  const primaryFormulas = pickPrimaryFormula(plan.formulaName, query);
  const external = pickExternal(answers);
  // 问诊结果一律先附理法简析（按答案拼主症）；展示层再按 locale 解析
  const lilifa = matchLilifaFromAnswers(answers, "zh");

  return {
    systemLabel: answers.system ? SYSTEM_LABEL[answers.system] : "未选定体系",
    pathSummary: plan.pathSummary,
    xuShi: judgeXuShi(answers),
    directionName: plan.directionName,
    handlingSteps: plan.handling,
    relatedClues: plan.relatedClues,
    lilifa,
    primaryFormulas,
    external,
    rulesApplied: plan.rules,
    queryUsed: query,
  };
}
