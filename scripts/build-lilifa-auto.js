const fs = require("fs");

const s2tSrc = fs.readFileSync("src/lib/i18n/s2t.ts", "utf8");
const T2S = {};
for (const m of s2tSrc.matchAll(/"([^"]{1,2})": "([^"]{1,2})"/g)) {
  T2S[m[2]] = m[1];
}
const EXTRA = {
  烏: "乌", 黃: "黄", 頭: "头", 貝: "贝", 澤: "泽", 豬: "猪", 膽: "胆",
  餘: "余", 糧: "粮", 髮: "发", 魚: "鱼", 亂: "乱", 膚: "肤", 連: "连",
  翹: "翘", 訶: "诃", 礬: "矾", 敗: "败", 醬: "酱", 紅: "红", 藍: "蓝",
  麥: "麦", 門: "门", 車: "车", 幾: "几", 穀: "谷", 脈: "脉", 歷: "历",
  齊: "齐", 漿: "浆", 顛: "颠", 滿: "满", 熱: "热", 無: "无", 強: "强",
  項: "项", 嘔: "呕", 飲: "饮", 發: "发", 陽: "阳", 陰: "阴", 證: "证",
  湯: "汤", 藥: "药", 龍: "龙", 濕: "湿", 氣: "气", 實: "实", 虛: "虚",
  寒: "寒", 裡: "里", 裏: "里", 為: "为", 與: "与", 於: "于", 後: "后",
  來: "来", 過: "过", 還: "还", 這: "这", 個: "个",
  朮: "术", 薑: "姜", 棗: "枣", 參: "参", 瀉: "泻", 乾: "干", 濕: "湿",
};
function simp(s) {
  return [...String(s)].map((ch) => EXTRA[ch] || T2S[ch] || ch).join("");
}

const framesSrc = fs.readFileSync("src/lib/lilifa-frames.ts", "utf8");
const handSrc = framesSrc.split("LILIFA_AUTO_FRAMES").join("");
const claimed = new Set();
const tokenRe = /[\u4e00-\u9fff]{2,22}(?:汤|丸|散|饮|煎|丹|酒)/g;
for (const block of handSrc.matchAll(/formulas:\s*\[([\s\S]*?)\]\s*,\s*\n\s*remind:/g)) {
  for (const t of simp(block[1]).match(tokenRe) || []) claimed.add(t);
}
for (const m of framesSrc.matchAll(/preferNames:\s*\[([^\]]+)\]/g)) {
  for (const n of m[1].matchAll(/"([^"]+)"/g)) {
    const name = simp(n[1]);
    claimed.add(name);
    for (const t of name.match(tokenRe) || []) claimed.add(t);
  }
}

const data = JSON.parse(fs.readFileSync("data/formulas.json", "utf8"));
const byName = new Map();
for (const rec of data) {
  const raw = rec.formula_simplified || rec.formula;
  const name = simp(raw);
  if (!byName.has(name)) byName.set(name, []);
  byName.get(name).push(rec);
}

function isJunkName(name) {
  if (!/(汤|丸|散|饮|煎|丹|酒)$/.test(name)) return true;
  if (name.length > 22) return true;
  if (/[者宜此若]/.test(name) && name.length > 12) return true;
  return false;
}

function isComposition(s) {
  const doses = (s.match(/两|枚|升|铢|錢/g) || []).length;
  return doses >= 2 && !s.includes("主之");
}

function isLecture(s) {
  return /我们|下面|相当于|P\d|课堂|第一节/.test(s);
}

const knownNames = new Set([...byName.keys()]);

function isEmbedded(text, index, name) {
  const before = text.slice(Math.max(0, index - 14), index);
  for (let i = 0; i < before.length; i++) {
    const longer = before.slice(i) + name;
    if (longer !== name && knownNames.has(longer)) return true;
  }
  return false;
}

function windowAround(text, name, from = 0) {
  const i = text.indexOf(name, from);
  if (i < 0) return "";
  const back = text.slice(Math.max(0, i - 42), i);
  let start = Math.max(0, i - 42);
  const marks = ["\n", "主之", "。", "也", "者"];
  let bestEnd = -1;
  for (const mark of marks) {
    const at = back.lastIndexOf(mark);
    if (at < 0) continue;
    if ((mark === "者" || mark === "也") && at + mark.length === back.length) continue;
    if (at + mark.length > bestEnd) bestEnd = at + mark.length;
  }
  if (bestEnd >= 0) start = i - back.length + bestEnd;
  let end = text.indexOf("主之", i);
  const between = end >= 0 ? text.slice(i + name.length, end) : "";
  const laterFormula = [...knownNames].some(
    (other) => other !== name && between.includes(other),
  );
  if (end >= 0 && !laterFormula) end += 2;
  else end = Math.min(text.length, i + name.length + 16);
  return text.slice(start, end).replace(/\s+/g, "");
}

function mainFormula(clip) {
  let best = "";
  let bestEnd = -1;
  for (const other of knownNames) {
    const at = clip.lastIndexOf(other);
    if (at < 0) continue;
    const end = at + other.length;
    if (end > bestEnd || (end === bestEnd && other.length > best.length)) {
      best = other;
      bestEnd = end;
    }
  }
  return best;
}

