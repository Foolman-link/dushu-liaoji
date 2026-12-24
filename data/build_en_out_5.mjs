import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const batch = JSON.parse(fs.readFileSync(path.join(__dirname, "_en_batch_5.json"), "utf8"));
const formulas = JSON.parse(fs.readFileSync(path.join(__dirname, "formulas.json"), "utf8"));
const byId = Object.fromEntries(formulas.map((f) => [f.id, f]));

const CH14 =
  "Vol. 14: Differentiation of cough, fluid retention, yellow sweat, and painful joint blockage";
const CH15 =
  "Vol. 15: Differentiation of blood stasis, hematemesis, epistaxis, bleeding, sores, and abscesses";
const CH_XB = "Differentiation of chest bind (xiongbi) patterns";
const CH16 = "Vol. 16: Differentiation of women's disorders";

const SYS_COUGH = "Cough and fluid-retention disorders";
const SYS_BLOOD = "Blood stasis disorders";
const SYS_CHEST = "Chest bind (xiongbi) and visceral binding";
const SYS_WOMEN = "Women's disorders";

function meta(id) {
  if (id <= 358) return { system: SYS_COUGH, chapter: CH14 };
  if (id <= 369) return { system: SYS_BLOOD, chapter: CH15 };
  if (id <= 381) return { system: SYS_CHEST, chapter: CH_XB };
  return { system: SYS_WOMEN, chapter: CH16 };
}

function syndromeSource(id, batchSyn) {
  const f = byId[id];
  const full = f?.syndrome_simplified || batchSyn;
  if (
    batchSyn.includes("右三味") ||
    batchSyn.includes("右五味") ||
    batchSyn.includes("右六味") ||
    batchSyn.includes("右七味") ||
    batchSyn.includes("右九味") ||
    (batchSyn.includes("一两") && batchSyn.includes("切") && !batchSyn.includes("主之"))
  ) {
    return full;
  }
  return batchSyn.length > full.length * 0.5 ? batchSyn : full;
}

const NAMES = {
  351: "Guizhi Jia Huangqi Tang",
  352: "Guizhi Shaoyao Zhimu Gancao Tang",
  353: "Wutou Mahuang Huangqi Shaoyao Gancao Tang",
  354: "Guizhi Gancao Mahuang Shengjiang Dazao Xixin Fuzi Tang",
  355: "Zhishi Baizhu Tang",
  356: "Gualou Qumai Shanyao Wan",
  357: "Huashi Luanfa Baiyu San",
  358: "Fuling Baizhu Rongyan Tang",
  359: "Xia Yuxue Tang",
  360: "Jiegeng Tang",
  361: "Baiye Tang",
  362: "Huangtu Tang",
  363: "Xiexin Tang",
  364: "Chidou Danggui San",
  365: "Wangbuliuxing San",
  366: "Pai Nong San",
  367: "Pai Nong Tang",
  368: "Yiyi Fuzi Baijiang San",
  369: "Dahuang Mudan Tang",
  370: "Gualou Xiebai Baijiu Tang",
  371: "Gualou Xiebai Banxia Tang",
  372: "Zhishi Xiebai Guizhi Houpu Gualou Tang",
  373: "Guizhi Renshen Tang",
  374: "Fuling Xingren Gancao Tang",
  375: "Jupi Zhishi Shengjiang Tang",
  376: "Yiyi Fuzi San",
  377: "Guizhi Shengjiang Zhishi Tang",
  378: "Wutou Chishizhi Wan",
  379: "Xuanfuhua Tang",
  380: "Banxia Mahuang Wan",
  381: "Jiutong Wan",
  382: "Guizhi Tang",
  383: "Guizhi Fuling Wan",
  384: "Fuzi Tang",
  385: "Jiao Ai Tang",
  386: "Danggui Shaoyao San",
  387: "Ganjiang Renshen Banxia Wan",
  388: "Danggui Beimu Kushen Wan",
  389: "Kuizi Fuling San",
  390: "Danggui San",
  391: "Baizhu San",
  392: "Xiao Chaihu Tang",
  393: "Da Chengqi Tang",
  394: "Danggui Shengjiang Yangrou Tang",
  395: "Zhishi Shaoyao San",
  396: "Xia Yuxue Tang",
  397: "Zhuye Tang",
  398: "Zhupi Da Wan",
  399: "Baitouweng Jia Gancao Ejiao Tang",
  400: "Banxia Houpu Fuling Shengjiang Tang",
  401: "Gancao Xiaomai Dazao Tang",
  402: "Jiegeng Gancao Fuling Zexie Tang",
  403: "Xiexin Tang",
  404: "Wenjing Tang",
  405: "Wangguagen San",
  406: "Xuanfuhua Tang",
  407: "Huangqi Danggui Tang",
  408: "Jiao Jiang Tang",
  409: "Dahuang Ganxian Ejiao Tang",
  410: "Didang Tang",
  411: "Fanshi Wan",
  412: "Honglanhua Jiu",
  413: "Xiao Jianzhong Tang",
  414: "Shenqi Wan",
  415: "Shechuangzi San",
  416: "Langya Tang",
  417: "Zhugao Fa Jian",
};

