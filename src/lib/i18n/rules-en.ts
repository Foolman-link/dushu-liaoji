/** Map Chinese rule strings from consult engine to English display */
export const RULE_EN: Record<string, string> = {
  "病毒性感冒咽痛痒 → 甘草泻心汤":
    "Viral sore/itchy throat → Gancao Xiexin",
  "病毒性感冒咽痛痒 → 百合狐惑体系·甘草泻心汤（外治为主时可先疏局部）":
    "Viral sore/itchy throat → Baihe–Huohuo path · Gancao Xiexin (external care can open locally first)",
  "全身痛明显 → 升麻鳖甲汤方向":
    "Marked whole-body pain → Shengma Biejia",
  "全身痛明显 → 升麻鳖甲汤方向（阴阳毒）":
    "Marked whole-body pain → Shengma Biejia direction (Yinyangdu)",
  "外感（非少阴/厥阴）默认少阳小柴胡汤路径":
    "Exterior pattern (not Shaoyin/Jueyin) defaults to Shaoyang Xiao Chaihu",
  "外感（非少阴/厥阴）默认少阳小柴胡加减路径":
    "Exterior pattern (not Shaoyin/Jueyin) defaults to Shaoyang Xiao Chaihu with modifications",
  "少阴/厥阴除外：不套用外感默认小柴胡":
    "Shaoyin/Jueyin excluded: do not use default exterior Xiao Chaihu",
  "杂病/中焦不和：先开中焦（生姜泻心或甘草泻心）再入专方":
    "Miscellaneous / middle-jiao disharmony: open middle jiao first (Shengjiang or Gancao Xiexin), then specialty formulas",
  "溏稀下利／拉稀 → 理中汤方向":
    "Loose stools / diarrhea → Lizhong Tang direction",
  "腰痛／腰膝 → 肾气丸方向":
    "Low-back / waist-knee → Shenqi Wan direction",
  "阳明腑实倾向 → 承气方向":
    "Yangming fu-excess lean → Chengqi direction",
  "阳明热盛倾向 → 白虎汤方向":
    "Yangming heat lean → Baihu Tang direction",
  "妇人病线索 → 温经汤方向":
    "Women’s disease clues → Wenjing Tang direction",
};

import { toTraditional } from "./s2t";
import type { Locale } from "./messages";

export function ruleLabel(rule: string, locale: Locale): string {
  if (locale === "en") return RULE_EN[rule] ?? rule;
  if (locale === "zh-Hant") return toTraditional(rule);
  return rule;
}
