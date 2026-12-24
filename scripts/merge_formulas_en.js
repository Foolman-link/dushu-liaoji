const fs = require("fs");
const path = require("path");

const root = path.join(__dirname, "..", "data");
const merged = {};
let files = 0;
for (let i = 0; i < 6; i++) {
  const p = path.join(root, `_en_out_${i}.json`);
  if (!fs.existsSync(p)) {
    console.error("missing", p);
    continue;
  }
  const part = JSON.parse(fs.readFileSync(p, "utf8"));
  Object.assign(merged, part);
  files += 1;
  console.log("merged", p, Object.keys(part).length);
}

const out = path.join(root, "formulas_en.json");
fs.writeFileSync(out, JSON.stringify(merged, null, 2), "utf8");
console.log("wrote", out, "total", Object.keys(merged).length, "from", files, "files");