function bestClause(name) {
  const hits = [];
  for (const rec of data) {
    const fields = [rec.syndrome_simplified, rec.syndrome_classical];
    for (const field of fields) {
      if (typeof field !== "string" || !simp(field).includes(name)) continue;
      const text = simp(field);
      for (const part of text.split(/\n+/)) {
        let from = 0;
        while (from < part.length) {
          const at = part.indexOf(name, from);
          if (at < 0) break;
          from = at + name.length;
          if (isEmbedded(part, at, name)) continue;
          const clip = windowAround(part, name, at);
          if (!clip || isLecture(clip) || isComposition(clip)) continue;
        if (clip.length < name.length + 2) continue;
        if ([...knownNames].some((other) => other.length > name.length && other.includes(name) && clip.includes(other))) continue;
        let score = 0;
          if (mainFormula(clip) === name) score += 40;
          if (clip.includes(name + "主之") || clip.includes("宜" + name) || clip.includes(name + "与之")) score += 30;
          if (clip.includes("主之")) score += 10;
          if (clip.length >= 12 && clip.length <= 90) score += 15;
          if (clip.length > 120) score -= 20;
          hits.push({ clip, score });
        }
      }
    }
  }
  hits.sort((a, b) => b.score - a.score || b.clip.length - a.clip.length);
  return hits[0]?.clip || "";
}

function punctuate(s) {
  return s
    .replace(/主之/g, "主之。")
    .replace(/。+/g, "。")
    .replace(/。$/g, "。")
    .replace(/([^。])(若)/g, "$1。$2");
}

const REMIND = "以上为理法主方方向；实际仍需合脉症与虚实再定剂量加减。";
const frames = [];
let withClause = 0;
const samples = [];

for (const name of byName.keys()) {
  if (isJunkName(name) || claimed.has(name)) continue;
  const clause = bestClause(name);
  if (clause) withClause += 1;
  const signs = clause ? punctuate(clause) : "见查方页该方条文。";
  const overview = clause
    ? `桂林古本以${name}为主：${punctuate(clause)}`
    : `${name}见于桂林古本。用这一张时，以查方页的本条脉证为准，不与他方混套。`;
  const id = "fx-" + frames.length;
  frames.push({
    id,
    keys: [name],
    zh: {
      id,
      topic: name,
      overview,
      core: "以本条为主方。条文里若写了「不差」「亦主之」「宜某方」，是进退，不是同时都当主方。",
      directions: [
        {
          title: "本条正局",
          mechanism: "古本即以此方为主。",
          signs,
          formula: name,
        },
      ],
      triage: [{ when: clause ? punctuate(clause).slice(0, 36) : "对上本条脉证", then: name }],
      formulas: [{ when: "本条", formula: name }],
      remind: REMIND,
      preferNames: [name],
    },
  });
  if (samples.length < 12) samples.push({ name, clause: clause.slice(0, 80) });
}

function esc(s) {
  return s.replace(/\\/g, "\\\\").replace(/"/g, '\\"');
}

let out = `/* Generated from formulas.json. Each entry is the Guilin-text lead for a formula that has no hand-written frame. */\n`;
out += `export const LILIFA_AUTO_FRAMES = [\n`;
for (const frame of frames) {
  const z = frame.zh;
  out += `  {\n`;
  out += `    id: "${esc(frame.id)}",\n`;
  out += `    keys: ["${esc(frame.keys[0])}"],\n`;
  out += `    zh: {\n`;
  out += `      id: "${esc(z.id)}", topic: "${esc(z.topic)}",\n`;
  out += `      overview: "${esc(z.overview)}",\n`;
  out += `      core: "${esc(z.core)}",\n`;
  out += `      directions: [{ title: "${esc(z.directions[0].title)}", mechanism: "${esc(z.directions[0].mechanism)}", signs: "${esc(z.directions[0].signs)}", formula: "${esc(z.directions[0].formula)}" }],\n`;
  out += `      triage: [{ when: "${esc(z.triage[0].when)}", then: "${esc(z.triage[0].then)}" }],\n`;
  out += `      formulas: [{ when: "本条", formula: "${esc(z.formulas[0].formula)}" }],\n`;
  out += `      remind: "${esc(z.remind)}",\n`;
  out += `      preferNames: ["${esc(z.preferNames[0])}"],\n`;
  out += `    },\n`;
  out += `    en: {\n`;
  out += `      id: "${esc(z.id)}", topic: "${esc(z.topic)}",\n`;
  out += `      overview: "Classical lead for ${esc(z.topic)} in the Guilin text.",\n`;
  out += `      core: "Use this formula for the clause that names it. A second formula in the same clause is the next step, not a second prescription at the same time.",\n`;
  out += `      directions: [{ title: "${esc(z.directions[0].title)}", mechanism: "${esc(z.directions[0].mechanism)}", signs: "${esc(z.directions[0].signs)}", formula: "${esc(z.directions[0].formula)}" }],\n`;
  out += `      triage: [{ when: "${esc(z.triage[0].when)}", then: "${esc(z.triage[0].then)}" }],\n`;
  out += `      formulas: [{ when: "本条", formula: "${esc(z.formulas[0].formula)}" }],\n`;
  out += `      remind: "Directional leads only; refine with pulse and accompanying signs.",\n`;
  out += `      preferNames: ["${esc(z.preferNames[0])}"],\n`;
  out += `    },\n`;
  out += `  },\n`;
}
out += `];\n`;

fs.writeFileSync("src/lib/lilifa-auto.ts", out);
console.log("frames", frames.length, "withClause", withClause, "claimed", claimed.size);
for (const want of ["葛根汤", "栀子豉汤", "半夏泻心汤", "茵陈蒿汤", "吴茱萸汤", "芍药甘草汤", "猪苓汤", "大柴胡汤", "白头翁汤", "四逆汤", "白虎汤", "小建中汤", "桂枝汤"]) {
  const hit = frames.find((f) => f.zh.topic === want);
  console.log((hit ? "AUTO" : "SKIP") + " " + want + " | " + (hit ? hit.zh.overview.slice(0, 70) : "claimed-or-junk"));
}
