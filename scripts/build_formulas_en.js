/**
 * Build data/formulas_en.json for EN mode display.
 * Prefer clinical indication lines; translate with TCM glossaries + pinyin names.
 */
const fs = require("fs");
const path = require("path");
const { pinyin } = require("pinyin-pro");

const root = path.join(__dirname, "..");
const formulas = require(path.join(root, "data", "formulas.json"));

const HERBS = {
  麻黄: "Mahuang (Ephedra)",
  桂枝: "Guizhi (Cinnamon twig)",
  甘草: "Gancao (Licorice)",
  杏仁: "Xingren (Apricot kernel)",
  知母: "Zhimu",
  石膏: "Shigao (Gypsum)",
  粳米: "Jingmi (non-glutinous rice)",
  大黄: "Dahuang (Rhubarb)",
  厚朴: "Houpo (Magnolia bark)",
  枳实: "Zhishi (Immature bitter orange)",
  芒硝: "Mangxiao (Mirabilite)",
  柴胡: "Chaihu (Bupleurum)",
  黄芩: "Huangqin (Scutellaria)",
  人参: "Renshen (Ginseng)",
  生姜: "Shengjiang (Fresh ginger)",
  大枣: "Dazao (Jujube)",
  半夏: "Banxia (Pinellia)",
  芍药: "Shaoyao (Peony)",
  茯苓: "Fuling (Poria)",
  白术: "Baizhu (Atractylodes)",
  附子: "Fuzi (Aconite)",
  细辛: "Xixin (Asarum)",
  黄连: "Huanglian (Coptis)",
  当归: "Danggui (Angelica)",
  黄柏: "Huangbai (Phellodendron)",
  乌梅: "Wumei (Mume)",
  瓜蒌根: "Gualougen (Trichosanthes root)",
  牡丹: "Mudan (Moutan)",
  牡丹皮: "Mudanpi (Moutan bark)",
  地黄: "Dihuang (Rehmannia)",
  阿胶: "Ejiao (Ass-hide gelatin)",
  栀子: "Zhizi (Gardenia)",
  猪苓: "Zhuling (Polyporus)",
  泽泻: "Zexie (Alisma)",
  猪胆汁: "Pig bile",
  吴茱萸: "Wuzhuyu (Evodia)",
  干姜: "Ganjiang (Dried ginger)",
  蜀椒: "Shujiao (Sichuan pepper)",
  桔梗: "Jiegeng (Platycodon)",
  葛根: "Gegen (Pueraria)",
  升麻: "Shengma (Cimicifuga)",
  鳖甲: "Biejia (Turtle shell)",
  牡蛎: "Muli (Oyster shell)",
  龙骨: "Longgu (Dragon bone)",
  牡礪: "Muli (Oyster shell)",
  五味子: "Wuweizi (Schisandra)",
  麦门冬: "Maimendong (Ophiopogon)",
  麦冬: "Maidong (Ophiopogon)",
  天花粉: "Tianhuafen (Trichosanthes root)",
  栝楼根: "Gualougen (Trichosanthes root)",
  瓜蒌: "Gualou (Trichosanthes)",
  薤白: "Xiebai (Long-stamen onion)",
  白酒: "Baijiu (clear liquor)",
  通草: "Tongcao",
  滑石: "Huashi (Talcum)",
  茵陈: "Yinchen (Virgate wormwood)",
  茵陈蒿: "Yinchenhao",
  栀子豉: "Zhizi-Douchi",
  香豉: "Xiangchi (Fermented soybean)",
  豆豉: "Douchi (Fermented soybean)",
  葱白: "Congbai (Scallion white)",
  淡豆豉: "Dandouchi",
  桃仁: "Taoren (Peach kernel)",
  红花: "Honghua (Carthamus)",
  水蛭: "Shuizhi (Leech)",
  虻虫: "Mengchong",
  蠐螬: "Qicao",
  硝石: "Xiaoshi",
  矾石: "Fanshi",
  禹余粮: "Yuyuliang",
  赤石脂: "Chishizhi",
  白石脂: "Baishizhi",
  黄土: "Yellow earth",
  蜂蜜: "Honey",
  胶饴: "Jiaoyi (maltose)",
  饴糖: "Yitang (maltose)",
  鸡子黄: "Egg yolk",
  鸡子: "Egg",
  羊胆: "Sheep bile",
  文蛤: "Wenge (Meretrix)",
  海藻: "Haizao (Seaweed)",
  昆布: "Kunbu (Kelp)",
  连翘: "Lianqiao (Forsythia)",
  射干: "Shegan (Belamcanda)",
  紫菀: "Ziwan (Aster)",
  款冬花: "Kuandonghua (Coltsfoot)",
  百合: "Baihe (Lily bulb)",
  滑石: "Huashi (Talcum)",
  通草: "Tongcao",
  瞿麦: "Qumai (Dianthus)",
  萆薢: "Bixie",
  薏苡仁: "Yiyiren (Coix)",
  防己: "Fangji",
  黄芪: "Huangqi (Astragalus)",
  黄耆: "Huangqi (Astragalus)",
  白芍: "Baishao (White peony)",
  赤芍: "Chishao (Red peony)",
  川芎: "Chuanxiong",
  生地: "Shengdi (Raw rehmannia)",
  熟地: "Shudi (Prepared rehmannia)",
  玄参: "Xuanshen",
  丹皮: "Danpi (Moutan)",
  竹叶: "Zhuye (Bamboo leaf)",
  竹茹: "Zhuru",
  橘皮: "Jupi (Tangerine peel)",
  陈皮: "Chenpi",
  枳壳: "Zhiqiao",
  木通: "Mutong",
  车前子: "Cheqianzi",
  葶苈子: "Tinglizi",
  桑白皮: "Sangbaipi",
  旋覆花: "Xuanfuhua",
  代赭石: "Daizheshi",
  花椒: "Huajiao",
  胡椒: "Hujiao",
  肉桂: "Rougui (Cinnamon bark)",
  桂心: "Guixin",
  炮附子: "Pao Fuzi (blast-fried aconite)",
  生附子: "Sheng Fuzi (raw aconite)",
};

