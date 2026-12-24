import type { ConsultAnswers, ExternalProtocol } from "./types";

/** 外治方案：穴位/手法为主，汤药为辅。来源：线下聚会《外治法》PPT + 经络理论基础 */
export const EXTERNAL_PROTOCOLS: ExternalProtocol[] = [
  {
    id: "luozhen",
    title: "落枕",
    category: "神经肌肉系统",
    indications: ["落枕", "脖子不能转", "颈项僵痛"],
    points: [
      {
        name: "肩井",
        locate: "肩上，前直乳中，大椎穴与肩峰端连线的中点",
      },
      {
        name: "手三里",
        locate: "屈肘90度，曲池穴向手腕方向约2寸，按压明显酸胀处",
      },
      { name: "外劳宫", locate: "手背，与劳宫相对处" },
    ],
    method: "点按肩井、手三里、外劳宫，以酸胀得气为度，配合缓慢转颈。",
    illustrationNote: "参考外治法图例：颈肩点位（肩井等）",
    relatedSystems: ["太阳病系统", "少阳病系统"],
    auxFormulas: ["葛根汤", "桂枝加葛根汤", "小柴胡汤"],
  },
  {
    id: "yaotong",
    title: "腰痛 / 坐骨神经",
    category: "神经肌肉系统",
    indications: ["腰痛", "腰酸", "坐骨神经放射痛"],
    points: [
      { name: "肾俞", locate: "第2腰椎棘突下，旁开1.5寸" },
      { name: "大肠俞", locate: "第4腰椎棘突下，旁开1.5寸" },
      { name: "环跳", locate: "近髋关节臀部深部" },
      { name: "承扶", locate: "大腿后面，臀下横纹中点" },
      { name: "委中", locate: "腘横纹中点" },
    ],
    method: "先点按委中，再取大肠俞、环跳等；虚证勿过度强通，打通关键卡点即可。",
    illustrationNote: "参考背俞穴图（肾俞、大肠俞等）",
    relatedSystems: ["少阴病系统", "太阳病系统"],
    auxFormulas: ["甘草干姜茯苓白术汤", "桂枝加葛根汤"],
  },
  {
    id: "xinxueguan",
    title: "心悸胸痛方向",
    category: "心血管系统",
    indications: ["心悸", "胸痛", "血压偏高不适"],
    points: [
      { name: "内关", locate: "前臂正中，腕横纹上2寸，两肌腱之间" },
      { name: "曲泽", locate: "肘横纹中，肱二头肌腱尺侧缘" },
      { name: "少海", locate: "屈肘，肘横纹内侧端与肱骨内上髁连线中点" },
      { name: "极泉", locate: "腋窝顶点，腋动脉搏动处" },
    ],
    method: "轻柔点按内关为主，曲泽、少海、极泉配合；忌猛力刺激。",
    illustrationNote: "参考上肢内侧穴位图（少海等）",
    relatedSystems: ["少阴病系统", "厥阴病系统"],
    auxFormulas: ["炙甘草汤", "四逆汤类"],
  },
  {
    id: "jianshe",
    title: "腱鞘炎 / 手胀",
    category: "神经肌肉系统",
    indications: ["腱鞘炎", "手胀", "腕部不利"],
    points: [
      { name: "云门", locate: "胸前正中线旁开6寸，锁骨下缘" },
      { name: "中府", locate: "云门下1寸，平第1肋间隙" },
      { name: "臂合阳", locate: "肘横纹下约2寸正中点一带" },
    ],
    method: "点按云门、中府、臂合阳，疏通太阴肺经气血通道。",
    illustrationNote: "参考肺经循行图 + 臂合阳示意",
    relatedSystems: ["太阴病系统"],
    auxFormulas: ["甘草干姜汤", "小青龙汤"],
  },
  {
    id: "wangqiu",
    title: "网球肘",
    category: "神经肌肉系统",
    indications: ["网球肘", "肘外侧痛", "伸腕疼痛"],
    points: [
      { name: "阿是穴", locate: "以痛为腧，痛点即是穴" },
      { name: "曲池", locate: "肘横纹外侧端，屈肘取之" },
      { name: "手三里", locate: "曲池下约2寸" },
      { name: "颈百劳", locate: "大椎旁开约1寸、上约2寸一带" },
      { name: "天井", locate: "屈肘，肘尖直上1寸凹陷" },
    ],
    method: "阿是穴为主，配合曲池、手三里、颈百劳；理法参考「心肺有邪，客于两肘」。",
    illustrationNote: "参考阳明大肠经前臂图 + 颈百劳",
    relatedSystems: ["八虚", "太阴病系统"],
    auxFormulas: ["甘草泻心汤"],
  },
  {
    id: "wushijian",
    title: "五十肩（肩周）",
    category: "神经肌肉系统",
    indications: ["肩周炎", "肩臂不能上举", "肩痛夜甚"],
    points: [
      { name: "阿是穴", locate: "肩周痛点" },
      { name: "肩贞", locate: "腋后纹头上方" },
      { name: "天宗", locate: "肩胛冈中点与肩胛下角连线上1/3与下2/3交点" },
      { name: "肩井", locate: "大椎与肩峰连线中点" },
      { name: "臑俞", locate: "腋后纹头直上，肩胛冈下缘凹陷" },
    ],
    method: "阿是配合天宗、肩贞、肩井、臑俞点按与松解，循序渐进活动肩关节。",
    illustrationNote: "参考肩臂后侧点位图",
    relatedSystems: ["太阳病系统", "少阳病系统"],
    auxFormulas: ["桂枝加葛根汤", "小柴胡汤"],
  },
  {
    id: "huxi",
    title: "感冒咳嗽气喘 / 过敏性鼻炎",
    category: "呼吸系统",
    indications: ["感冒", "咳嗽", "气喘", "过敏性鼻炎"],
    points: [
      { name: "大椎", locate: "第7颈椎棘突下凹陷" },
      { name: "天突", locate: "颈部正中，胸骨上窝中央" },
      { name: "中府", locate: "云门下1寸，旁开6寸" },
      { name: "云门", locate: "锁骨下缘，旁开6寸" },
    ],
    method: "点按/刮痧大椎、天突、中府、云门区域，宣通肺气。",
    illustrationNote: "参考手太阴肺经图（云门、中府）",
    relatedSystems: ["太阳病系统", "少阳病系统", "太阴病系统"],
    auxFormulas: ["小柴胡汤", "小青龙汤", "甘草泻心汤"],
  },
  {
    id: "beitong",
    title: "背痛（膏肓）",
    category: "神经肌肉系统",
    indications: ["背痛", "膏肓区不适"],
    points: [{ name: "膏肓", locate: "第4胸椎棘突下，旁开3寸" }],
    method: "膏肓区点按或刮痧，虚实夹杂者中病即止。",
    illustrationNote: "参考背部俞穴区位",
    relatedSystems: ["少阴病系统", "太阴病系统"],
    auxFormulas: ["肾气丸方向", "理中汤方向"],
  },
  {
    id: "jingzhui",
    title: "颈椎问题（刮痧）",
    category: "神经肌肉系统",
    indications: ["颈椎不适", "落枕进阶", "头晕头痛伴颈紧"],
    points: [],
    meridians: ["督脉", "膀胱经", "胆经", "三焦经"],
    method:
      "沿脖子背后经络循行刮痧：督脉（正中）、膀胱经（旁开）、胆经（侧后绕耳）、三焦经（更外侧），以出痧为度。",
    illustrationNote: "参考颈后四经实拍图例",
    relatedSystems: ["太阳病系统", "少阳病系统"],
    auxFormulas: ["小柴胡汤", "葛根汤"],
  },
  {
    id: "ruxian",
    title: "乳房调理（同侧背痧）",
    category: "妇人 / 外治",
    indications: ["乳腺增生", "结节", "囊肿", "胀痛"],
    points: [
      {
        name: "同侧背部对应区",
        locate:
          "左乳问题拍/刮左侧背部同高度区域；右乳问题拍/刮右侧背部同高度区域；以出痧为度",
      },
    ],
    method:
      "不以猛刺激前胸为主，重点在病灶同侧背部对应带拍痧或刮痧，出痧后观察反应；可配合背俞相关区轻疏。",
    illustrationNote: "前胸示意 ↔ 背部同侧对应带（叠背俞示意图）",
    relatedSystems: ["妇人病体系", "少阳病系统"],
    auxFormulas: ["桂枝茯苓丸", "温经汤", "小柴胡汤"],
  },
];