const SYNDROME_EN = {
  351:
    "In yellow sweat disease, both shanks are spontaneously cold. If there is fever, this belongs to painful joint blockage (lijié). After eating one sweats; in the evening there is often thief sweating—this is heat in nutritive qi. If after sweating one again develops fever, over time the skin will inevitably show armor-like scaling (jiacuo). If fever never stops, over time malignant sores will form. If the body is heavy and briefly lightens after sweating, over time twitching will occur (pupupu)—then chest pain. Sweating is from the waist up but not below; the lumbar and thigh regions are slack and painful as if something were trapped in the skin. When severe, one cannot eat; the body is painful and heavy, with restlessness and vexation, and urination is difficult—this is yellow sweat. Guizhi Jia Huangqi Tang governs.",
  352:
    "Pain in all limb joints, the body emaciated and weak, feet swollen as if peeled off, dizziness, shortness of breath, and a constant slight urge to vomit—Guizhi Shaoyao Zhimu Gancao Tang governs.",
  353:
    "In painful joint blockage, joint pain with inability to flex or extend; the pulse is deep and weak—Wutou Mahuang Huangqi Shaoyao Gancao Tang governs.",
  354:
    "Qi binding (qi fen): hardness below the heart large as a plate, the edge like a spinning cup—Guizhi Gancao Mahuang Shengjiang Dazao Xixin Fuzi Tang governs.",
  355:
    "Fluid retention: hardness below the heart large as a plate, the edge like a spinning cup—Zhishi Baizhu Tang governs.",
  356:
    "Urination difficult; the person has water qi; if there is thirst—Gualou Qumai Shanyao Wan governs.",
  357:
    "Urination difficult; the person has water qi in the blood aspect—Huashi Luanfa Baiyu San governs. Fuling Baizhu Rongyan Tang also governs.",
  358:
    "Urination difficult; the person has water qi in the blood aspect—Huashi Luanfa Baiyu San governs. Fuling Baizhu Rongyan Tang also governs.",
  359:
    "The patient has fullness in the chest, withered lips, bluish tongue, dry mouth, desire only to rinse with water and not to swallow, no cold or heat; the pulse is faint, large, and slow. The abdomen is not full yet the patient says, 'I am full'—this means there is stagnant blood.\nIf the patient seems febrile, vexed, with dry mouth and thirst, yet the pulse shows no heat—this is yin lying hidden; it is stagnant blood and should be purged. Xia Yuxue Tang is appropriate.",
  360:
    "Stagnant blood retained in the diaphragm; if vomiting blood with dark color—Jiegeng Tang governs.",
  361:
    "Hematemesis that will not stop—Baiye Tang governs. Huangtu Tang also governs.",
  362:
    "Hematemesis that will not stop—Baiye Tang governs. Huangtu Tang also governs.",
  363:
    "Heart qi insufficient; hematemesis or epistaxis—Xiexin Tang governs.",
  364:
    "Lower bleeding with blood before the stool—this is bleeding near the anus. Chidou Danggui San governs.",
  365:
    "The master says: If the body has sores from knife or axe wounds, it is due to injury and loss of blood; this is called metal wound. Without pus, Wangbuliuxing San governs; with pus, Pai Nong San governs. Pai Nong Tang also governs.",
  366:
    "Metal wound with pus—Pai Nong San governs.",
  367:
    "Metal wound with pus—Pai Nong Tang governs.",
  368:
    "In intestinal abscess disease, the skin shows armor-like scaling; the abdominal skin is tight; pressing feels soft like swelling; no masses in the abdomen; no generalized heat; the pulse is rapid—this means abscess within the intestine. Yiyi Fuzi Baijiang San governs.",
  369:
    "Lower abdominal mass and fullness; pressing causes pain like strangury, yet urination is normal; intermittent fever with spontaneous sweating and recurring chills—this is abscess outside the intestine. If the pulse is deep and tight, pus has not formed and purging should bring blood down. If the pulse is surging and rapid, pus has formed and purging is appropriate. Dahuang Mudan Tang governs.",
  370:
    "Chest bind with wheezing, cough, spitting, and chest and back pain; the cun pulse is deep and slow, guan small, tight, and rapid—Gualou Xiebai Baijiu Tang governs.",
  371:
    "Chest bind with inability to lie down; heart pain penetrating the back—Gualou Xiebai Banxia Tang governs.",
  372:
    "Chest bind with binding below the heart, qi stagnation in the chest, chest fullness with qi rushing up from the hypochondrium to snatch at the heart—Zhishi Xiebai Guizhi Houpu Gualou Tang governs. Guizhi Renshen Tang also governs.",
  373:
    "Chest bind with binding below the heart, qi stagnation in the chest, chest fullness with qi rushing up from the hypochondrium to snatch at the heart—Zhishi Xiebai Guizhi Houpu Gualou Tang governs. Guizhi Renshen Tang also governs.",
  374:
    "Chest bind with qi blockage in the chest or shortness of breath—this means water qi in the chest. Fuling Xingren Gancao Tang governs. Jupi Zhishi Shengjiang Tang also governs.",
  375:
    "Chest bind with qi blockage in the chest or shortness of breath—this means water qi in the chest. Fuling Xingren Gancao Tang governs. Jupi Zhishi Shengjiang Tang also governs.",
  376:
    "Chest bind with pain now slack, now urgent—Yiyi Fuzi San governs.",
  377:
    "Chest bind with suspended pain in the heart—Guizhi Shengjiang Zhishi Tang governs.",
  378:
    "Chest bind with chest pain penetrating the back and back pain penetrating the chest—Wutou Chishizhi Wan governs.",
  379:
    "In chest bind the person often wants to tread on the chest; before distress appears, only desire to drink hot fluids—Xuanfuhua Tang governs.",
  380:
    "Chest bind with palpitations below the heart—blame phlegm. Banxia Mahuang Wan governs.",
  381:
    "Chest bind with pain below the heart, or evil blood and accumulated cold—Jiutong Wan governs.",
  382:
    "The master says: When a woman has a normal pulse and the yin pulse is small and weak, with vomiting and inability to eat, no cold or heat—this is pregnancy. Guizhi Tang governs. By rule, at sixty days such signs should appear. If treated contrarily and vomiting and purging are added a month later, it is fatal.",
  383:
    "A woman with longstanding abdominal mass: menstruation has stopped less than three months yet leaking below continues unceasingly; fetal movement is above the navel—this is the mass harming pregnancy. Movement at six months means the fetus from three prior months of normal flow; the bleeding after cessation at three months is epistaxis. Bleeding does not stop because the mass is not expelled; the mass must be brought down. Guizhi Fuling Wan governs.",
  384:
    "A woman pregnant six or seven months with wiry pulse, fever, the fetus increasingly distended, abdominal pain, aversion to cold, lower abdomen like a fan opening—because the uterus is open, Fuzi Tang should warm it.",
  385:
    "The master says: Women with continuous leakage below, or bleeding after miscarriage that never stops—or if in pregnancy there is abdominal pain—this is fetal blockage (baozu). Jiao Ai Tang governs.",
  386:
    "A pregnant woman with wringing abdominal pain—Danggui Shaoyao San governs.",
  387:
    "Unceasing vomiting in pregnancy—Ganjiang Renshen Banxia Wan governs.",
  388:
    "Difficult urination in pregnancy with eating and drinking unchanged—Danggui Beimu Kushen Wan governs.",
  389:
    "In pregnancy with water qi, difficult urination, shivering aversion to cold, dizziness on rising—Kuizi Fuling San governs.",
  390:
    "When in pregnancy the body has no other disease, Danggui San may be taken regularly to ease delivery and prevent other postpartum illness.",
  391:
    "In pregnancy with cold-damp in the body, or abdominal pain, or vexation and heart pain, inability to eat, with the fetus restless and stirring—nourish with Baizhu San.",
  392:
    "Postpartum binding dizziness (yu mao): pulse faint and weak, vomiting, inability to eat, hard stools, sweating only from the head. This is blood deficiency with reversal; reversal must bring dizziness. Resolution requires great sweating. Blood deficiency below with isolated yang rising causes head sweat. Postpartum women like to sweat because yin blood is lost and yang alone is exuberant—sweat restores yin and yang. With hard stools, vomiting, inability to eat—Xiao Chaihu Tang governs.",
  393:
    "When binding dizziness resolves and one can eat, then seven or eight days later fever returns—this is stomach excess. Da Chengqi Tang governs.",
  394:
    "Postpartum wringing abdominal pain with deficiency-cold insufficiency—Danggui Shengjiang Yangrou Tang governs.",
  395:
    "Postpartum abdominal pain with vexation, fullness, inability to lie down—do not purge. Harmonize with Zhishi Shaoyao San.",
  396:
    "The master says: Postpartum abdominal pain should first be treated with Zhishi Shaoyao San. If it does not improve, there must be stagnant blood fixed below the navel—Xia Yuxue Tang governs.",
  397:
    "Postpartum wind strike: fever, red face, headache, sweating, wheezing, wiry rapid pulse—Zhuye Tang governs.",
  398:
    "Postpartum vexation, turmoil, vomiting with reversed flow, no external signs—this is lactation-center deficiency. Zhupi Da Wan governs.",
  399:
    "Postpartum diarrhea with an extremely deficient pulse—Baitouweng Jia Gancao Ejiao Tang governs.",
  400:
    "A woman with a sensation in the throat like a broiled meat lump—Banxia Houpu Fuling Shengjiang Tang governs.",
  401:
    "Female visceral dryness: sorrowful weeping, frequent yawning and stretching, as if moved by spirit—Gancao Xiaomai Dazao Tang governs.",
  402:
    "A woman vomiting frothy saliva; the physician purged and binding below the heart followed. First treat the frothy vomiting, then the binding. For vomiting: Jiegeng Gancao Fuling Zexie Tang; for binding: Xiexin Tang.",
  403:
    "A woman vomiting frothy saliva; the physician purged and binding below the heart followed. First treat the frothy vomiting, then the binding. For vomiting: Jiegeng Gancao Fuling Zexie Tang; for binding: Xiexin Tang.",
  404:
    "The master says: This disease belongs to leukorrhea—how know? There was miscarriage; stagnant blood in the lower abdomen has not left, hence dry lips and mouth. Wenjing Tang governs.",
  405:
    "Menstrual flow impeded, lower abdominal fullness and pain, or menses twice in one month—Wangguagen San governs. Yin swelling also.",
  406:
    "Woman with miscarriage or leakage below—Xuanfuhua Tang governs. If the pulse is weak and deficient—Huangqi Danggui Tang governs.",
  407:
    "Woman with miscarriage or leakage below—Xuanfuhua Tang governs. If the pulse is weak and deficient—Huangqi Danggui Tang governs.",
  408:
    "Woman with sinking menstruation, leakage below, color black like clots—Jiao Jiang Tang governs.",
  409:
    "Woman with lower abdominal fullness like a drum, slight difficulty urinating yet no thirst, after menses or postpartum—water and blood together bind in the blood chamber. Dahuang Ganxian Ejiao Tang governs.",
  410:
    "Woman with episodic abdominal pain; menses at times flow, at times stop, stopping then returning—Didang Tang governs.",
  411:
    "Woman with closed menses, hard viscera, fixed mass, continuous white discharge—dry blood within. Fanshi Wan governs.",
  412:
    "Woman with sixty-two kinds of wind patterns, qi and blood in the abdomen stabbing like pain—Honglanhua Jiu governs.",
  413:
    "Various abdominal pains in women—Danggui Shaoyao San governs; Xiao Jianzhong Tang also governs.",
  414:
    "The master says: This is called overturned bladder—inability to urinate. The bladder bond is twisted, causing disease. Simply promote urination and it heals. Shenqi Wan governs.",
  415:
    "Yin cold in women—Shechuangzi San governs.",
  416:
    "Shaoyin pulse slippery and rapid: sores in the yin. If eroded and ulcerated—Langya Tang governs.",
  417:
    "Stomach qi discharging downward; yin flatulence noisy like passing gas—the grain passage is replete. Zhugao Fa Jian governs.",
};