const PHRASES = [
  ["伤寒", "cold-damage"],
  ["中风", "wind-strike"],
  ["发热", "fever"],
  ["恶寒", "aversion to cold"],
  ["恶风", "aversion to wind"],
  ["无汗", "no sweating"],
  ["自汗", "spontaneous sweating"],
  ["盗汗", "night sweats"],
  ["头痛", "headache"],
  ["头項强痛", "stiff painful occiput"],
  ["头项强痛", "stiff painful occiput"],
  ["项背强", "stiff nape and back"],
  ["身痛", "body pain"],
  ["腰痛", "low-back pain"],
  ["骨节疼痛", "joint pain"],
  ["口苦", "bitter taste"],
  ["咽干", "dry throat"],
  ["口渴", "thirst"],
  ["大渴", "intense thirst"],
  ["心烦", "vexation"],
  ["烦躁", "vexation and restlessness"],
  ["往来寒热", "alternating chills and fever"],
  ["寒热", "chills and fever"],
  ["胸胁苦满", "distention and fullness in chest and flanks"],
  ["胸胁满", "chest and flank fullness"],
  ["心下痞", "epigastric stuffiness"],
  ["心下满", "epigastric fullness"],
  ["腹满", "abdominal fullness"],
  ["腹痛", "abdominal pain"],
  ["下利", "diarrhea"],
  ["大便硬", "hard stool"],
  ["不大便", "no bowel movement"],
  ["便秘", "constipation"],
  ["小便不利", "difficult urination"],
  ["小便难", "difficult urination"],
  ["脉浮", "floating pulse"],
  ["脉沉", "sunken pulse"],
  ["脉弦", "wiry pulse"],
  ["脉数", "rapid pulse"],
  ["脉细", "thready pulse"],
  ["脉大", "large pulse"],
  ["太阳", "Taiyang"],
  ["阳明", "Yangming"],
  ["少阳", "Shaoyang"],
  ["太阴", "Taiyin"],
  ["少阴", "Shaoyin"],
  ["厥阴", "Jueyin"],
  ["主之", "governs this"],
  ["宜", "indicated for "],
  ["名曰", "named "],
  ["其人", "the person"],
  ["若", "if "],
  ["则", ", then "],
  ["甚则", "; in severe cases "],
  ["不差", "if not improved"],
  ["传经", "channel transmission"],
  ["傳经", "channel transmission"],
  ["两感", "dual contraction"],
  ["温病", "warm disease"],
  ["春温", "spring warm disease"],
  ["秋温", "autumn warm disease"],
  ["冬温", "winter warm disease"],
  ["风温", "wind-warmth"],
  ["湿温", "damp-warmth"],
  ["目眩", "dizziness / blurred vision"],
  ["耳聋", "deafness"],
  ["囊缩", "scrotal contraction"],
  ["手足厥冷", "reversal cold of hands and feet"],
  ["手足拘急", "contracture of hands and feet"],
  ["讝语", "delirious speech"],
  ["谵语", "delirious speech"],
  ["面赤", "red face"],
  ["唇焦", "parched lips"],
  ["舌燥", "dry tongue"],
  ["舌赤", "red tongue"],
  ["咽中痛", "pain in the throat"],
  ["咽中干痛", "dry painful throat"],
  ["便膿血", "pus and blood in stool"],
  ["便脓血", "pus and blood in stool"],
  ["呕逆", "vomiting and counterflow"],
  ["干呕", "dry retching"],
  ["吐蛔", "vomiting roundworms"],
  ["吐蚘", "vomiting roundworms"],
  ["水浆不入", "unable to take fluids"],
  ["夜半", "at midnight"],
  ["上寸口", "appearing in the cun pulse"],
  ["温邪干心", "warm pathogen attacking the heart"],
];