const NEED_MAP: Record<string, string[]> = {
  颈椎落枕: ["luozhen", "jingzhui"],
  肩周: ["wushijian"],
  腰痛坐骨: ["yaotong"],
  网球肘腱鞘: ["wangqiu", "jianshe"],
  呼吸鼻炎: ["huxi"],
  乳腺: ["ruxian"],
  背痛: ["beitong"],
};

/** Match external protocols from free-text symptoms. */
export function matchExternalByText(query: string, limit = 4): ExternalProtocol[] {
  const q = query.trim().toLowerCase();
  if (!q) return [];

  const keywordMap: { id: string; keys: string[] }[] = [
    { id: "luozhen", keys: ["落枕", "脖子", "转颈", "项强", "neck", "wry"] },
    {
      id: "jingzhui",
      keys: ["颈椎", "落枕", "头晕", "头痛", "目眩", "眩晕", "cervical", "dizzy", "vertigo"],
    },
    { id: "yaotong", keys: ["腰痛", "腰酸", "坐骨", "lumbar", "sciatica", "low back"] },
    { id: "wushijian", keys: ["肩周", "肩痛", "抬臂", "五十肩", "frozen shoulder", "shoulder"] },
    { id: "wangqiu", keys: ["网球肘", "肘外", "肘痛", "tennis elbow"] },
    { id: "jianshe", keys: ["腱鞘", "手胀", "腕", "tenosynovitis"] },
    {
      id: "huxi",
      keys: [
        "咳嗽",
        "气喘",
        "哮喘",
        "鼻炎",
        "流鼻涕",
        "流涕",
        "鼻塞",
        "感冒",
        "恶寒",
        "发热",
        "sneeze",
        "rhinitis",
        "cough",
        "runny",
        "cold",
        "fever",
        "chill",
      ],
    },
    { id: "beitong", keys: ["背痛", "膏肓", "back pain"] },
    { id: "ruxian", keys: ["乳腺", "乳房", "乳胀", "结节", "breast"] },
    {
      id: "xinxueguan",
      keys: ["心悸", "胸痛", "胸闷", "血压", "palpitation", "chest"],
    },
  ];

  const scored: { id: string; score: number }[] = [];
  for (const row of keywordMap) {
    let score = 0;
    for (const k of row.keys) {
      if (q.includes(k.toLowerCase())) score += k.length >= 2 ? 3 : 1;
    }
    if (score > 0) scored.push({ id: row.id, score });
  }
  scored.sort((a, b) => b.score - a.score);
  const ids = [...new Set(scored.map((s) => s.id))].slice(0, limit);
  return EXTERNAL_PROTOCOLS.filter((p) => ids.includes(p.id));
}

export function pickExternal(answers: ConsultAnswers): ExternalProtocol[] {
  // 未勾选外治专项时不推荐外治，直接汤药
  const needs = answers.externalNeeds.filter((n) => n && n !== "暂不需要");
  if (!needs.length) return [];

  const ids = new Set<string>();
  for (const need of needs) {
    for (const id of NEED_MAP[need] || []) ids.add(id);
  }

  const list = EXTERNAL_PROTOCOLS.filter((p) => ids.has(p.id));
  return list.map((p) => {
    if (p.id !== "ruxian" || !answers.breastSide) return p;
    const sideLabel =
      answers.breastSide === "left"
        ? "左侧"
        : answers.breastSide === "right"
          ? "右侧"
          : "双侧";
    return {
      ...p,
      method: `${p.method} 本次选择：${sideLabel}。请重点处理${sideLabel}背部对应区域至出痧。`,
    };
  });
}
