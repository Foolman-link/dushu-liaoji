import type { ConsultAnswers, SystemId } from "./types";

export const SYSTEM_OPTIONS: {
  id: SystemId;
  label: string;
  hint: string;
}[] = [
  { id: "taiyang", label: "太阳系统", hint: "怕冷发热、头项痛、后背痛、表证为主" },
  { id: "yangming", label: "阳明系统", hint: "身热汗多、口渴、大便秘结或胃家实" },
  { id: "shaoyang", label: "少阳系统", hint: "往来寒热、口苦咽干、胸胁满、耳侧不适" },
  { id: "taiyin", label: "太阴系统", hint: "乏力腹胀、吃凉不适、便溏、中焦堵" },
  { id: "shaoyin", label: "少阴系统", hint: "四肢厥冷、精神萎、嗜睡或心烦不眠" },
  { id: "jueyin", label: "厥阴系统", hint: "上热下寒、凌晨易醒、抽筋、巅顶痛" },
  { id: "other_wenre", label: "温热 / 狐惑等", hint: "温热、嗓子刀片痛痒、无名毒疹" },
  { id: "other_special", label: "咳嗽水饮 / 妇人 / 外治", hint: "久咳痰饮、月经乳疾、颈肩腰膝" },
];

export type QuestionKind = "single" | "multi" | "text" | "boolean-pair";

export interface QuestionDef {
  id: keyof ConsultAnswers | "virusPair";
  title: string;
  subtitle?: string;
  kind: QuestionKind;
  options?: { value: string; label: string }[];
  showIf?: (a: ConsultAnswers) => boolean;
}

