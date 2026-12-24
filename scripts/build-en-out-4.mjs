import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.join(__dirname, "..", "data");
const batch = JSON.parse(
  fs.readFileSync(path.join(ROOT, "_en_batch_4.json"), "utf8"),
);
const formulas = JSON.parse(
  fs.readFileSync(path.join(ROOT, "formulas.json"), "utf8"),
);

const SYSTEM_EN = {
  "其他/总论": "General / other",
  霍乱病体系: "Huo-luan (cholera-like) system",
  百合狐惑阴阳毒体系: "Baihe / Hu-huo / Yin-yang toxin system",
  疟病: "Malaria-like disease",
  虚劳病: "Deficiency taxation",
  咳嗽水饮病体系: "Cough and water-rheum system",
};

const CHAPTER_EN = {
  "卷十二 辨霍亂吐利病脈證並治": "Vol. 12 Huo-luan vomiting & diarrhea",
  辨痙陰陽易差後病脈證並治:
    "Spasm / yin-yang exchange / after recovery",
  "卷十三 辨百合狐惑陰陽毒病脈證並治":
    "Vol. 13 Baihe, Hu-huo, Yin-yang toxin",
  辨瘧病脈證並治: "Malaria-like disease pulse & treatment",
  辨血痹虚劳病脉证并治: "Blood bi & deficiency taxation",
  "卷十四 辨咳嗽水飲黃汗歷節病脈證並治":
    "Vol. 14 Cough, water-rheum, yellow sweat, joint disease",
};

