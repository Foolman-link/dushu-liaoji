import { toTraditional } from "./s2t";
import type { Locale } from "./messages";

/** Direction titles from consult engine → English */
const DIRECTION_EN: Record<string, string> = {
  甘草泻心汤方向: "Gancao Xiexin direction",
  升麻鳖甲汤方向: "Shengma Biejia direction",
  "四逆汤方向（少阴）": "Sini Tang direction (Shaoyin)",
  "乌梅丸方向（厥阴）": "Wumei Wan direction (Jueyin)",
  "生姜泻心汤方向（先开中焦）": "Shengjiang Xiexin direction (open middle first)",
  "甘草泻心汤方向（先开中焦）": "Gancao Xiexin direction (open middle first)",
  小柴胡汤方向: "Xiao Chaihu direction",
  小柴胡加减方向: "Xiao Chaihu with modifications",
  理中汤方向: "Lizhong Tang direction",
  肾气丸方向: "Shenqi Wan direction",
  白虎汤方向: "Baihu Tang direction",
  大承气汤方向: "Da Chengqi direction",
  温经汤方向: "Wenjing Tang direction",
};

const HANDLING_EN: Record<string, string> = {
  "当前主方向：甘草泻心汤。": "Primary direction: Gancao Xiexin.",
  "当前主方向：升麻鳖甲汤。": "Primary direction: Shengma Biejia.",
  "当前主方向：少阴 · 四逆汤。": "Primary direction: Shaoyin · Sini Tang.",
  "当前主方向：厥阴 · 乌梅丸。": "Primary direction: Jueyin · Wumei Wan.",
  "当前主方向：理中汤。": "Primary direction: Lizhong Tang.",
  "当前主方向：生姜泻心汤（先开中焦）。":
    "Primary direction: Shengjiang Xiexin (open middle first).",
  "当前主方向：甘草泻心汤（先开中焦）。":
    "Primary direction: Gancao Xiexin (open middle first).",
  "当前主方向：小柴胡加减。":
    "Primary direction: Xiao Chaihu with modifications.",
  "当前主方向：白虎汤。": "Primary direction: Baihu Tang.",
  "当前主方向：大承气汤。": "Primary direction: Da Chengqi.",
  "当前主方向：温经汤。": "Primary direction: Wenjing Tang.",
  "当前主方向：肾气丸。": "Primary direction: Shenqi Wan.",
  "当前主方向：百合狐惑体系 · 甘草泻心汤（咽痛、咽痒常见出口）。":
    "Primary direction: Baihe–Huohuo path · Gancao Xiexin (common for sore/itchy throat).",
  "当前主方向：阴阳毒相关 · 升麻鳖甲汤。":
    "Primary direction: Yinyangdu-related · Shengma Biejia Tang.",
  "当前主方向：少阴 · 四逆汤（回阳救逆一脉）。":
    "Primary direction: Shaoyin · Sini Tang (restore yang).",
  "当前主方向：厥阴 · 乌梅丸（上热下寒、寒热错杂）。":
    "Primary direction: Jueyin · Wumei Wan (heat above, cold below).",
  "当前主方向：杂病 / 中焦不和 · 先开中焦。":
    "Primary direction: miscellaneous / middle-jiao disharmony · open the middle first.",
  "不要一上来并列温经、柴胡、承气等多首方——顺序错了，方再多也难用。":
    "Do not stack Wenjing, Chaihu, Chengqi at once—wrong order makes many formulas unusable.",
  "当前主方向：外感（非少阴/厥阴）· 少阳小柴胡汤。":
    "Primary direction: exterior (not Shaoyin/Jueyin) · Shaoyang Xiao Chaihu.",
  "当前主方向：外感（非少阴/厥阴）· 少阳小柴胡加减。":
    "Primary direction: exterior (not Shaoyin/Jueyin) · Shaoyang Xiao Chaihu with modifications.",
  "当前主方向：脾胃虚寒 · 理中汤（拉稀、溏泻常见出口）。":
    "Primary direction: spleen-stomach deficiency-cold · Lizhong Tang (common for diarrhea / loose stools).",
  "处理顺序：先温中止利，守理中这一方向；若兼心下痞、嗳腐明显，再转入开中焦泻心类。":
    "Order: warm the middle and stop diarrhea with Lizhong first; if epigastric stuffiness or sour belching dominates, then switch to Xiexin-type opening.",
  "当前主方向：腰膝酸冷 · 肾气丸。":
    "Primary direction: cold-sore low back / knees · Shenqi Wan.",
  "处理顺序：腰痛、腰疼多先按肾气丸补肾气、利水这一方向；局部可先外治疏通腰骶，汤药仍认肾气丸。":
    "Order: for low-back ache, start with Shenqi Wan (tonify kidney qi / move water); local external care on the lumbosacral area first if needed—herbs stay on Shenqi Wan.",
  "水气明显时可同参真武／苓桂类作进阶细辨（仍非另开主方向）":
    "If water-qi is marked, refine with Zhenwu / Linggui clues—still not a second primary direction",
  "小柴胡汤「但见一症便是，不必悉具」：恶寒、发热、头晕目眩、流鼻涕等，见一症即可按此方向；简单感冒多先上小柴胡加减即可。":
    "Xiao Chaihu—“one sign is enough, need not have them all”: chills, fever, dizziness, runny nose—even one may fit; simple colds usually start with Xiao Chaihu with modifications.",
  "处理顺序：先按小柴胡这一总方向调三焦；不必同时开桂枝、麻黄、葛根对照——那些只作进阶细辨线索。":
    "Order: regulate sanjiao via Xiao Chaihu first; Guizhi/Mahuang/Gegen are later clues, not parallel cards.",
  "处理顺序：外感一概先按小柴胡加减调三焦，随证加减；不必同时开桂枝、麻黄、葛根对照——那些只作进阶细辨线索。":
    "Order: for exterior patterns, follow Xiao Chaihu with modifications first; Guizhi/Mahuang/Gegen are later clues, not parallel cards.",
  "处理顺序：外感一概先按小柴胡加减这一总方向调三焦；随证加减，不必同时开桂枝、麻黄、葛根对照——那些只作进阶细辨线索。":
    "Order: for exterior patterns, follow Xiao Chaihu with modifications first; Guizhi/Mahuang/Gegen are later clues, not parallel cards.",
  "证据尚散时，外感先按小柴胡加减总方向把握，再随证调整——不要一次给一堆方名。":
    "When evidence is scattered, take exterior Xiao Chaihu with modifications as the working direction—never dump many names at once.",
  "若随后出现心下痞、嗳腐、便溏，再转入「先开中焦」方向，而不是在小柴胡旁再堆方。":
    "If epigastric stuffiness, sour belching, or loose stools appear, switch to “open middle first”—do not pile formulas beside Xiao Chaihu.",
  "当前主方向：妇人病 · 温经汤。":
    "Primary direction: women’s disease · Wenjing Tang.",
  "处理顺序：先按温经散寒、养血祛瘀理解；乳腺局部以同侧背部拍刮出痧为先，汤药仍认这一方向。":
    "Order: warm the channels, nourish blood, move stasis; for breast issues scrape the matching back side first—herbs stay on this direction.",
  "中焦明显堵满时，应先回到「开中焦」，再入温经——不要同时堆多首妇人方。":
    "If the middle jiao is clearly blocked, open it first, then Wenjing—do not stack many gynecologic formulas.",
  "已勾选外治专项时：先做穴位/刮痧疏通，汤药只作同一方向的巩固，不要另开一堆方。":
    "External care selected: scrape/press points first; herbs only reinforce the same direction—no extra formula pile.",
  "可先按本方向理解病机；若另有局部酸痛麻木，再配合对应外治，仍勿另堆多首汤方。":
    "Use this direction for the pattern; add local external care for aches if needed—still no formula dump.",
  "证据尚散时，先给一个可执行的总方向，再随证调整——不要一次给一堆方名。":
    "When evidence is scattered, give one actionable direction and adjust later—never dump many names at once.",
  "处理原则：一次只认一个方向；外治可先做，汤药作同方向巩固。":
    "Principle: one direction at a time; external care first if useful; herbs reinforce the same path.",
};

