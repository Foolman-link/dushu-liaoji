import type { SystemId } from "@/lib/types";
import type { Locale } from "./messages";
import { toTraditional } from "./s2t";

/** Answer values stay Chinese for the rules engine; labels are localized. */
export const OPTION_LABELS: Record<string, { zh: string; en: string }> = {
  恶寒发热同见: { zh: "怕冷又发热（同时）", en: "Chills and fever together" },
  往来寒热: { zh: "忽冷忽热、往来寒热", en: "Alternating chills and fever" },
  但热不寒: { zh: "主要发热、不太怕冷", en: "Mostly fever, little aversion to cold" },
  但寒不热: { zh: "主要怕冷、不太发热", en: "Mostly chills, little fever" },
  上热下寒: { zh: "上面热、下面凉", en: "Heat above, cold below" },
  不明显: { zh: "寒热不明显", en: "Not obvious" },
  无汗: { zh: "该出汗时不出汗", en: "No sweating when expected" },
  自汗恶风: { zh: "容易出汗、怕风", en: "Spontaneous sweat, aversion to wind" },
  盗汗: { zh: "睡着后出汗", en: "Night sweats" },
  头汗: { zh: "主要是头上出汗", en: "Sweating mainly on the head" },
  手足心汗: { zh: "手足心爱出汗", en: "Sweaty palms/soles" },
  头项强痛: { zh: "头项僵痛、脖子紧", en: "Stiff painful neck/occiput" },
  一身尽痛: { zh: "全身酸痛", en: "Whole-body aching" },
  偏头痛胁痛: { zh: "偏头痛或胸胁痛", en: "One-sided headache or rib-side pain" },
  脚冷肢凉: { zh: "脚冷、手脚冰凉", en: "Cold feet / icy hands and feet" },
  腰膝冷痛: { zh: "腰膝冷痛", en: "Cold painful low back/knees" },
  肩颈不适: { zh: "肩颈僵痛 / 落枕感", en: "Stiff shoulders/neck / wry neck feel" },
  无明显: { zh: "头身还好", en: "Mostly fine" },
  便秘燥结: { zh: "便秘、大便干结", en: "Constipation, dry stool" },
  溏稀下利: { zh: "溏稀、容易拉肚子", en: "Loose stool / diarrhea" },
  粘滞不爽: { zh: "黏滞不爽、拉不干净", en: "Sticky incomplete stool" },
  夜尿多: { zh: "夜尿多", en: "Frequent night urination" },
  大致正常: { zh: "大致正常", en: "Mostly normal" },
  口淡纳差: { zh: "口淡、胃口差", en: "Bland taste, poor appetite" },
  消谷善饥: { zh: "容易饿、吃得多", en: "Gets hungry easily, eats a lot" },
  吃凉不适: { zh: "吃凉就难受", en: "Cold foods bother me" },
  嗳腐吞酸: { zh: "嗳气酸腐、反酸", en: "Sour belching / acid reflux" },
  胸胁满闷: { zh: "胸胁满闷", en: "Chest/rib fullness" },
  心下痞: { zh: "心下堵闷（剑突下）", en: "Epigastric stuffiness" },
  腹痛拒按: { zh: "腹痛拒按", en: "Abdominal pain worse with pressure" },
  腹痛喜按: { zh: "腹痛喜按", en: "Abdominal pain better with pressure" },
  耳聋: { zh: "听力下降 / 耳聋感", en: "Hearing loss / deafness feel" },
  耳鸣蝉鸣: { zh: "耳鸣像蝉叫（偏高频）", en: "High cicada-like tinnitus" },
  耳鸣轰鸣: { zh: "耳鸣轰鸣", en: "Roaring tinnitus" },
  正常: { zh: "耳朵正常", en: "Ears normal" },
  大渴喜冷: { zh: "很渴、想喝冷的", en: "Very thirsty, prefers cold drinks" },
  渴喜热饮: { zh: "渴但想喝热的", en: "Thirsty but prefers warm drinks" },
  咽干不欲饮: { zh: "咽干却不太想喝", en: "Dry throat, little desire to drink" },
  不渴: { zh: "不怎么渴", en: "Not thirsty" },
  胃肠弱: { zh: "胃肠弱", en: "Weak digestion" },
  鼻炎哮喘: { zh: "鼻炎 / 哮喘", en: "Rhinitis / asthma" },
  颈肩腰膝: { zh: "颈肩腰膝", en: "Neck, shoulder, low back, knees" },
  情志睡眠: { zh: "情志 / 睡眠差", en: "Mood / poor sleep" },
  妇科乳疾: { zh: "月经 / 乳腺问题", en: "Menses / breast issues" },
  受凉吹风: { zh: "受凉 / 吹风", en: "Caught cold / wind exposure" },
  劳累熬夜: { zh: "劳累 / 熬夜", en: "Overwork / late nights" },
  情志刺激: { zh: "情志刺激", en: "Emotional stress" },
  饮食生冷油腻: { zh: "饮食生冷油腻", en: "Cold/greasy diet" },
  产后经期: { zh: "产后 / 经期前后", en: "Postpartum / around menses" },
  不明: { zh: "说不清", en: "Unclear" },
  痛经乳胀: { zh: "痛经 / 经前乳胀", en: "Dysmenorrhea / premenstrual breast fullness" },
  提前: { zh: "周期提前", en: "Cycle early" },
  延后: { zh: "周期延后", en: "Cycle delayed" },
  淋漓崩漏: { zh: "淋漓 / 崩漏倾向", en: "Spotting / heavy irregular bleeding" },
  颈椎落枕: { zh: "颈椎 / 落枕", en: "Cervical / wry neck" },
  肩周: { zh: "肩周", en: "Frozen shoulder / peri-shoulder" },
  腰痛坐骨: { zh: "腰痛 / 坐骨", en: "Low back / sciatica" },
  网球肘腱鞘: { zh: "网球肘 / 腱鞘炎", en: "Tennis elbow / tenosynovitis" },
  呼吸鼻炎: { zh: "咳嗽气喘 / 鼻炎", en: "Cough/asthma / rhinitis" },
  乳腺: { zh: "乳腺结节胀痛", en: "Breast nodules / pain" },
  背痛: { zh: "膏肓区背痛", en: "Upper-back (Gaohuang) pain" },
  暂不需要: { zh: "暂不需要外治", en: "No external care needed now" },
  left: { zh: "左侧", en: "Left" },
  right: { zh: "右侧", en: "Right" },
  both: { zh: "双侧", en: "Both" },
};