export const TEN_QUESTIONS: QuestionDef[] = [
  {
    id: "coldHeat",
    title: "一问寒热",
    subtitle: "现在怕冷、发热，还是一阵冷一阵热？",
    kind: "single",
    options: [
      { value: "恶寒发热同见", label: "怕冷又发热（同时）" },
      { value: "往来寒热", label: "忽冷忽热、往来寒热" },
      { value: "但热不寒", label: "主要发热、不太怕冷" },
      { value: "但寒不热", label: "主要怕冷、不太发热" },
      { value: "上热下寒", label: "上面热、下面凉" },
      { value: "不明显", label: "寒热不明显" },
    ],
  },
  {
    id: "sweat",
    title: "二问汗",
    subtitle: "出汗情况如何？",
    kind: "single",
    options: [
      { value: "无汗", label: "该出汗时不出汗" },
      { value: "自汗恶风", label: "容易出汗、怕风" },
      { value: "盗汗", label: "睡着后出汗" },
      { value: "头汗", label: "主要是头上出汗" },
      { value: "手足心汗", label: "手足心爱出汗" },
      { value: "不明显", label: "出汗没什么特别" },
    ],
  },
  {
    id: "headBody",
    title: "三问头身",
    subtitle: "头身哪里最不舒服？",
    kind: "single",
    options: [
      { value: "头项强痛", label: "头项僵痛、脖子紧" },
      { value: "一身尽痛", label: "全身酸痛" },
      { value: "偏头痛胁痛", label: "偏头痛或胸胁痛" },
      { value: "脚冷肢凉", label: "脚冷、手脚冰凉" },
      { value: "腰膝冷痛", label: "腰膝冷痛" },
      { value: "肩颈不适", label: "肩颈僵痛 / 落枕感" },
      { value: "无明显", label: "头身还好" },
    ],
  },
  {
    id: "stoolUrine",
    title: "四问便",
    subtitle: "二便情况？",
    kind: "single",
    options: [
      { value: "便秘燥结", label: "便秘、大便干结" },
      { value: "溏稀下利", label: "溏稀、容易拉肚子" },
      { value: "粘滞不爽", label: "黏滞不爽、拉不干净" },
      { value: "夜尿多", label: "夜尿多" },
      { value: "大致正常", label: "大致正常" },
    ],
  },
  {
    id: "diet",
    title: "五问饮食",
    subtitle: "胃口和饮食偏好？",
    kind: "single",
    options: [
      { value: "口淡纳差", label: "口淡、胃口差" },
      { value: "消谷善饥", label: "容易饿、吃得多" },
      { value: "吃凉不适", label: "吃凉就难受" },
      { value: "嗳腐吞酸", label: "嗳气酸腐、反酸" },
      { value: "大致正常", label: "饮食大致正常" },
    ],
  },
  {
    id: "chestAbdomen",
    title: "六问胸腹",
    subtitle: "胸口、胁肋、脘腹感觉？",
    kind: "single",
    options: [
      { value: "胸胁满闷", label: "胸胁满闷" },
      { value: "心下痞", label: "心下堵闷（剑突下）" },
      { value: "腹痛拒按", label: "腹痛拒按" },
      { value: "腹痛喜按", label: "腹痛喜按" },
      { value: "无明显", label: "胸腹还好" },
    ],
  },
  {
    id: "ear",
    title: "七问聋",
    subtitle: "耳朵有没有不舒服？",
    kind: "single",
    options: [
      { value: "耳聋", label: "听力下降 / 耳聋感" },
      { value: "耳鸣蝉鸣", label: "耳鸣像蝉叫（偏高频）" },
      { value: "耳鸣轰鸣", label: "耳鸣轰鸣" },
      { value: "正常", label: "耳朵正常" },
    ],
  },
  {
    id: "thirst",
    title: "八问渴",
    subtitle: "口渴情况？",
    kind: "single",
    options: [
      { value: "大渴喜冷", label: "很渴、想喝冷的" },
      { value: "渴喜热饮", label: "渴但想喝热的" },
      { value: "咽干不欲饮", label: "咽干却不太想喝" },
      { value: "不渴", label: "不怎么渴" },
    ],
  },
  {
    id: "oldDisease",
    title: "九问旧病",
    subtitle: "平时有哪些老问题？（可多选）",
    kind: "multi",
    options: [
      { value: "胃肠弱", label: "胃肠弱" },
      { value: "鼻炎哮喘", label: "鼻炎 / 哮喘" },
      { value: "颈肩腰膝", label: "颈肩腰膝" },
      { value: "情志睡眠", label: "情志 / 睡眠差" },
      { value: "妇科乳疾", label: "月经 / 乳腺问题" },
      { value: "无明显", label: "没有特别旧病" },
    ],
  },
  {
    id: "cause",
    title: "十问因",
    subtitle: "这次最可能的诱因？",
    kind: "single",
    options: [
      { value: "受凉吹风", label: "受凉 / 吹风" },
      { value: "劳累熬夜", label: "劳累 / 熬夜" },
      { value: "情志刺激", label: "情志刺激" },
      { value: "饮食生冷油腻", label: "饮食生冷油腻" },
      { value: "产后经期", label: "产后 / 经期前后" },
      { value: "不明", label: "说不清" },
    ],
  },
  {
    id: "virusPair",
    title: "病毒感补充",
    subtitle: "若像病毒性感冒：嗓子是否痛痒？是否全身痛明显？",
    kind: "boolean-pair",
    showIf: (a) =>
      a.system === "taiyang" ||
      a.system === "shaoyang" ||
      a.system === "other_wenre" ||
      a.cause === "受凉吹风",
  },
  {
    id: "medicine",
    title: "兼问服药",
    subtitle: "正在服用的中药或西药？（没有可填「无」）",
    kind: "text",
  },
  {
    id: "menses",
    title: "妇女问经期",
    subtitle: "月经情况？",
    kind: "single",
    showIf: (a) =>
      a.system === "other_special" || a.oldDisease.includes("妇科乳疾"),
    options: [
      { value: "痛经乳胀", label: "痛经 / 经前乳胀" },
      { value: "提前", label: "周期提前" },
      { value: "延后", label: "周期延后" },
      { value: "淋漓崩漏", label: "淋漓 / 崩漏倾向" },
      { value: "大致正常", label: "大致正常 / 不适用" },
    ],
  },
  {
    id: "externalNeeds",
    title: "外治诉求",
    subtitle: "需要哪些外治指引？（可多选，外治为主）",
    kind: "multi",
    options: [
      { value: "颈椎落枕", label: "颈椎 / 落枕" },
      { value: "肩周", label: "肩周" },
      { value: "腰痛坐骨", label: "腰痛 / 坐骨" },
      { value: "网球肘腱鞘", label: "网球肘 / 腱鞘炎" },
      { value: "呼吸鼻炎", label: "咳嗽气喘 / 鼻炎" },
      { value: "乳腺", label: "乳腺结节胀痛" },
      { value: "背痛", label: "膏肓区背痛" },
      { value: "暂不需要", label: "暂不需要外治" },
    ],
  },
  {
    id: "breastSide",
    title: "乳腺左右",
    subtitle: "乳腺问题在哪一侧？（同侧背部拍刮出痧）",
    kind: "single",
    showIf: (a) => a.externalNeeds.includes("乳腺"),
    options: [
      { value: "left", label: "左侧" },
      { value: "right", label: "右侧" },
      { value: "both", label: "双侧" },
    ],
  },
];

export const EMPTY_ANSWERS: ConsultAnswers = {
  system: null,
  coldHeat: null,
  sweat: null,
  headBody: null,
  stoolUrine: null,
  diet: null,
  chestAbdomen: null,
  ear: null,
  thirst: null,
  oldDisease: [],
  cause: null,
  medicine: "",
  menses: null,
  virusThroat: false,
  bodyPainSevere: false,
  externalNeeds: [],
  breastSide: null,
};

export const SYSTEM_LABEL: Record<SystemId, string> = {
  taiyang: "太阳病系统",
  yangming: "阳明病系统",
  shaoyang: "少阳病系统",
  taiyin: "太阴病系统",
  shaoyin: "少阴病系统",
  jueyin: "厥阴病系统",
  other_wenre: "温热 / 百合狐惑阴阳毒等",
  other_special: "咳嗽水饮 / 妇人 / 外治相关",
};