const PREP = [
  ["去节", "nodes removed"],
  ["去節", "nodes removed"],
  ["去皮", "peel removed"],
  ["去皮尖", "skin and tips removed"],
  ["炙", "honey-fried"],
  ["炮", "blast-fried"],
  ["洗", "washed"],
  ["切", "sliced"],
  ["擘", "broken open"],
  ["碎", "crushed"],
  ["碎棉裹", "crushed, wrapped in cotton"],
  ["酒洗", "wine-washed"],
  ["破八片", "broken into 8 pieces"],
];

function titleCasePinyin(name) {
  const py = pinyin(name, { toneType: "none", type: "array" });
  // Group as Guizhi Tang style: capitalize each syllable group roughly by joining
  const s = py
    .map((w) => (w ? w[0].toUpperCase() + w.slice(1) : ""))
    .join("");
  return s
    .replace(/Tang$/, " Tang")
    .replace(/San$/, " San")
    .replace(/Wan$/, " Wan")
    .replace(/San$/, " San")
    .replace(/Jia /, " plus ")
    .trim();
}

function betterFormulaName(cn) {
  // Prefer readable spaced pinyin
  const py = pinyin(cn, { toneType: "none", type: "array" });
  let parts = [];
  let buf = "";
  for (const syl of py) {
    buf += syl;
  }
  // Split known endings
  let raw = py.map((s) => s[0].toUpperCase() + s.slice(1)).join(" ");
  raw = raw
    .replace(/\s+/g, " ")
    .replace(/ Tang$/, " Tang")
    .replace(/\bTang\b/i, "Tang");
  // Common: keep "Tang/San/Wan" as separate
  raw = raw.replace(/\s(Tang|San|Wan)$/i, (_, x) => " " + x[0].toUpperCase() + x.slice(1).toLowerCase());
  // Fix Jia
  raw = raw.replace(/\bJia\b/g, "Jia");
  return raw.replace(/\s+/g, " ").trim();
}

function extractIndication(text) {
  if (!text) return "";
  const lines = text.split(/\n+/).map((l) => l.trim()).filter(Boolean);
  // Prefer lines with clinical markers
  const scored = lines.map((l) => {
    let score = 0;
    if (/主之|宜.+汤|宜.+湯|名曰|脉|發热|发热|恶寒|往来|口苦|头痛|下利/.test(l))
      score += 5;
    if (/两|升|枚|去滓|煮取/.test(l)) score -= 3; // looks like composition
    if (l.length < 12) score -= 1;
    return { l, score };
  });
  scored.sort((a, b) => b.score - a.score);
  const best = scored.filter((x) => x.score > 0).map((x) => x.l);
  if (best.length) return best.slice(0, 3).join(" ");
  // fallback: last non-prep line
  for (let i = lines.length - 1; i >= 0; i--) {
    if (!/煮取|去滓|右\d|以水/.test(lines[i])) return lines[i];
  }
  return lines[lines.length - 1] || text;
}

function translateSyndrome(cn) {
  let s = extractIndication(cn);
  // Longer phrase first
  const phrases = [...PHRASES].sort((a, b) => b[0].length - a[0].length);
  for (const [zh, en] of phrases) {
    s = s.split(zh).join(en);
  }
  // Remaining CJK -> keep with light note if many remain
  const left = (s.match(/[\u4e00-\u9fff]/g) || []).join("");
  if (left.length > 8) {
    // pinyin remaining chunks
    s = s.replace(/[\u4e00-\u9fff]+/g, (m) =>
      pinyin(m, { toneType: "none", type: "array" })
        .map((w) => w)
        .join(""),
    );
  }
  return s.replace(/\s+/g, " ").trim();
}