/** @type {Record<string, { name: string; syndrome: string; composition: string[] }>} */
const T = {
  "281": {
    name: "Li Zhong Wan",
    syndrome:
      "Polyporus 18 zhu, white atractylodes 18 zhu, poria 18 zhu, cinnamon twig 0.5 liang, alisma 1 liang 6 zhu\nGrind the five ingredients into powder, mix with plain water, and take 1 square-inch spoonful three times daily; drink plenty of warm water; sweat and recovery—rest and convalesce as prescribed.",
    composition: [
      "Ginseng 3 liang, dried ginger 3 liang, licorice root 3 liang (stir-fried), white atractylodes 3 liang",
      "Pound and sift the four ingredients, mix with honey into pills the size of a chicken egg yolk; dissolve one pill in several ge of boiling water, crush, and take warm three times daily by day and twice by night; if the abdomen is not yet warm, increase up to three or four pills.",
    ],
  },
  "282": {
    name: "Si Ni Jia Ren Shen Tang",
    syndrome:
      "In cold damage, the pulse is faint and there is again diarrhea; when diarrhea stops by itself, this is loss of blood and essence—Si Ni Jia Ren Shen Tang is indicated.",
    composition: [
      "Licorice root 2 liang (stir-fried), aconite 1 piece (raw, peeled, cut into eight slices), dried ginger 1.5 liang, ginseng 3 liang",
      "Decoct the four ingredients with 3 sheng water to obtain 1 sheng 2 ge; remove dregs and take warm in two doses.",
    ],
  },
  "283": {
    name: "Gui Zhi Tang",
    syndrome:
      "Licorice root 2 liang (stir-fried), aconite 1 piece (raw, peeled, cut into eight slices), dried ginger 1.5 liang, ginseng 3 liang\nDecoct the four ingredients with 3 sheng water to obtain 1 sheng 2 ge; remove dregs and take warm in two doses.\nWhen vomiting and diarrhea have stopped but generalized body pain persists, regulate the message and harmonize the exterior—Gui Zhi Tang is appropriate.",
    composition: [
      "Cinnamon twig 3 liang, peony 3 liang, licorice root 2 liang (stir-fried), fresh ginger 3 liang, jujube 12 pieces (split)",
      "Decoct the five ingredients with 7 sheng water to obtain 3 sheng; remove dregs and take warm 1 sheng three times daily; rest and taboos per the Taiyang rules.",
    ],
  },
  "284": {
    name: "Tong Mai Si Ni Jia Zhu Dan Zhi Tang",
    syndrome:
      "When vomiting and purging have ceased, there is sweating and reversal, the four limbs are tense and unrelieved, the pulse is faint and nearly extinct—Tong Mai Si Ni Jia Zhu Dan Zhi Tang is indicated.",
    composition: [
      "Licorice root 2 liang (stir-fried), dried ginger 3 liang, large aconite 1 piece (raw), pig bile juice 0.5 ge, ginseng 2 liang",
      "Decoct the first four ingredients with 3 sheng water to obtain 1 sheng; remove dregs, add pig bile juice, stir evenly, and take warm in two doses.",
    ],
  },
  "285": {
    name: "Gua Lou Gui Zhi Tang",
    syndrome:
      "In Taiyang disease, when the pattern is complete, the body is stiff and nearly rigid, yet the pulse is deep and slow—this is convulsive disease; Gua Lou Gui Zhi Tang is indicated.",
    composition: [
      "Trichosanthes root 3 liang, cinnamon twig 3 liang (bark removed), licorice root 2 liang (stir-fried), peony 3 liang, fresh ginger 2 liang (sliced), jujube 12 pieces (split)",
      "Decoct the six ingredients with 7 sheng water over gentle fire to obtain 3 sheng; remove dregs and take 1 sheng three times daily at a suitable temperature.",
    ],
  },
  "286": {
    name: "Ge Gen Tang",
    syndrome:
      "Taiyang disease without sweating yet scanty urine, qi rushing upward to the chest, inability to speak because the jaw is clenched—about to become rigid convulsion: Ge Gen Tang is indicated.",
    composition: [
      "Kudzu root 4 liang, ephedra 3 liang (joints removed), cinnamon twig 2 liang, peony 2 liang, licorice root 2 liang (stir-fried)",
      "Fresh ginger 3 liang (sliced), jujube 12 pieces (split)",
      "Decoct the seven ingredients with 1 dou water; first boil ephedra and kudzu and reduce by 2 sheng, skim foam, add the other medicinals, boil to 3 sheng; remove dregs and take warm 1 sheng; cover to obtain a slight sweat; if no sweat, take another 1 sheng; stop after sweating.",
    ],
  },
  "287": {
    name: "Gui Zhi Jia Fu Zi Dang Gui Xi Xin Ren Shen Gan Jiang Tang",
    syndrome:
      "In convulsive disease, cold reversal of hands and feet, intermittent fever, cyanotic lips and sunken eyes, deep wiry pulse—wind evil has entered Jueyin; Gui Zhi Jia Fu Zi Dang Gui Xi Xin Ren Shen Gan Jiang Tang is indicated.",
    composition: [
      "Cinnamon twig 3 liang, peony 3 liang, licorice root 2 liang (stir-fried), Chinese angelica 4 liang, asarum 1 liang",
      "Aconite 1 piece (blast-fried), ginseng 2 liang, dried ginger 1.5 liang, fresh ginger 3 liang (sliced), jujube 12 pieces (split)",
      "Decoct the ten ingredients with 1 dou 2 sheng water to obtain 4 sheng; remove dregs and take warm 1 sheng three times daily by day and once by night.",
    ],
  },
  "288": {
    name: "Da Cheng Qi Tang",
    syndrome:
      "Cinnamon twig 3 liang, peony 3 liang, licorice root 2 liang (stir-fried), Chinese angelica 4 liang, asarum 1 liang\nAconite 1 piece (blast-fried), ginseng 2 liang, dried ginger 1.5 liang, fresh ginger 3 liang (sliced), jujube 12 pieces (split)\nDecoct the ten ingredients with 1 dou 2 sheng water to obtain 4 sheng; remove dregs and take warm 1 sheng three times daily by day and once by night.\nConvulsive disease originally belongs to Taiyang; if there is fever, sweating, wiry and excessive pulse, it has shifted to Yangming—apply purging formulas such as Cheng Qi.\nWhen the chest is full, the mouth clenched, the patient cannot lie on a mat, the feet are spastic and must grind the teeth—Da Cheng Qi Tang is indicated.",
    composition: [
      "Rhubarb 4 liang (wine-washed), magnolia bark 0.5 jin (bark removed), immature bitter orange 5 pieces (stir-fried), mirabilite 3 ge",
      "Decoct the four ingredients with 1 dou water; first boil bitter orange and magnolia to obtain 5 sheng; remove dregs, add rhubarb and boil to 2 sheng; remove dregs, add mirabilite, briefly boil over gentle fire, and take warm in two doses; when one dose moves stool, stop further doses.",
    ],
  },
  "289": {
    name: "Shao Kun San",
    syndrome:
      "In cold damage yin-yang exchange disease, the body is heavy, shortness of breath, urgent pain in the lower abdomen, or pulling spasm in the genital region, heat rushing to the chest, heavy head unwilling to lift, flowers in the eyes, cramping knees and shins—Shao Kun San is indicated.",
    composition: [
      "Cut and burn ashes from the inner garment at the private area of a woman’s underpants; mix with water and take 1 square-inch spoonful three times daily—when urination is free and the glans is slightly swollen, recovery is expected. For women’s disease, take ashes from a man’s crotch cloth, burn, and take likewise.",
    ],
  },
  "290": {
    name: "Zhi Shi Zhi Zi Chi Tang",
    syndrome:
      "After major illness has improved, relapse due to overexertion—Zhi Shi Zhi Zi Chi Tang is indicated. If there is undigested food, add rhubarb the size of five or six chess pieces.",
    composition: [
      "Immature bitter orange 3 pieces (stir-fried), gardenia 14 pieces (split), fermented soybean 1 sheng (wrapped in cotton)",
      "The three ingredients: with 7 sheng clear fermented broth, boil empty to 4 sheng; add bitter orange and gardenia and boil to 2 sheng; add fermented soybean and boil five or six more times; remove dregs and take warm in two doses; cover to obtain a slight sweat.",
    ],
  },
  "291": {
    name: "Xiao Chai Hu Tang",
    syndrome:
      "After cold damage has resolved, if fever returns—Xiao Chai Hu Tang is indicated. If the pulse is floating, resolve with sweating; if the pulse is deep and excessive, purge below.",
    composition: [
      "Bupleurum 8 liang, scutellaria 3 liang, ginseng 3 liang, licorice root 3 liang (stir-fried), pinellia 0.5 sheng",
      "Fresh ginger 3 liang (sliced), jujube 12 pieces (split)",
      "Decoct the seven ingredients with 1 dou 2 sheng water to obtain 6 sheng; remove dregs and boil again to 3 sheng; take warm 1 sheng three times daily.",
    ],
  },
  "292": {
    name: "Mu Li Ze Xie San",
    syndrome:
      "After major illness has improved, if water qi is present from the waist downward—Mu Li Ze Xie San is indicated.",
    composition: [
      "Oyster shell, alisma, trichosanthes root, chu paint (washed to remove fishy odor), pepperweed seed (dry-fried), pokeweed root (dry-fried)",
      "Seaweed (washed to remove fishy odor)",
      "The seven ingredients in equal portions: pound separately, sift into powder; pound further in a mortar; mix with plain water and take 1 square-inch spoonful three times daily; when urination is favorable, stop.",
    ],
  },
  "293": {
    name: "Zhu Ye Shi Gao Tang",
    syndrome:
      "After cold damage has resolved, if the person is debilitated and deficient, little qi, qi counterflow with desire to vomit—Zhu Ye Shi Gao Tang is indicated.",
    composition: [
      "Bamboo leaf 2 handfuls, gypsum 1 jin, pinellia 0.5 sheng (washed), ginseng 3 liang, ophiopogon 1 sheng",
      "Licorice root 2 liang (stir-fried), polished rice 0.5 sheng",
      "Decoct the first six ingredients with 1 dou water to obtain 6 sheng; remove dregs, add rice and cook until the rice is done—then remove the rice and take warm 1 sheng three times daily.",
    ],
  },
  "294": {
    name: "Bai He Zhi Mu Tang",
    syndrome:
      "When lily disease appears after sweating—Bai He Zhi Mu Tang is indicated.",
    composition: [
      "Lily 7 bulbs (split), anemarrhena 3 liang (sliced)",
      "First wash the lily and soak one night; when white foam appears, pour off the water. Separately decoct 2 sheng spring water to obtain 1 sheng of lily decoction; remove dregs. Separately decoct anemarrhena in 2 sheng spring water to obtain 1 sheng. Combine and boil to 1 sheng 5 ge; take warm in two doses.",
    ],
  },
  "295": {
    name: "Bai He Hua Shi Dai Zhe Tang",
    syndrome:
      "When lily disease appears after purging—Bai He Hua Shi Dai Zhe Tang is indicated.",
    composition: [
      "Lily 7 bulbs (split), talc 3 liang (crushed, cotton-wrapped), hematite the size of a pellet (crushed, cotton-wrapped)",
      "Wash and cook the lily as before. Separately decoct talc and hematite in 2 sheng spring water to obtain 1 sheng; combine, boil again to 1 sheng 5 ge; take warm in two doses.",
    ],
  },
  "296": {
    name: "Bai He Ji Zi Huang Tang",
    syndrome:
      "When lily disease appears after vomiting—Bai He Ji Zi Huang Tang is indicated.",
    composition: [
      "Lily 7 bulbs (split), 1 chicken egg yolk",
      "First wash and cook the lily as before; remove dregs, add egg yolk, stir evenly, and take in one dose.",
    ],
  },
  "297": {
    name: "Bai He Di Huang Tang",
    syndrome:
      "Lily disease without prior sweating, vomiting, or purging, the disease form as at first—Bai He Di Huang Tang is indicated.",
    composition: [
      "Lily 7 bulbs (split), fresh rehmannia juice 1 sheng",
      "Wash and cook the lily as above; remove dregs, add rehmannia juice, boil to 1 sheng 5 ge; take warm in two doses; when the disease is halfway improved do not continue; the stool should be like lacquer.",
    ],
  },
  "298": {
    name: "Gua Lou Mu Li San",
    syndrome:
      "If lily disease is unresolved for one month and becomes thirst—first Bai He Xi Fang; if not improved, Gua Lou Mu Li San is indicated.\nBai He Xi Fang\nLily 1 sheng\nThe single ingredient: soak in 1 dou water overnight and wash the body; after washing eat plain boiled dough without salt or fermented soybean.",
    composition: [
      "Trichosanthes root and oyster shell (dry-fried), equal portions",
      "Pound into powder; mix with plain water and take 1 square-inch spoonful three times daily.",
    ],
  },
  "299": {
    name: "Bai He Hua Shi San",
    syndrome:
      "When lily disease transforms into fever—Bai He Hua Shi San is indicated.",
    composition: [
      "Lily 1 liang (stir-fried), talc 2 liang",
      "Make into powder; take 1 square-inch spoonful with liquid three times daily; when slight diarrhea occurs and heat is cleared, stop.",
    ],
  },
  "300": {
    name: "Gan Cao Xie Xin Tang",
    syndrome:
      "In fox- gu disease, like cold damage: silent, desiring sleep, unable to close the eyes, restless rising and lying—erosion of the throat is called “guo”; erosion of the genitals is called “hu.” No desire for food, aversion to food odor; the face may be suddenly red, black, or white. If erosion is in the upper body, the voice is hoarse—Gan Cao Xie Xin Tang is indicated. If erosion is in the lower body, the throat is dry—wash with Ku Shen Tang; if erosion at the anus, fumigate with realgar.",
    composition: [
      "Licorice root 4 liang (stir-fried), scutellaria 3 liang, dried ginger 3 liang, pinellia 0.5 sheng, coptis 1 liang, jujube 12 pieces (split)",
      "Decoct the six ingredients with 1 dou water to obtain 6 sheng; remove dregs and boil again to 3 sheng; take warm 1 sheng three times daily.",
    ],
  },
  "301": {
    name: "Ku Shen Tang",
    syndrome:
      "Licorice root 4 liang (stir-fried), scutellaria 3 liang, dried ginger 3 liang, pinellia 0.5 sheng, coptis 1 liang, jujube 12 pieces (split)\nDecoct the six ingredients with 1 dou water to obtain 6 sheng; remove dregs and boil again to 3 sheng; take warm 1 sheng three times daily.",
    composition: [
      "Sophora flavescens root 1 jin",
      "Decoct the single ingredient with 1 dou water to obtain 7 sheng; remove dregs and fumigate-wash three times daily.",
    ],
  },
  "302": {
    name: "Xiong Huang San",
    syndrome:
      "Sophora flavescens root 1 jin\nDecoct the single ingredient with 1 dou water to obtain 7 sheng; remove dregs and fumigate-wash three times daily.",
    composition: [
      "Realgar 1 liang",
      "Grind into powder; join two tube-tiles, place the medicinals within, burn over fire, and fumigate the anus with the smoke.",
    ],
  },
  "303": {
    name: "Chi Dou Dang Gui San",
    syndrome:
      "The patient’s pulse is rapid without heat, slight vexation, silent with only desire to lie down and sweat. In the first three or four days after onset the eyes are red as a dove’s; on the seventh or eighth day the four canthi turn black. If the patient can eat, the pus is already formed—Chi Dou Dang Gui San is indicated.",
    composition: [
      "Adzuki bean 3 sheng (soaked to sprout, sun-dried), Chinese angelica 10 liang",
      "Pound into powder; take with fermented-bean water, 1 square-inch spoonful three times daily.",
    ],
  },
  "304": {
    name: "Sheng Ma Bie Jia Tang",
    syndrome:
      "In yang toxin disease, the face is red with mottled patches like brocade, sore throat, spitting pus and blood—treatable within five days, not treatable after seven—Sheng Ma Bie Jia Tang is indicated.",
    composition: [
      "Cimicifuga 2 liang, sichuan pepper 1 liang (stir-fried to sweat), realgar 0.5 liang (ground), Chinese angelica 1 liang, licorice root 2 liang",
      "Turtle carapace 1 piece (stir-fried)",
      "Decoct the six ingredients with 4 sheng water to obtain 1 sheng; take in one dose; if not improved, repeat to obtain sweat.",
    ],
  },
  "305": {
    name: "Sheng Ma Bie Jia Qu Xiong Huang Shu Jiao Tang",
    syndrome:
      "In yin-toxin disease, bluish face and body, pain as if beaten with a stick, sore throat—treatable within five days, not after seven—Sheng Ma Bie Jia Tang minus realgar and sichuan pepper is indicated.",
    composition: [
      "Cimicifuga 2 liang, Chinese angelica 1 liang, licorice root 2 liang, turtle carapace 1 piece",
      "Decoct the four ingredients with 2 sheng water to obtain 1 sheng; remove dregs and take in one dose; if not improved, repeat.",
    ],
  },
  "306": {
    name: "Bie Jia Jian Wan",
    syndrome:
      "Question: Malaria-like disease that attacks on the first day of the month should resolve in fifteen days; in severe cases when the month ends; if it does not improve, what then?\nThe master says: This forms binding and conglomeration—there must be a malaria mother; treat urgently with Bie Jia Jian Wan.",
    composition: [
      "Turtle carapace, bupleurum, scutellaria, rhubarb, moutan, eupolyphaga, donkey-hide gelatin",
      "The seven ingredients in equal portions: pound, sift, refine with honey into pills the size of a scholar tree seed; take 7 pills three times daily with clear wine, or plain water if one cannot drink wine.",
    ],
  },
  "307": {
    name: "Bai Hu Jia Gui Zhi Ren Shen Tang",
    syndrome:
      "The master says: When yin qi is isolated and yang qi erupts alone, there is heat with little qi and vexation, hot hands and feet with desire to vomit—this is called dan malaria; Bai Hu Jia Gui Zhi Ren Shen Tang is indicated.",
    composition: [
      "Anemarrhena 6 liang, gypsum 1 jin, licorice root 2 liang (stir-fried), polished rice 2 ge, cinnamon twig 3 liang, ginseng 3 liang",
      "Decoct with 1 dou water until the rice is cooked; remove dregs and take warm 1 sheng three times daily.",
    ],
  },
  "308": {
    name: "Bai Hu Jia Gui Zhi Tang",
    syndrome:
      "In malaria-like disease the person seems well: no chills, only heat, aching pain in the joints, occasional vomiting—this is called warm malaria; Bai Hu Jia Gui Zhi Tang is indicated (as in Bai Hu Jia Gui Zhi Ren Shen Tang, without ginseng).",
    composition: [
      "Same as the preceding formula, minus ginseng.",
    ],
  },
  "309": {
    name: "Shu Qi San",
    syndrome:
      "Malaria-like disease with much cold, or only cold without heat—this is called mu malaria; Shu Qi San is indicated; Chai Hu Gui Jiang Tang also treats it.",
    composition: [
      "Chu paint (washed to remove fishy odor), mica (burned two days and nights), dragon bone—equal portions",
      "Pound into powder; before an attack, take 0.5 qian bi with fermented-bean water.",
    ],
  },
  "310": {
    name: "Chai Hu Gui Jiang Tang",
    syndrome:
      "Chu paint (washed to remove fishy odor), mica (burned two days and nights), dragon bone—equal portions\nPound into powder; before an attack, take 0.5 qian bi with fermented-bean water.",
    composition: [
      "Bupleurum 0.5 jin, cinnamon twig 3 liang, dried ginger 2 liang, trichosanthes root 4 liang, scutellaria 3 liang",
      "Licorice root 2 liang (stir-fried), oyster shell 2 liang (dry-fried)",
      "Decoct the seven ingredients with 1 dou water to obtain 6 sheng; remove dregs and boil again to 3 sheng; take warm 1 sheng three times daily; slight vexation after the first dose; sweating after the second brings recovery.",
    ],
  },
  "311": {
    name: "Huang Qi Gui Zhi Wu Wu Tang",
    syndrome:
      "In blood impediment, both yin and yang are faint; or the cun and guan positions are faint and the chi is small and tight—with external signs of insensate body as in wind impediment—Huang Qi Gui Zhi Wu Wu Tang is indicated.",
    composition: [
      "Astragalus 3 liang, cinnamon twig 3 liang, peony 3 liang, fresh ginger 6 liang, jujube 12 pieces",
      "Decoct the five ingredients with 6 sheng water to obtain 2 sheng; take warm 7 ge three times daily.",
    ],
  },
  "312": {
    name: "Gui Zhi Long Gu Mu Li Tang",
    syndrome:
      "In seminal-loss families, Shaoyin pulse is wiry and urgent, cold at the penis, dizziness, hair falling; if the pulse is extremely deficient, slow and hollow—this is clear grain, blood loss, and seminal loss. When the pulse shows hollow, moving, faint, and tight together—men lose semen, women dream of intercourse—Gui Zhi Long Gu Mu Li Tang is indicated; Tian Xiong San also treats it.",
    composition: [
      "Cinnamon twig 3 liang, peony 3 liang, licorice root 2 liang (stir-fried), fresh ginger 3 liang, jujube 12 pieces",
      "Dragon bone 3 liang, oyster shell 3 liang",
      "Decoct the seven ingredients with 7 sheng water to obtain 3 sheng; remove dregs and take warm in three doses.",
    ],
  },
  "313": {
    name: "Tian Xiong San",
    syndrome:
      "Cinnamon twig 3 liang, peony 3 liang, licorice root 2 liang (stir-fried), fresh ginger 3 liang, jujube 12 pieces\nDragon bone 3 liang, oyster shell 3 liang\nDecoct the seven ingredients with 7 sheng water to obtain 3 sheng; remove dregs and take warm in three doses.",
    composition: [
      "Aconite kusnezoffii (tian xiong) 3 liang (blast-fried), white atractylodes 8 liang, cinnamon twig 6 liang, dragon bone 3 liang",
      "Pound into powder; take 0.5 qian bi with wine three times daily; if not effective, gradually increase until effective.",
    ],
  },
  "314": {
    name: "Xiao Jian Zhong Tang",
    syndrome:
      "In deficiency taxation with abdominal urgency, palpitations, nosebleed, abdominal pain, dream-emission, sore limbs, burning hands and feet, dry throat and mouth—Xiao Jian Zhong Tang is indicated.",
    composition: [
      "Cinnamon twig 3 liang, peony 6 liang, licorice root 3 liang (stir-fried), fresh ginger 3 liang, jujube 12 pieces, malt sugar 1 sheng",
      "Decoct the six ingredients with 7 sheng water to obtain 3 sheng; remove dregs, add malt sugar, dissolve over gentle fire, and take warm 1 sheng three times daily.",
    ],
  },
  "315": {
    name: "Huang Qi Jian Zhong Tang",
    syndrome:
      "In deficiency taxation with abdominal urgency and various insufficiencies—Huang Qi Jian Zhong Tang is indicated.",
    composition: [
      "The preceding Xiao Jian Zhong Tang plus astragalus 1.5 liang; if short breath and chest fullness, add fresh ginger 1 liang; if abdominal fullness, remove jujube and add poria 1.5 liang; if constipation, remove jujube and add immature bitter orange 1.5 liang; if lung qi is damaged, add pinellia 3 liang",
      "For deficiency-taxation lumbar pain, lower abdominal spasm, and difficult urination—Shen Qi Wan is indicated.",
    ],
  },
  "316": {
    name: "Shen Qi Wan",
    syndrome:
      "In deficiency taxation, lumbar pain, lower abdominal urgency, and difficult urination—Shen Qi Wan is indicated.",
    composition: [
      "Rehmannia 8 liang, Chinese yam 4 liang, cornus 4 liang, alisma 3 liang, moutan bark 3 liang",
      "Poria 3 liang, cinnamon twig 1 liang, aconite 1 piece (blast-fried)",
      "Pound, sift, refine with honey into pills the size of a scholar tree seed; take 15 pills with wine, gradually increasing to 25; twice daily; plain water if one cannot drink wine.",
    ],
  },
  "317": {
    name: "Suan Zao Ren Tang",
    syndrome:
      "In deficiency taxation with vexation and inability to sleep—Suan Zao Ren Tang is indicated.",
    composition: [
      "Sour jujube seed 2 sheng, licorice root 1 liang, anemarrhena 2 liang, poria 2 liang, chuanxiong 1 liang",
      "Decoct sour jujube with 8 sheng water to obtain 6 sheng; add the other medicinals and boil to 3 sheng; remove dregs and take warm 1 sheng three times daily.",
    ],
  },
  "318": {
    name: "Xiao Shi Fan Shi San",
    syndrome:
      "In female overexertion (nu lao): urgent bladder, lower abdominal fullness, yellowing of the whole body, black on the forehead, heat under the feet, the abdomen swollen as with water, loose black stool, and chest fullness—difficult to treat—Xiao Shi Fan Shi San is indicated.",
    composition: [
      "Saltpeter (dry-fried yellow), alum (burned)—equal portions",
      "Make into powder; mix with barley gruel and take 1 square-inch spoonful three times daily; black stool and yellow urine are the expected signs.",
    ],
  },
  "319": {
    name: "Shi Zao Tang",
    syndrome:
      "In coughers, when the pulse is wiry—this means there is water—Shi Zao Tang is indicated.",
    composition: [
      "Genkwa flower (dry-fried), kansui, euphorbia—equal portions",
      "Pound and sift; with 1 sheng 5 ge water first boil ten fat jujubes to obtain 8 ge; remove dregs, add powder—the strong take 1 qian bi, the weak 0.5 qian bi; take warm at dawn; if no downward movement, next day add half a qian bi; when rapid drainage occurs, nourish with thin congee.",
    ],
  },
  "320": {
    name: "She Gan Ma Huang Tang",
    syndrome:
      "Cough with rebellious qi, water-cock sound in the throat—She Gan Ma Huang Tang is indicated.",
    composition: [
      "Belamcanda 3 liang, ephedra 3 liang, pinellia 0.5 sheng, schisandra 0.5 sheng, fresh ginger 4 liang",
      "Asarum 3 liang, jujube 7 pieces",
      "Decoct the seven ingredients with 1 dou 2 sheng water; first boil ephedra, skim foam, add other medicinals, boil to 3 sheng; take warm in three doses.",
    ],
  },
};

// Part 2: entries 321-350 (appended below in same file via read+patch or continuation)
// For build, we import part2
import { T2 } from "./build-en-out-4-part2.mjs";

Object.assign(T, T2);

const out = {};
for (const row of batch) {
  const id = String(row.id);
  const meta = formulas.find((f) => f.id === row.id);
  const tr = T[id];
  if (!tr) {
    console.error("missing translation", id);
    process.exit(1);
  }
  out[id] = {
    name: tr.name,
    syndrome: tr.syndrome,
    composition: tr.composition,
    system: SYSTEM_EN[meta?.system] || meta?.system || "",
    chapter: CHAPTER_EN[meta?.chapter] || meta?.chapter || "",
  };
}

const outPath = path.join(ROOT, "_en_out_4.json");
fs.writeFileSync(outPath, JSON.stringify(out, null, 2) + "\n", "utf8");
console.log(outPath, Object.keys(out).length);