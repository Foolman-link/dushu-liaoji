import type { Locale } from "./messages";
import { toTraditional } from "./s2t";

export type DosageNote = { title: string; body: string };

/** 药材释义 / 选用说明（不含试剂量换算） */
const HERB_NOTES_ZH: DosageNote[] = [
  {
    title: "桂枝",
    body: "桂树的枝干或者桂枝尖。",
  },
  {
    title: "白术",
    body: "汉代时苍白不分，今可用苍术也可用白术，均为生用。丸剂散剂用苍术可以增加燥性。",
  },
  {
    title: "芍药",
    body: "是白芍，生用；如果考虑去瘀血也可以用赤芍。",
  },
  {
    title: "炙甘草",
    body: "生甘草火上烤黄，尽量不用蜜炙甘草。",
  },
  {
    title: "干姜",
    body: "是老姜母，长出生姜之后剩下的姜母头。炮干姜为在铁锅中砂炒。",
  },
  {
    title: "炮附子",
    body: "生附子经阳火铁锅砂炒至不麻口；黑顺片药效差。",
  },
  {
    title: "地黄",
    body: "生的干地黄，非熟地黄。",
  },
  {
    title: "半夏",
    body: "生半夏；鲜的生半夏需洗净外皮的黏液。制过的半夏药效很差，实在没有可以用姜半夏，不要用法半夏。熬汤时需敲裂，否则不易煮透；若中半夏毒，可用生姜水或生姜来解。",
  },
  {
    title: "茯苓",
    body: "生茯苓；粉末多的慎选，可能是假货。熬汤时需敲裂或者选小丁，否则不易煮透。",
  },
  {
    title: "山药",
    body: "河南焦作怀山药的道地药材，生用。",
  },
  {
    title: "饴糖",
    body: "经阳火熬制的麦芽糖。",
  },
  {
    title: "芎䓖",
    body: "即川芎。",
  },
  {
    title: "人参",
    body: "条文里面所有的人参请用党参。",
  },
  {
    title: "陈久宜用",
    body: "麻黄、陈皮、半夏、枳实、吴茱萸越陈越好。",
  },
  {
    title: "峻猛之药",
    body: "大黄、麻黄等峻猛之药使用需更加谨慎。阴虚过汗大下后果很严重。",
  },
];

/** 试剂量与古方计量换算（独立模块） */
const DOSE_NOTES_ZH: DosageNote[] = [
  {
    title: "试剂量（两→克）",
    body: "三岁之内小儿，一两用1克；青少年一两用2克；成年人3到5克。体壮病重可酌情适量增加。",
  },
  {
    title: "半夏（升）",
    body: "一升等于5两（换算于柴胡加芒硝汤）。",
  },
  {
    title: "附子（枚）",
    body: "一枚需灵活应用，可参考方中其他药的用量。比如多数为二两就用二两，多数为三两就用三两。初服含附子剂的药首服要少量多观察，以防中毒。大者一枚要多于一枚量，具体多多少需要更多临床经验，初学者建议慎用。",
  },
  {
    title: "五味子",
    body: "依干湿情况一升在4到6两之间。",
  },
  {
    title: "枳实",
    body: "参考方中其他多数药的用量，比如4枚相当于三两左右。",
  },
  {
    title: "杏仁",
    body: "以升为单位时参考方中其他多数药的用量。",
  },
  {
    title: "桃仁",
    body: "以升为单位时参考方中其他多数药的用量。",
  },
  {
    title: "生石膏",
    body: "用量需结合方义：若发汗，石膏量要小于麻黄量的三倍；若不发汗，要大于三倍。具体用量需结合病情。",
  },
];