export const SYSTEM_UI: Record<
  SystemId,
  { zh: { label: string; hint: string; full: string }; en: { label: string; hint: string; full: string } }
> = {
  taiyang: {
    zh: {
      label: "太阳系统",
      hint: "怕冷发热、头项痛、后背痛、表证为主",
      full: "太阳病系统",
    },
    en: {
      label: "Taiyang (Greater Yang)",
      hint: "Chills/fever, occipital pain, upper-back ache—surface pattern",
      full: "Taiyang system",
    },
  },
  yangming: {
    zh: {
      label: "阳明系统",
      hint: "身热汗多、口渴、大便秘结或胃家实",
      full: "阳明病系统",
    },
    en: {
      label: "Yangming (Yang Brightness)",
      hint: "High heat, much sweat, thirst, constipation / stomach excess",
      full: "Yangming system",
    },
  },
  shaoyang: {
    zh: {
      label: "少阳系统",
      hint: "往来寒热、口苦咽干、胸胁满、耳侧不适",
      full: "少阳病系统",
    },
    en: {
      label: "Shaoyang (Lesser Yang)",
      hint: "Alternating chills/fever, bitter taste, dry throat, rib-side fullness",
      full: "Shaoyang system",
    },
  },
  taiyin: {
    zh: {
      label: "太阴系统",
      hint: "乏力腹胀、吃凉不适、便溏、中焦堵",
      full: "太阴病系统",
    },
    en: {
      label: "Taiyin (Greater Yin)",
      hint: "Fatigue, bloating, cold-food intolerance, loose stool, middle jiao stuck",
      full: "Taiyin system",
    },
  },
  shaoyin: {
    zh: {
      label: "少阴系统",
      hint: "四肢厥冷、精神萎、嗜睡或心烦不眠",
      full: "少阴病系统",
    },
    en: {
      label: "Shaoyin (Lesser Yin)",
      hint: "Cold extremities, low spirit, sleepy or restless insomnia",
      full: "Shaoyin system",
    },
  },
  jueyin: {
    zh: {
      label: "厥阴系统",
      hint: "上热下寒、凌晨易醒、抽筋、巅顶痛",
      full: "厥阴病系统",
    },
    en: {
      label: "Jueyin (Terminal Yin)",
      hint: "Heat above/cold below, 1–3am waking, cramps, vertex headache",
      full: "Jueyin system",
    },
  },
  other_wenre: {
    zh: {
      label: "温热 / 狐惑等",
      hint: "温热、嗓子刀片痛痒、无名毒疹",
      full: "温热 / 百合狐惑阴阳毒等",
    },
    en: {
      label: "Warm-heat / Huohuo etc.",
      hint: "Warm disease, razor-sore throat, unexplained rashes/toxins",
      full: "Warm-heat / Baihe–Huohuo–Yinyangdu",
    },
  },
  other_special: {
    zh: {
      label: "咳嗽水饮 / 妇人 / 外治",
      hint: "久咳痰饮、月经乳疾、颈肩腰膝",
      full: "咳嗽水饮 / 妇人 / 外治相关",
    },
    en: {
      label: "Cough/fluids · Women’s · External",
      hint: "Chronic cough, menses/breast, neck-shoulder-knee focus",
      full: "Cough & fluids / Women’s / External care",
    },
  },
};