const COMP_EN = {
  351: [
    "Guizhi (Cinnamon Twig) 3 liang; Shaoyao (Peony Root) 3 liang; Gancao (Licorice) 2 liang, stir-fried; Shengjiang (Fresh Ginger) 3 liang, sliced; Dazao (Jujube) 15 pieces",
    "Huangqi (Astragalus Root) 2 liang",
    "The six ingredients: decoct in 8 sheng water to 3 sheng; strain; take warm, 1 sheng per dose, three times daily.",
  ],
  352: [
    "Guizhi 4 liang; Shaoyao 3 liang; Zhimu (Anemarrhena) 4 liang; Gancao 2 liang; Mahuang 2 liang; Shengjiang 5 liang; Baizhu (Atractylodes) 5 liang; Fangfeng (Saposhnikovia) 4 liang; Fuzi (Aconite) 2 pieces, blast-fried",
    "The nine ingredients: decoct in 7 sheng water to 2 sheng; strain; take warm 7 ge per dose, three times daily.",
  ],
  353: [
    "Wutou (Aconite mother root) 5 pieces, sliced; Mahuang 3 liang; Huangqi 3 liang; Shaoyao 3 liang; Gancao 3 liang",
    "First boil 2 sheng honey with wutou to 1 sheng and strain. Separately decoct the other four in 3 sheng water to 1 sheng, strain, add honey, reboil one or two bubbles; take 7 ge. If no effect, finish the dose.",
  ],
  354: [
    "Guizhi 3 liang; Gancao 2 liang, stir-fried; Mahuang 2 liang; Shengjiang 2 liang, sliced; Dazao 12 pieces",
    "Xixin (Asarum) 3 liang; Fuzi 1 piece, blast-fried",
    "The seven ingredients: 7 sheng water; first cook mahuang, skim foam, add all; decoct to 3 sheng; take warm in three divided doses. Sweating brings recovery.",
  ],
  355: [
    "Zhishi (Immature Bitter Orange) 7 pieces; Baizhu 2 liang",
    "The two ingredients: decoct in 5 sheng water to 3 sheng; strain; take warm in three divided doses.",
  ],
  356: [
    "Gualou gen (Trichosanthes Root) 2 liang; Qumai (Pink Herb) 1 liang; Shanyao (Dioscorea) 2 liang; Fuzi 1 piece, blast-fried; Fuling 3 liang",
    "Powder the five; honey pills size of sophora seed; take 2 pills with drink, three times daily; may increase to 7–8 pills if no effect. Effect known when urination eases and abdomen warms.",
  ],
  357: [
    "Huashi (Talc) 1 jin; Luanfa (Crinis Carbonisatus) 1 jin, burned; Baiyu (Hedyotis) 1 jin",
    "Pound to powder; take 1 square cun with drink, three times daily.",
  ],
  358: [
    "Fuling 0.5 jin; Baizhu 2 liang; Rongyan (Rock salt) 2 pieces, marble-sized",
    "First decoct the two in 1 dou water to 3 sheng; strain; add rongyan; gentle fire one or two boils to dissolve; take warm in three divided doses.",
  ],
  359: [
    "Dahuang (Rhubarb) 3 liang; Taoren (Peach Kernel) 20 pieces; Zhechong (Eupolyphaga) 20 pieces, remove legs",
    "Powder the three; mix with honey pills; boil in 1 sheng wine and 1 sheng water to 8 ge; take in one dose. Blood should descend like pig liver—recovery.",
  ],
  360: [
    "Jiegeng (Platycodon) 1 liang; Gancao 2 liang",
    "The two: decoct in 3 sheng water to 1 sheng; strain; take warm in two divided doses.",
  ],
  361: [
    "Baiye (Cypress Leaf) 3 liang; Ganjiang 3 liang; Aiye (Mugwort) 3 handfuls",
    "The three: decoct in 5 sheng water with 1 sheng mare urine mixed in to 1 sheng; strain; take warm in two divided doses.",
  ],
  362: [
    "Zaozhong Huangtu (Stove Yellow Earth) 0.5 jin; Gancao 3 liang; Dihuang (Rehmannia) 3 liang; Baizhu 3 liang; Fuzi 3 pieces, blast-fried; Ejiao (Donkey-Hide Gelatin) 3 liang; Huangqin 3 liang",
    "The seven: decoct in 8 sheng water to 3 sheng; strain; take warm in three divided doses.",
  ],
  363: [
    "Dahuang 2 liang; Huanglian (Coptis) 1 liang",
    "The two: decoct in 3 sheng water to 1 sheng; strain; take in one dose.",
  ],
  364: [
    "Chixiaodou (Adzuki Bean) 3 sheng, soaked to sprout, dried; Danggui (Angelica) 10 liang",
    "Pound to powder; mix with rice-drain water, 1 square cun, three times daily.",
  ],
  365: [
    "Wangbuliuxing 10 fen, burned; Shuohuo xiye (Burnet saxifrage leaf) 10 fen, burned; Sanggen baipi (Mulberry root bark) 10 fen, burned",
    "Gancao 18 fen; Huangqin 2 fen; Shujiao (Sichuan Peppercorn) 3 fen, remove eyes; Houpu (Magnolia Bark) 2 fen; Ganjiang 2 fen; Shaoyao 2 fen",
    "The nine as powder: 1 square cun with drink; dust small sores; large sores swallow only. Also for postpartum.",
  ],
  366: [
    "Zhishi 16 pieces; Shaoyao 6 fen; Jiegeng 2 fen",
    "Pound to powder; take one egg yolk, knead with an equal portion of powder; swallow with drink once daily.",
  ],
  367: [
    "Gancao 2 liang; Jiegeng 3 liang; Shengjiang 1 liang; Dazao 10 pieces",
    "The four: decoct in 3 sheng water to 1 sheng; strain; take warm 5 ge, twice daily.",
  ],
  368: [
    "Yiyiren (Coix) 10 fen; Fuzi 2 fen; Baijiang (Patrinia) 5 fen",
    "Pound to powder; 1 square cun in 2 sheng water, boil to half; strain; take in one dose. Urine should bring blood down.",
  ],
  369: [
    "Dahuang 4 liang; Mudanpi (Moutan) 1 liang; Taoren 50; Dongguazi (Wax Gourd Seed) 0.5 sheng; Mangxiao (Mirabilite) 3 ge",
    "The five: decoct in 6 sheng water to 1 sheng; strain; take in one dose. With pus, pus descends; without pus, blood descends.",
  ],
  370: [
    "Gualou shi 1 fruit, mashed; Xiebai (Chive Bulb) 0.5 jin; Baijiu (white liquor) 7 sheng",
    "Cook the three together to 2 sheng; take warm in two divided doses.",
  ],
  371: [
    "Gualou shi 1, mashed; Xiebai 3 liang; Banxia 0.5 sheng; Baijiu 1 dou",
    "Cook together to 4 sheng; strain; take warm 1 sheng, three times daily.",
  ],
  372: [
    "Zhishi 4 pieces; Xiebai 0.5 jin; Guizhi 1 liang; Houpu 4 liang; Gualou 1, mashed",
    "5 sheng water: first cook zhishi and houpu to 2 sheng; strain; add others; boil briefly; take warm in three divided doses.",
  ],
  373: [
    "Guizhi 4 liang; Renshen (Ginseng) 3 liang; Gancao 3 liang; Ganjiang 3 liang; Baizhu 3 liang",
    "1 dou water: first cook four to 5 sheng; add guizhi; cook to 3 sheng; strain; take warm 1 sheng, three times daily.",
  ],
  374: [
    "Fuling 2 liang; Xingren (Apricot Kernel) 50; Gancao 1 liang, stir-fried",
    "The three: 1 dou water to 5 sheng; strain; take warm 1 sheng, three times daily; repeat if not improved.",
  ],
  375: [
    "Jupi (Tangerine Peel) 1 jin; Zhishi 3 liang; Shengjiang 0.5 jin",
    "The three: 5 sheng water to 2 sheng; strain; take warm in two divided doses.",
  ],
  376: [
    "Yiyiren 15 liang; large Fuzi 10 pieces, blast-fried",
    "Pound to powder; take 1 square cun with plain drink, three times daily.",
  ],
  377: [
    "Guizhi 3 liang; Shengjiang 3 liang; Zhishi 5 pieces",
    "The three: 6 sheng water to 3 sheng; strain; take warm in three divided doses.",
  ],
  378: [
    "Wutou 1 liang; Shujiao 1 liang; Fuzi 0.5 liang; Ganjiang 1 liang; Chishizhi (Halloysitum Rubrum) 1 liang",
    "Powder; honey pills sophora-seed size; before food 1 pill, three times daily; increase slightly until effect.",
  ],
  379: [
    "Xuanfuhua (Inula) 3 liang; Cong (Scallion) 14 stalks; Xinjiang (New red silk) a little",
    "The three: 3 sheng water to 1 sheng; take in one dose.",
  ],
  380: [
    "Banxia and Mahuang in equal parts",
    "Powder; honey pills pea-size; take 3 pills with drink, three times daily.",
  ],
  381: [
    "Fuzi 3 liang; Langdu (Gansui-related euphorbia) 4 liang; Badou (Croton) 1 liang, peel removed, pith simmered to grease; Renshen 1 liang; Ganjiang 1 liang; Wuzhuyu (Evodia) 1 liang",
    "Powder; honey pills sophora size; wine dose: strong 3 pills, weak 2 pills, three times daily. Also for sudden evil, abdominal fullness, inability to speak, chronic cold, chest pain, cold rushing upward, fall from horse or cart, blood disorders, etc. Avoid as customary.",
  ],
  382: [
    "Guizhi 3 liang, remove skin; Shaoyao 3 liang; Gancao 2 liang, stir-fried; Shengjiang 3 liang, sliced; Dazao 12, split",
    "The five: 7 sheng water to 3 sheng; strain; take warm in three divided doses.",
  ],
  383: [
    "Guizhi, Fuling, Mudanpi (Moutan), Taoren, Shaoyao—equal parts",
    "Powder; honey pills size of rabbit droppings; one pill before food daily; may increase to 3 pills if no effect.",
  ],
  384: [
    "Fuzi 2 pieces, blast-fried, peel removed, broken into 8; Fuling 3 liang; Renshen 2 liang; Baizhu 4 liang; Shaoyao 3 liang",
    "The five: 8 sheng water to 3 sheng; strain; take warm 1 sheng, three times daily.",
  ],
  385: [
    "Dihuang 6 liang; Xiongqiong 2 liang; Ejiao 2 liang; Aiye 3 liang; Danggui 3 liang; Shaoyao 4 liang; Gancao 2 liang",
    "5 sheng water, 3 sheng clear wine; cook six to 3 sheng; strain; add ejiao to melt; take warm 1 sheng, three times daily.",
  ],
  386: [
    "Danggui 3 liang; Shaoyao 1 jin; Fuling 4 liang; Baizhu 4 liang; Zexie (Alisma) 0.5 jin; Xiongqiong 3 liang",
    "Pound to powder; 1 square cun with warm wine, three times daily.",
  ],
  387: [
    "Ganjiang 1 liang; Renshen 1 liang; Banxia 2 liang",
    "Powder; ginger juice paste pills sophora size; 5 pills, three times daily with drink.",
  ],
  388: [
    "Danggui 4 liang; Beimu (Fritillaria) 4 liang; Kushen (Sophora flavescens) 4 liang",
    "Powder; honey pills bean-size; 3 pills with drink, three times daily.",
  ],
  389: [
    "Kuizi (Sunflower Seed) 1 jin; Fuling 3 liang",
    "Pound to powder; 1 square cun with drink, three times daily. Recovery when urination is easy.",
  ],
  390: [
    "Danggui 1 jin; Huangqin 1 jin; Shaoyao 1 jin; Xiongqiong 1 jin; Baizhu 0.5 jin",
    "Pound to powder; with wine 1 square cun, twice daily.",
  ],
  391: [
    "Baizhu, Xiongqiong, Shujiao (remove eyes/sweat), Muli (Oyster Shell)—equal parts",
    "Pound to powder; wine 1 qian spoon, three times daily and once at night.",
  ],
  392: [
    "Chaihu (Bupleurum) 0.5 jin; Huangqin 3 liang; Renshen 3 liang; Gancao 3 liang; Banxia 0.5 sheng, washed",
    "Shengjiang 3 liang, sliced; Dazao 12, split",
    "1 dou water to 6 sheng; strain; re-decoct to 3 sheng; take warm 1 sheng, three times daily.",
  ],
  393: [
    "Dahuang 4 liang, wine-washed; Houpu 0.5 jin, stir-fried, peel removed; Zhishi 5 pieces, stir-fried; Mangxiao 3 ge",
    "1 dou water: first cook houpu and zhishi to 5 sheng; strain; add dahuang to 2 sheng; strain; add mangxiao; gentle boil; take warm in two doses. Stop after purging.",
  ],
  394: [
    "Danggui 3 liang; Shengjiang 5 liang; Yangrou (Mutton) 1 jin",
    "8 sheng water to 3 sheng; strain; take warm 1 sheng, three times daily.",
  ],
  395: [
    "Zhishi and Shaoyao—equal parts",
    "Pound to powder; 1 square cun daily, three times; send down with wheat porridge.",
  ],
  396: [
    "Dahuang 3 liang; Taoren 20, remove skin and tip; Zhechong 20, remove legs",
    "Powder; honey pills; boil in 1 sheng wine to 8 ge; one dose. Blood like pig liver should descend.",
  ],
  397: [
    "Zhuye (Bamboo Leaf) 1 handful; Gegen (Pueraria) 3 liang; Jiegeng 1 liang; Renshen 1 liang; Gancao 1 liang; Shengjiang 5 liang; Dazao 15, split",
    "The seven: 8 sheng water to 3 sheng; strain; take warm 1 sheng, three times daily.",
  ],
  398: [
    "Zhuru (Bamboo Shaving) 2 fen; Shigao (Gypsum) 2 fen; Guizhi 1 fen; Gancao 7 fen; Baiwei (Cynanchum) 1 fen",
    "Powder; jujube paste pills marble-size; 1 pill, three times daily and twice at night; double baiwei if heat.",
  ],
  399: [
    "Baitouweng 2 liang; Huanglian 3 liang; Baipi (Phellodendron bark) 3 liang; Qinpi (Fraxinus bark) 3 liang; Gancao 2 liang; Ejiao 2 liang",
    "5 sheng water: cook five to 3 sheng; strain; add ejiao; take warm in three divided doses.",
  ],
  400: [
    "Banxia 1 sheng; Houpu 3 liang; Fuling 4 liang; Shengjiang 5 liang; Suye (Perilla Leaf) 2 liang",
    "1 dou water to 4 sheng; strain; four divided doses, three by day and one at night. If painful, remove suye and add jiegeng 2 liang.",
  ],
  401: [
    "Gancao 3 liang; Xiaomai (Wheat) 1 sheng; Dazao 10, split",
    "6 sheng water to 3 sheng; strain; take warm in three divided doses.",
  ],
  402: [
    "Jiegeng 3 liang; Gancao 2 liang; Fuling 3 liang; Zexie 2 liang",
    "5 sheng water to 3 sheng; strain; take warm 1 sheng, three times daily.",
  ],
  403: [
    "Dahuang 2 liang; Huanglian 1 liang",
    "Steep the two in 2 sheng boiling soup; wring; take warm in two divided doses.",
  ],
  404: [
    "Wuzhuyu 3 liang; Danggui 2 liang; Xiongqiong 2 liang; Shaoyao 2 liang; Renshen 2 liang",
    "Guizhi 2 liang; Ejiao 2 liang; Mudanpi 2 liang; Gancao 2 liang; Shengjiang 2 liang",
    "1 dou water to 3 sheng; strain; three doses daily; each dose warmed before drinking.",
  ],
  405: [
    "Wangguagen 3 fen; Shaoyao 3 fen; Guizhi 3 fen; Zhechong 3 pieces",
    "Pound to powder; wine 1 square cun, three times daily.",
  ],
  406: [
    "Xuanfuhua 3 liang; Cong 14 stalks; Xinjiang a little",
    "3 sheng water to 1 sheng; strain; take in one dose.",
  ],
  407: [
    "Huangqi 3 liang; Danggui 0.5 liang",
    "5 sheng water to 3 sheng; strain; take warm 1 sheng, three times daily.",
  ],
  408: [
    "Ejiao 3 liang; Dihuang 6 liang; Xiongqiong 2 liang; Shengjiang 3 liang, sliced; Danggui 3 liang",
    "Shaoyao 3 liang; Gancao 2 liang, stir-fried",
    "5 sheng water, 3 sheng clear wine: cook six to 3 sheng; strain; add ejiao; take warm 1 sheng, three times daily.",
  ],
  409: [
    "Dahuang 4 liang; Ganxian (Kansui) 2 liang; Ejiao 2 liang",
    "3 sheng water: cook two to 1 sheng; strain; add ejiao; take warm in one dose.",
  ],
  410: [
    "Shuizhi (Leech) 30, simmered; Mangchong (Tabanus) 30, remove wings and legs; Taoren 30; Dahuang 3 liang",
    "5 sheng water to 3 sheng; strain; take warm 1 sheng; repeat if no effect.",
  ],
  411: [
    "Fanshi (Alumen) 3 fen, burned; Xingren (Apricot) 1 fen",
    "Powder; honey pills jujube-kernel size; insert in vagina; repeat if severe.",
  ],
  412: [
    "Honglanhua (Safflower) 1 liang",
    "Decoct in 1 dou wine to half; strain; take warm in two divided doses.",
  ],
  413: [
    "Guizhi 3 liang; Shaoyao 6 liang; Gancao 3 liang, stir-fried; Shengjiang 3 liang, sliced; Dazao 12, split",
    "Yitang (Maltose) 1 sheng",
    "7 sheng water to 3 sheng; strain; add maltose; dissolve on gentle fire; take warm 1 sheng, three times daily.",
  ],
  414: [
    "Dihuang 8 liang; Shanyao 4 liang; Shanzhuyu (Cornus) 4 liang; Zexie 3 liang; Mudanpi 3 liang",
    "Fuling 3 liang; Guizhi 1 liang; Fuzi 1 piece, blast-fried",
    "Powder; honey pills sophora size; warm wine 15 pills, twice daily; increase to 25 if no effect.",
  ],
  415: [
    "Shechuangzi (Cnidium) 1 liang",
    "Powder; mix a little with starch to size of a jujube; wrap in cotton; insert in vagina for self-warming.",
  ],
  416: [
    "Langya (Dictamnus Root) 3 liang",
    "4 sheng water to 0.5 sheng; strain; wrap cotton on stick cocoon-size; dip and wash yin four times daily.",
  ],
  417: [
    "Zhugao (Pork fat) 0.5 jin; Luanfa 3 clumps, egg-sized",
    "Fry together until hair dissolves; take medicine in two divided doses.",
  ],
};

const out = {};
for (const row of batch) {
  const id = row.id;
  const { system, chapter } = meta(id);
  out[String(id)] = {
    name: NAMES[id],
    syndrome: SYNDROME_EN[id] || syndromeSource(id, row.syndrome),
    composition: COMP_EN[id] || row.composition,
    system,
    chapter,
  };
}

const outPath = path.join(__dirname, "_en_out_5.json");
fs.writeFileSync(outPath, JSON.stringify(out, null, 2) + "\n", "utf8");
console.log("Wrote", outPath);
console.log("Count:", Object.keys(out).length);
console.log("Batch length:", batch.length);