const HERB_NOTES_EN: DosageNote[] = [
  {
    title: "Guizhi",
    body: "Twigs or tender tips of the cinnamon tree.",
  },
  {
    title: "Baizhu",
    body: "In the Han era cangzhu and baizhu were not distinguished; today either may be used, both raw. In pills/powders, cangzhu increases drying nature.",
  },
  {
    title: "Shaoyao",
    body: "White peony (baishao), used raw; for blood stasis, red peony (chishao) may be used.",
  },
  {
    title: "Zhi Gancao",
    body: "Raw licorice roasted yellow over fire; prefer not to use honey-fried licorice.",
  },
  {
    title: "Ganjiang",
    body: "Mature mother ginger remaining after fresh ginger shoots grow. Pao ganjiang is sand-fried in an iron wok.",
  },
  {
    title: "Pao Fuzi",
    body: "Raw aconite sand-fried over yang fire in an iron wok until no longer numbing to the mouth; heishunpian is weaker.",
  },
  {
    title: "Dihuang",
    body: "Dried raw rehmannia—not prepared (shu) dihuang.",
  },
  {
    title: "Banxia",
    body: "Raw pinellia; fresh raw pinellia needs the slimy outer coat washed off. Processed pinellia is much weaker—if unavoidable use jiang banxia, not fa banxia. Crack before decocting or it will not cook through; toxicity may be relieved with ginger water or fresh ginger.",
  },
  {
    title: "Fuling",
    body: "Raw poria; beware lots of powder (possible adulteration). Crack or use small cubes when decocting, or it will not cook through.",
  },
  {
    title: "Shanyao",
    body: "Dao-di Huai shanyao from Jiaozuo, Henan; used raw.",
  },
  {
    title: "Yitang",
    body: "Maltose syrup cooked over yang fire.",
  },
  {
    title: "Xiongqiong",
    body: "Chuanxiong.",
  },
  {
    title: "Renshen",
    body: "In these texts, use dangshen wherever renshen is written.",
  },
  {
    title: "Better when aged",
    body: "Mahuang, chenpi, banxia, zhishi, and wuzhuyu are better when well aged.",
  },
  {
    title: "Harsh medicinals",
    body: "Dahuang, mahuang, and other harsh medicinals need extra caution. Over-sweating or drastic purging in yin deficiency can be severe.",
  },
];

const DOSE_NOTES_EN: DosageNote[] = [
  {
    title: "Trial dose (liang → g)",
    body: "Children under 3: ~1 g per liang; adolescents: ~2 g per liang; adults: 3–5 g per liang. Robust patients with severe disease may increase moderately.",
  },
  {
    title: "Banxia (sheng)",
    body: "1 sheng ≈ 5 liang (per Chaihu Jia Mangxiao Tang).",
  },
  {
    title: "Fuzi (piece)",
    body: "One piece is flexible—match the majority dose of other herbs (mostly 2 liang → 2 liang; mostly 3 → 3). First aconite doses should be small with close observation against toxicity. A “large piece” exceeds one ordinary piece; beginners should use caution.",
  },
  {
    title: "Wuweizi",
    body: "Depending on dry vs moist state, 1 sheng is about 4–6 liang.",
  },
  {
    title: "Zhishi",
    body: "Align with the majority dose of other herbs; e.g. 4 pieces ≈ about 3 liang.",
  },
  {
    title: "Xingren",
    body: "When dosed in sheng, align with the majority dose of other herbs in the formula.",
  },
  {
    title: "Taoren",
    body: "When dosed in sheng, align with the majority dose of other herbs in the formula.",
  },
  {
    title: "Raw Shigao",
    body: "Follow formula intent: if inducing sweat, gypsum < 3× mahuang; if not inducing sweat, > 3×. Adjust to the condition.",
  },
];

function localizeNotes(notes: DosageNote[], locale: Locale): DosageNote[] {
  if (locale === "en") return notes;
  if (locale === "zh-Hant") {
    return notes.map((n) => ({
      title: toTraditional(n.title),
      body: toTraditional(n.body),
    }));
  }
  return notes;
}

/** @deprecated use herbNotes / trialDoseNotes */
export function dosageNotes(locale: Locale): DosageNote[] {
  return herbNotes(locale);
}

export function herbNotes(locale: Locale): DosageNote[] {
  const base = locale === "en" ? HERB_NOTES_EN : HERB_NOTES_ZH;
  return localizeNotes(base, locale);
}

export function trialDoseNotes(locale: Locale): DosageNote[] {
  const base = locale === "en" ? DOSE_NOTES_EN : DOSE_NOTES_ZH;
  return localizeNotes(base, locale);
}