export const QUESTION_UI: Record<
  string,
  { zh: { title: string; subtitle?: string }; en: { title: string; subtitle?: string } }
> = {
  coldHeat: {
    zh: { title: "一问寒热", subtitle: "现在怕冷、发热，还是一阵冷一阵热？" },
    en: {
      title: "1. Cold & heat",
      subtitle: "Chills, fever, or alternating?",
    },
  },
  sweat: {
    zh: { title: "二问汗", subtitle: "出汗情况如何？" },
    en: { title: "2. Sweat", subtitle: "How is your sweating?" },
  },
  headBody: {
    zh: { title: "三问头身", subtitle: "头身哪里最不舒服？" },
    en: { title: "3. Head & body", subtitle: "Where do head/body feel worst?" },
  },
  stoolUrine: {
    zh: { title: "四问便", subtitle: "二便情况？" },
    en: { title: "4. Stool & urine", subtitle: "Bowel and urine patterns?" },
  },
  diet: {
    zh: { title: "五问饮食", subtitle: "胃口和饮食偏好？" },
    en: { title: "5. Diet", subtitle: "Appetite and food preferences?" },
  },
  chestAbdomen: {
    zh: { title: "六问胸腹", subtitle: "胸口、胁肋、脘腹感觉？" },
    en: {
      title: "6. Chest & abdomen",
      subtitle: "Chest, ribs, or epigastrium?",
    },
  },
  ear: {
    zh: { title: "七问聋", subtitle: "耳朵有没有不舒服？" },
    en: { title: "7. Hearing", subtitle: "Any ear issues?" },
  },
  thirst: {
    zh: { title: "八问渴", subtitle: "口渴情况？" },
    en: { title: "8. Thirst", subtitle: "How is your thirst?" },
  },
  oldDisease: {
    zh: { title: "九问旧病", subtitle: "平时有哪些老问题？（可多选）" },
    en: {
      title: "9. Chronic issues",
      subtitle: "Any long-standing problems? (multi-select)",
    },
  },
  cause: {
    zh: { title: "十问因", subtitle: "这次最可能的诱因？" },
    en: { title: "10. Trigger", subtitle: "Most likely trigger this time?" },
  },
  virusPair: {
    zh: {
      title: "病毒感补充",
      subtitle: "若像病毒性感冒：嗓子是否痛痒？是否全身痛明显？",
    },
    en: {
      title: "Viral-cold add-on",
      subtitle: "If it feels viral: sore/itchy throat? Marked whole-body pain?",
    },
  },
  medicine: {
    zh: {
      title: "兼问服药",
      subtitle: "正在服用的中药或西药？（没有可填「无」）",
    },
    en: {
      title: "Medications",
      subtitle: "Any Chinese or Western medicines now? (enter None if not)",
    },
  },
  menses: {
    zh: { title: "妇女问经期", subtitle: "月经情况？" },
    en: { title: "Menses", subtitle: "Menstrual pattern?" },
  },
  externalNeeds: {
    zh: {
      title: "外治诉求",
      subtitle: "需要哪些外治指引？（可多选，外治为主）",
    },
    en: {
      title: "External care needs",
      subtitle: "Which external guides do you need? (multi-select; external first)",
    },
  },
  breastSide: {
    zh: {
      title: "乳腺左右",
      subtitle: "乳腺问题在哪一侧？（同侧背部拍刮出痧）",
    },
    en: {
      title: "Breast side",
      subtitle: "Which side? (scrape/pat matching back area until sha appears)",
    },
  },
};

