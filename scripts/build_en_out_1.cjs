const fs = require("fs");
const path = require("path");

const root = path.join(__dirname, "..", "data");
const batch = JSON.parse(fs.readFileSync(path.join(root, "_en_batch_1.json"), "utf8"));
const formulas = JSON.parse(fs.readFileSync(path.join(root, "formulas.json"), "utf8"));

const CHAPTER_EN = {
  "卷五 傷暑脈證並治": "Vol. 5: Summerheat-damage pulse patterns and treatment",
  "卷六 辨太陽病脈證並治上":
    "Vol. 6: Differentiating Taiyang disease — pulse patterns and treatment (Part 1)",
  "卷七 辨太陽病脈證並治中":
    "Vol. 7: Differentiating Taiyang disease — pulse patterns and treatment (Part 2)",
};

const SYSTEM_EN = {
  "温热病体系": "Warm-heat disease system",
  "太阳病系统": "Taiyang disease system",
};

const EN = require("./en_out_1_translations.cjs");

const out = {};
for (const row of batch) {
  const id = String(row.id);
  const f = formulas.find((x) => x.id === row.id);
  if (!EN[id]) throw new Error("missing translation " + id);
  out[id] = {
    name: EN[id].name,
    syndrome: EN[id].syndrome,
    composition: EN[id].composition,
    system: SYSTEM_EN[f.system] || f.system,
    chapter: CHAPTER_EN[f.chapter] || f.chapter,
  };
}

const outPath = path.join(root, "_en_out_1.json");
fs.writeFileSync(outPath, JSON.stringify(out, null, 2) + "\n", "utf8");
console.log(outPath, Object.keys(out).length, batch.length);