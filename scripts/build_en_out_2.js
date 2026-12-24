const fs = require("fs");
const path = require("path");
const { translateComposition } = require("./translate_composition_en");

const root = path.join(__dirname, "..", "data");
const batch = JSON.parse(fs.readFileSync(path.join(root, "_en_batch_2.json"), "utf8"));
const formulas = JSON.parse(fs.readFileSync(path.join(root, "formulas.json"), "utf8"));
const syndromes = JSON.parse(
  fs.readFileSync(path.join(root, "_en_batch_2_syndromes_en.json"), "utf8"),
);

const SYSTEM_EN = {
  太阳病系统: "Taiyang system",
  阳明病系统: "Yangming system",
  少阳病系统: "Shaoyang system",
  太阴病系统: "Taiyin system",
};

const CHAPTER_EN = {
  "卷七 辨太陽病脈證並治中": "Vol. 7 Taiyang pulse & treatment II",
  "卷八 辨太陽病脈證並治下": "Vol. 8 Taiyang pulse & treatment III",
  "卷九 辨陽明病脈證並治": "Vol. 9 Yangming pulse & treatment",
  "卷十 辨少陽病脈證並治": "Vol. 10 Shaoyang pulse & treatment",
  辨太陰病脈證並治: "Taiyin pulse & treatment",
};

const NAME_EN = {
  141: "Guizhi Gancao Longgu Muli Tang",
  142: "Dihuang Tang",
  143: "Dihuang Wan",
  144: "Wuzhuyu Tang",
  145: "Guizhi Danggui Mudan Taoren Zhishi Tang",
  146: "Lianqiao Ejiao Banxia Chixiaodou Tang",
  147: "Huanglian Ejiao Banxia Taoren Fuling Tang",
  148: "Baihe Beimu Fuling Jiegeng Tang",
  149: "Tingli Gualou Jiegeng Mudan Tang",
  150: "Baizhu Zhishi Taoren Ganjiang Tang",
  151: "Dahuang Houpu Zhishi Banxia Gancao Tang",
  152: "Fuling Guizhi Gancao Dazao Tang",
  153: "Guizhi Fuling Zhishi Shaoyao Gancao Tang",
  154: "Daxianxiong Wan",
  155: "Daxianxiong Tang",
  156: "Wuling San",
  157: "Da Chaihu Tang",
  158: "Xiao Xianxiong Tang",
  159: "Wen'e San",
  160: "Chaihu Guizhi Tang",
  161: "Chaihu Guizhi Ganjiang Tang",
  162: "Banxia Xiexin Tang",
  163: "Xiao Qinglong Tang",
  164: "Shi Zao Tang",
  165: "Dahuang Huanglian Huangqin Xiexin Tang",
  166: "Fuzi Xiexin Tang",
  167: "Shengjiang Xiexin Tang",
  168: "Gancao Xiexin Tang",
  169: "Chishizhi Yuyuliang Tang",
  170: "Xuanfu Daizhe Tang",
  171: "Guizhi Renshen Tang",
  172: "Guadi San",
  173: "Baihu Jia Renshen Tang",
  174: "Huangqin Tang",
  175: "Huangqin Jia Banxia Shengjiang Tang",
  176: "Huanglian Tang",
  177: "Baihu Tang",
  178: "Zhi Gancao Tang",
  179: "Tiao Wei Chengqi Tang",
  180: "Da Chengqi Tang",
  181: "Xiao Chengqi Tang",
  182: "Baihu Tang",
  183: "Gegen Huanglian Huangqin Gancao Tang",
  184: "Zhizi Chi Tang",
  185: "Baihu Jia Renshen Tang",
  186: "Zhuling Tang",
  187: "Sini Tang",
  188: "Baimi Jian",
  189: "Yinchen Hao Tang",
  190: "Wuzhuyu Tang",
  191: "Xiao Banxia Tang",
  192: "Wuling San",
  193: "Maziren Wan",
  194: "Zhizi Baipi Tang",
  195: "Mahuang Lianqiao Chixiaodou Tang",
  196: "Zhizi Dahuang Tang",
  197: "Zhugao Fajian",
  198: "Dahuang Xiaoshi Tang",
  199: "Guizhi Jia Huangqi Tang",
  200: "Xiao Jianzhong Tang",
  201: "Lizhong Tang",
  202: "Houpu Qi Wu Tang",
  203: "Fuzi Jingmi Tang",
  204: "Dajianzhong Tang",
  205: "Dahuang Fuzi Xixin Tang",
  206: "Guadi San",
  207: "Chaihu Shaoyao Zhishi Gancao Tang",
  208: "Guizhi Jia Shaoyao Tang",
  209: "Guizhi Jia Dahuang Tang",
  210: "Baizhu Zhishi Ganjiang Baimi Tang",
};

const out = {};
for (const entry of batch) {
  const id = entry.id;
  const meta = formulas.find((f) => f.id === id);
  const syndrome = syndromes[String(id)];
  if (!syndrome) {
    console.error("Missing syndrome for", id);
    process.exit(1);
  }
  out[String(id)] = {
    name: NAME_EN[id],
    syndrome,
    composition: translateComposition(entry.composition),
    system: SYSTEM_EN[meta.system],
    chapter: CHAPTER_EN[meta.chapter],
  };
}

const outPath = path.join(root, "_en_out_2.json");
fs.writeFileSync(outPath, JSON.stringify(out, null, 2) + "\n", "utf8");
console.log("Wrote", outPath, Object.keys(out).length);