export const XU_SHI_LABEL: Record<string, { zh: string; en: string }> = {
  "不通则痛（偏实）": {
    zh: "不通则痛（偏实）",
    en: "Pain from blockage (more excess)",
  },
  "不荣则痛（偏虚）": {
    zh: "不荣则痛（偏虚）",
    en: "Pain from lack of nourishment (more deficiency)",
  },
  虚实夹杂: { zh: "虚实夹杂", en: "Mixed excess & deficiency" },
  待进一步辨: { zh: "待进一步辨", en: "Needs further differentiation" },
};

export function optionLabel(value: string, locale: Locale): string {
  const row = OPTION_LABELS[value];
  if (!row) return value;
  if (locale === "en") return row.en;
  if (locale === "zh-Hant") return toTraditional(row.zh);
  return row.zh;
}

export function systemUi(id: SystemId, locale: Locale) {
  const row = SYSTEM_UI[id];
  if (locale === "en") return row.en;
  if (locale === "zh-Hant") {
    return {
      label: toTraditional(row.zh.label),
      hint: toTraditional(row.zh.hint),
      full: toTraditional(row.zh.full),
    };
  }
  return row.zh;
}

export function questionUi(id: string, locale: Locale) {
  const row = QUESTION_UI[id];
  if (!row) return { title: id, subtitle: undefined };
  if (locale === "en") return row.en;
  if (locale === "zh-Hant") {
    return {
      title: toTraditional(row.zh.title),
      subtitle: row.zh.subtitle
        ? toTraditional(row.zh.subtitle)
        : undefined,
    };
  }
  return row.zh;
}

export function xuShiLabel(value: string, locale: Locale): string {
  const row = XU_SHI_LABEL[value];
  if (!row) return value;
  if (locale === "en") return row.en;
  if (locale === "zh-Hant") return toTraditional(row.zh);
  return row.zh;
}

/** English symptom phrases → Chinese search tokens for formula search */
export const EN_SEARCH_ALIASES: Record<string, string[]> = {
  "sore throat": ["嗓子疼", "咽痛", "狐惑"],
  "itchy throat": ["嗓子痒", "咽痛"],
  "viral cold": ["病毒性感冒", "狐惑"],
  "alternating chills": ["往来寒热", "少阳"],
  "bitter taste": ["口苦"],
  "whole body pain": ["全身痛", "阴毒"],
  "body aches": ["身疼痛", "全身痛"],
  "no sweat": ["无汗"],
  "spontaneous sweat": ["自汗", "恶风"],
  "epigastric fullness": ["心下痞"],
  bloating: ["腹胀", "心下痞"],
  diarrhea: ["下利", "拉肚子"],
  constipation: ["便秘", "大便硬"],
  rhinitis: ["鼻炎", "鼻鸣"],
  asthma: ["喘", "哮喘"],
  "frozen shoulder": ["肩周"],
  "low back": ["腰痛"],
  tinnitus: ["耳鸣"],
  deafness: ["耳聋"],
  thirst: ["口渴", "渴"],
};