function translateHerbChunk(chunk) {
  let s = chunk;
  const herbs = Object.keys(HERBS).sort((a, b) => b.length - a.length);
  for (const h of herbs) {
    if (s.includes(h)) s = s.split(h).join(HERBS[h]);
  }
  for (const [zh, en] of PREP) {
    s = s.split(zh).join(en);
  }
  s = s
    .replace(/两/g, " liang")
    .replace(/兩/g, " liang")
    .replace(/升/g, " sheng")
    .replace(/合/g, " ge")
    .replace(/枚/g, " pieces")
    .replace(/斤/g, " jin")
    .replace(/钱/g, " qian")
    .replace(/分/g, " fen")
    .replace(/斗/g, " dou")
    .replace(/大者/g, "large")
    .replace(/一枚/g, "1 piece");
  // leftover hanzi -> pinyin
  s = s.replace(/[\u4e00-\u9fff]+/g, (m) =>
    pinyin(m, { toneType: "none", type: "array" }).join(""),
  );
  return s.replace(/\s+/g, " ").trim();
}

function translateComposition(arr) {
  return (arr || []).map(translateHerbChunk);
}

const SYSTEM_EN = {
  "其他/总论": "General / other",
  温热病体系: "Warm-heat disease system",
  太阳病系统: "Taiyang system",
  阳明病系统: "Yangming system",
  少阳病系统: "Shaoyang system",
  太阴病系统: "Taiyin system",
  少阴病系统: "Shaoyin system",
  厥阴病系统: "Jueyin system",
  霍乱病体系: "Huo-luan system",
  百合狐惑阴阳毒体系: "Baihe / Hu-huo / Yin-yang toxin system",
  疟病: "Malaria-like disease",
  虚劳病: "Deficiency taxation",
  咳嗽水饮病体系: "Cough and water-rheum system",
  瘀血病: "Blood stasis disease",
  "脏结/胸痹": "Zang-jie / chest bi",
  妇人病体系: "Women’s disease system",
};

const CHAPTER_EN = {
  傷寒例: "Shanghan examples",
  "卷四 溫病脈證並治": "Vol. 4 Warm disease pulse & treatment",
  "卷五 傷暑脈證並治": "Vol. 5 Summerheat pulse & treatment",
  "卷六 辨太陽病脈證並治上": "Vol. 6 Taiyang pulse & treatment I",
  "卷七 辨太陽病脈證並治中": "Vol. 7 Taiyang pulse & treatment II",
  "卷八 辨太陽病脈證並治下": "Vol. 8 Taiyang pulse & treatment III",
  "卷九 辨陽明病脈證並治": "Vol. 9 Yangming pulse & treatment",
  "卷十 辨少陽病脈證並治": "Vol. 10 Shaoyang pulse & treatment",
  辨太陰病脈證並治: "Taiyin pulse & treatment",
  "卷十一 辨少陰病脈證並治": "Vol. 11 Shaoyin pulse & treatment",
  辨厥陰病脈證並治: "Jueyin pulse & treatment",
  "卷十二 辨霍亂吐利病脈證並治": "Vol. 12 Huo-luan vomiting & diarrhea",
  辨痙陰陽易差後病脈證並治: "Spasm / yin-yang exchange / after recovery",
  "卷十三 辨百合狐惑陰陽毒病脈證並治":
    "Vol. 13 Baihe, Hu-huo, Yin-yang toxin",
  辨瘧病脈證並治: "Malaria-like disease pulse & treatment",
  辨血痹虚劳病脉证并治: "Blood bi & deficiency taxation",
  "卷十四 辨咳嗽水飲黃汗歷節病脈證並治":
    "Vol. 14 Cough, water-rheum, yellow sweat, joint disease",
  "卷十五 辨瘀血吐衄下血瘡癰病脈證並治":
    "Vol. 15 Blood stasis, bleeding, sores & abscess",
  辨胸痹病脉证并治: "Chest bi pulse & treatment",
  "卷十六 辨婦人各病脈證並治": "Vol. 16 Women’s diseases",
};

const out = {};
for (const f of formulas) {
  const id = String(f.id);
  out[id] = {
    name: betterFormulaName(f.formula_simplified || f.formula),
    syndrome: translateSyndrome(f.syndrome_simplified || f.syndrome_classical || ""),
    composition: translateComposition(
      f.composition_simplified || f.composition || [],
    ),
    system: SYSTEM_EN[f.system] || f.system,
    chapter: CHAPTER_EN[f.chapter] || f.chapter || "",
  };
}

const dest = path.join(root, "data", "formulas_en.json");
fs.writeFileSync(dest, JSON.stringify(out, null, 2), "utf8");
console.log("wrote", dest, Object.keys(out).length);
console.log("sample", JSON.stringify(out["6"], null, 2));
console.log("sample", JSON.stringify(out["15"], null, 2));