const CLUE_EN: Record<string, string> = {
  "全身痛明显时，可再辨升麻鳖甲汤方向":
    "If whole-body pain dominates, next consider Shengma Biejia",
  "虚寒更重、四肢不温时可参四逆／理中加附子（同一温中方向内进阶）":
    "If deficiency-cold is heavier with cold limbs, refine within warming-middle via Sini / Lizhong plus Fuzi",
  "脉微欲绝、下利清谷明显时可参通脉四逆":
    "Faint pulse / clear-grain diarrhea → consider Tongmai Sini",
  "中焦打开后，妇人方向可再入温经汤 / 桂枝茯苓丸":
    "After opening the middle, women’s path may enter Wenjing / Guizhi Fuling",
  "进阶细辨：无汗身痛时可参麻黄汤 / 葛根汤（仍非当前主方向）":
    "Later: no sweat + body pain → Mahuang / Gegen (not the current main direction)",
  "进阶细辨：自汗恶风时可参桂枝汤（仍非当前主方向）":
    "Later: spontaneous sweat + aversion to wind → Guizhi (not the current main direction)",
  "若大便硬结、腹满拒按，再转入承气方向":
    "Hard stool + abdominal fullness refusing pressure → then Chengqi",
  "瘀血明显时可参桂枝茯苓丸（同一妇人方向内进阶）":
    "Clear blood stasis → Guizhi Fuling (same women’s path, later step)",
};

export function directionLabel(name: string, locale: Locale): string {
  if (locale === "en") return DIRECTION_EN[name] ?? name;
  if (locale === "zh-Hant") return toTraditional(name);
  return name;
}

export function handlingLabel(step: string, locale: Locale): string {
  if (locale === "en") {
    if (HANDLING_EN[step]) return HANDLING_EN[step];
    // Dynamic templates from consult engine
    const open = step.match(
      /^处理顺序：① 先用(.+)把中焦气机打开；② 中焦通后再入专病方，此时仍一次只认一个后续方向。$/,
    );
    if (open) {
      return `Order: ① open the middle with ${open[1]} first; ② then enter a specialty path—still one direction at a time.`;
    }
    const yang = step.match(/^当前主方向：阳明 · (.+)。$/);
    if (yang) {
      return `Primary direction: Yangming · ${yang[1]}.`;
    }
    const cur = step.match(/^当前主方向：(.+)。$/);
    if (cur) return `Primary direction: ${DIRECTION_EN[cur[1]] ?? cur[1]}.`;
    const tip = step.match(
      /^处理顺序：阳明先分清「热在气分」与「腑实」；只守当前这一方向，勿与太阳发表方并列。$/,
    );
    if (tip) {
      return "Order: separate qi-aspect heat vs fu excess in Yangming; stay on this direction—do not pair with Taiyang exterior formulas.";
    }
    return step;
  }
  if (locale === "zh-Hant") return toTraditional(step);
  return step;
}

export function clueLabel(clue: string, locale: Locale): string {
  if (locale === "en") return CLUE_EN[clue] ?? clue;
  if (locale === "zh-Hant") return toTraditional(clue);
  return clue;
}
