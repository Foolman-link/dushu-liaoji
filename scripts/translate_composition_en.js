/** Translate classical composition lines to English (herb pinyin + Han doses). */

const HERBS = [
  ["太乙禹余糧", "Taiyi Yuyuliang"],
  ["禹余糧", "Yuyuliang"],
  ["猪苓", "Zhuling"],
  ["麦门冬", "Maidong"],
  ["麻子仁", "Maziren"],
  ["茵陈蒿", "Yinchenhao"],
  ["梓白皮", "Zipi"],
  ["香豉", "Xiangchi"],
  ["旋覆花", "Xuanfuhua"],
  ["代赭石", "Daizheshi"],
  ["赤石脂", "Chishizhi"],
  ["栝蒌根", "Gualou gen"],
  ["栝蒌实", "Gualou shi"],
  ["牡丹皮", "Mudanpi"],
  ["吴茱萸", "Wuzhuyu"],
  ["赤小豆", "Chixiaodou"],
  ["桂枝", "Guizhi"],
  ["甘草", "Gancao"],
  ["龙骨", "Longgu"],
  ["牡蛎", "Muli"],
  ["人参", "Renshen"],
  ["水蛭", "Shuizhi"],
  ["蝱虫", "Mengchong"],
  ["桃仁", "Taoren"],
  ["大黄", "Dahuang"],
  ["生姜", "Shengjiang"],
  ["大枣", "Dazao"],
  ["当归", "Danggui"],
  ["枳实", "Zhishi"],
  ["连軺", "Lianqiao"],
  ["连翹", "Lianqiao"],
  ["阿胶", "Ejiao"],
  ["半夏", "Banxia"],
  ["黄连", "Huanglian"],
  ["茯苓", "Fuling"],
  ["百合", "Baihe"],
  ["貝母", "Beimu"],
  ["贝母", "Beimu"],
  ["桔梗", "Jiegeng"],
  ["葶苈", "Tingli"],
  ["白术", "Baizhu"],
  ["干姜", "Ganjiang"],
  ["厚朴", "Houpu"],
  ["芒硝", "Mangxiao"],
  ["杏仁", "Xingren"],
  ["甘遂", "Gansui"],
  ["泽泻", "Zexie"],
  ["柴胡", "Chaihu"],
  ["黄芩", "Huangqin"],
  ["芍药", "Shaoyao"],
  ["文蛤", "Wen'e"],
  ["麻黄", "Mahuang"],
  ["石膏", "Shigao"],
  ["芫花", "Yuanhua"],
  ["大戟", "Daji"],
  ["知母", "Zhimu"],
  ["粳米", "Jingmi"],
  ["麻仁", "Maren"],
  ["地黄", "Dihuang"],
  ["栀子", "Zhizi"],
  ["黄柏", "Huangbai"],
  ["乱髮", "Luanfa"],
  ["亂髮", "Luanfa"],
  ["豬膏", "Zhugao"],
  ["猪膏", "Zhugao"],
  ["硝石", "Xiaoshi"],
  ["黄芪", "Huangqi"],
  ["饴糖", "Yitang"],
  ["胶饴", "Jiaoyi"],
  ["蜀椒", "Shujiao"],
  ["乌梅", "Wumei"],
  ["乌梅三百枚", "Wumei 300 pieces"],
  ["竹叶", "Zhuye"],
  ["竹茹", "Zhuru"],
  ["薏苡", "Yiyi"],
  ["防己", "Fangji"],
  ["香蒲", "Xiangpu"],
  ["秦皮", "Qinpi"],
  ["牡蛎", "Muli"],
  ["鸡子黄", "Jidan huang"],
  ["雞子黄", "Jidan huang"],
  ["皂荚", "Zaojia"],
  ["蒲灰", "Puhui"],
  ["白蜜", "Baimi"],
  ["瓜蒂", "Guadi"],
  ["附子", "Fuzi"],
  ["细辛", "Xixin"],
  ["葛根", "Gegen"],
  ["滑石", "Huashi"],
  ["五味子", "Wuweizi"],
  ["豉", "Chi"],
];

const NUM = {
  一: 1,
  二: 2,
  三: 3,
  四: 4,
  五: 5,
  六: 6,
  七: 7,
  八: 8,
  九: 9,
  十: 10,
  半: "0.5",
};

function parseCnNum(s) {
  if (/^\d+$/.test(s)) return s;
  if (s === "半") return "0.5";
  if (s.endsWith("两半")) {
    const d = NUM[s[0]];
    return d ? `${d}.5` : s;
  }
  if (s.includes("十")) {
    if (s === "十") return "10";
    if (s.startsWith("十")) return String(10 + (NUM[s[1]] || 0));
    if (s.endsWith("十")) return String((NUM[s[0]] || 0) * 10);
    const [a, , b] = s.match(/^(.?)十(.?)$/) || [];
    if (a !== undefined)
      return String((a ? NUM[a] : 1) * 10 + (b ? NUM[b] : 0));
  }
  return NUM[s] !== undefined ? String(NUM[s]) : s;
}

function normUnits(text) {
  return (
    text
      .replace(/一两半/g, "1.5两")
      .replace(/半斤/g, "0.5斤")
      .replace(/半升/g, "0.5升")
      .replace(/六合/g, "6合")
      .replace(/十八銖/g, "18铢")
      .replace(/一两六銖/g, "1两6铢")
      .replace(/二合半/g, "2.5合")
  );
}

const UNIT = {
  两: "liang",
  斤: "jin",
  升: "sheng",
  合: "ge",
  枚: "pieces",
  个: "pieces",
  铢: "zhu",
  錢: "qian",
  钱: "qian",
  分: "fen",
  斗: "dou",
};

const PREP = [
  [/各等分別搗为散/g, "each in equal parts, pound separately into powder"],
  [/酒洗/g, "wine-washed"],
  [/去皮尖/g, "skin and tips removed"],
  [/去皮破八片/g, "bark removed, broken into eight pieces"],
  [/生用去皮破八片/g, "raw, bark removed, broken into eight pieces"],
  [/去皮/g, "bark removed"],
  [/去翅足/g, "wings and legs removed"],
  [/去节/g, "nodes removed"],
  [/去目汗/g, "eyes removed and sweated"],
  [/洗去沫/g, "washed of foam"],
  [/碎棉裹/g, "crushed and cotton-wrapped"],
  [/棉裹/g, "cotton-wrapped"],
  [/别煮取汁/g, "decocted separately for juice"],
  [/一錢匕/g, "1 qian bi"],
  [/半錢匕/g, "0.5 qian bi"],
  [/方寸匕/g, "1 fangcun bi"],
  [/一方寸匕/g, "1 fangcun bi"],
  [/大者一枚/g, "one large fruit"],
  [/如雞子大三枚/g, "three pieces egg-sized"],
  [/炙/g, "blast-fried"],
  [/熬/g, "decocted"],
  [/炮/g, "blast-processed"],
  [/洗/g, "washed"],
  [/擘/g, "split"],
  [/碎/g, "crushed"],
  [/切/g, "sliced"],
  [/生梓白皮/g, "fresh Zipi"],
];

function dosesToEn(text) {
  return text.replace(
    /(\d+(?:\.\d+)?|[一二三四五六七八九十两半]+)(两|斤|升|合|枚|个|铢|斗)/g,
    (_, n, u) => `${parseCnNum(n)} ${UNIT[u] || u}`,
  );
}

function translateIngredients(line) {
  let t = normUnits(line.trim());
  const list = [...HERBS].sort((a, b) => b[0].length - a[0].length);
  for (const [cn, en] of list) {
    t = t.split(cn).join(`${en} `);
  }
  for (const [re, rep] of PREP) t = t.replace(re, `(${rep}) `);
  t = dosesToEn(t);
  t = t.replace(/\s+/g, " ").trim();
  return t;
}

function nIngredients(n) {
  return `The ${parseCnNum(n)} ingredients:`;
}

function translateMethod(line) {
  let t = normUnits(line.trim());
  t = t.replace(/^右([一二三四五六七八九十\d]+)味/, (_, n) => nIngredients(n));
  const list = [...HERBS].sort((a, b) => b[0].length - a[0].length);
  for (const [cn, en] of list) t = t.split(cn).join(en);

  const steps = [
    [/以水一斗二升/g, "In 12 sheng of water"],
    [/以水一斗/g, "In 1 dou of water"],
    [/以水([零一二三四五六七八九十半\d.]+)升/g, (_, n) =>
      `In ${parseCnNum(n)} sheng of water`,
    ],
    [/以潦水一斗/g, "In 1 dou of rainwater"],
    [/以甘瀾水一斗/g, "In 1 dou of Ganlan water"],
    [/以清酒([零一二三四五六七八九十半\d.]+)升/g, (_, n) =>
      `In ${parseCnNum(n)} sheng of clear wine`,
    ],
    [/以麻沸汤([零一二三四五六七八九十半\d.]+)升/g, (_, n) =>
      `In ${parseCnNum(n)} sheng of scalding-hot water`,
    ],
    [/以沸汤和一方寸匕/g, "Mix 1 fangcun bi with boiling water"],
    [/汤用五合調服/g, "Take with 5 ge of accompanying decoction"],
    [/煮米熟汤成/g, "cook until the rice is done"],
    [/先煮茯苓減二升/g, "first decoct Fuling and reduce by 2 sheng"],
    [/先煮葛根減二升/g, "first decoct Gegen and reduce by 2 sheng"],
    [/先煮麻黄減二升去上沫/g, "first decoct Mahuang, reduce by 2 sheng, skim froth"],
    [/先煮麻黄再沸去上沫/g, "first decoct Mahuang until boiling again, skim froth"],
    [/先煮茵陈減六升/g, "first decoct Yinchenhao and reduce by 6 sheng"],
    [/先煮栝蒌取三升/g, "first decoct Gualou to 3 sheng"],
    [/先煮栀子取二升半/g, "first decoct Zhizi to 2.5 sheng"],
    [/先煮三物取二升/g, "first decoct three ingredients to 2 sheng"],
    [/先煮四味取二升/g, "first decoct four ingredients to 2 sheng"],
    [/先煮四味取五升/g, "first decoct four ingredients to 5 sheng"],
    [/先煮三味取五升/g, "first decoct three ingredients to 5 sheng"],
    [/先煮二物取五升/g, "first decoct two ingredients to 5 sheng"],
    [/先煮二物至一升/g, "decoct two ingredients to 1 sheng"],
    [/先煮大黄取二升/g, "first decoct Dahuang to 2 sheng"],
    [/先煮三味/g, "first decoct three ingredients"],
    [/納諸药|纳诸药/g, "add the other medicinals"],
    [/納胶烊消|纳胶烊消|納蜜|纳蜜/g, "add Ejiao/honey until melted"],
    [/納芒硝|纳芒硝/g, "add Mangxiao"],
    [/納甘遂末/g, "add Gansui powder"],
    [/納附子汁/g, "add Fuzi juice"],
    [/納白蜜烊消/g, "add white honey until melted"],
    [/納胶饴|纳胶饴/g, "add maltose"],
    [/納硝/g, "add saltpeter (Xiaoshi)"],
    [/納香豉/g, "add fermented beans (Xiangchi)"],
    [/納大黄/g, "add Dahuang"],
    [/更煮取三升/g, "decoct again to 3 sheng"],
    [/更煮取二升/g, "decoct again to 2 sheng"],
    [/再煮取三升/g, "re-decoct to 3 sheng"],
    [/煮取三升/g, "decoct to 3 sheng"],
    [/煮取二升/g, "decoct to 2 sheng"],
    [/煮取六升/g, "decoct to 6 sheng"],
    [/煮取四升/g, "decoct to 4 sheng"],
    [/煮取一升二合/g, "decoct to 1 sheng 2 ge"],
    [/煮取一升半/g, "decoct to 1.5 sheng"],
    [/煮一丸取七合/g, "decoct one pill to obtain 7 ge"],
    [/煮二沸/g, "boil twice"],
    [/更上微火一二沸/g, "return to gentle heat for one or two boils"],
    [/更上微火一两沸/g, "return to gentle heat for one or two boils"],
    [/去滓/g, "; strain"],
    [/温服一升/g, "; take 1 sheng warm"],
    [/温服七合/g, "; take 7 ge warm"],
    [/温服八合/g, "; take 8 ge warm"],
    [/温顿服之/g, "; take warm in one dose"],
    [/分温再服/g, "; divide and take warm twice"],
    [/分温三服/g, "; divide and take warm three times"],
    [/分温二服/g, "; divide in two warm doses"],
    [/分二服温进一服/g, "; divide into two doses, take the first warm"],
    [/日三服/g, ", three times daily"],
    [/日再服/g, ", twice daily"],
    [/夜一服/g, ", once at night"],
    [/夜三服/g, ", three doses at night"],
    [/日三夜二/g, ", three doses by day and two at night"],
    [/半日服盡/g, "; finish within half a day"],
    [/平旦服/g, "; take at dawn"],
    [/顿服/g, "; take in one dose"],
    [/不下更服/g, "; if no effect, repeat dose"],
    [/得下余勿服/g, "; stop after purging; do not take the remainder"],
    [/快利止后服/g, "; stop after prompt diarrhea"],
    [/得快吐者止后服/g, "; stop when vomiting is prompt"],
    [/一宿乃下/g, "; purging within one night"],
    [/取下为度/g, "; continue until the desired effect"],
    [/禁忌如药法/g, "; observe usual contraindications"],
    [/晬时当下血/g, "; blood should descend within one day"],
    [/搗分四丸/g, "Pound and divide into four pills"],
    [/为散/g, "Make into powder"],
    [/白饮和服方寸匕/g, "Mix with plain water and take 1 fangcun bi"],
    [/白饮和方寸匕服之/g, "Mix 1 fangcun bi with plain water and take"],
    [/更于臼中杵之/g, "Pound further in a mortar"],
    [/多饮暖水汗出愈/g, "Drink plenty of warm water; sweat brings recovery"],
    [/发黄者加茵陈蒿十分/g, "If jaundice, add one-tenth Yinchenhao"],
    [/甚者加人参三两/g, "In severe cases add Renshen 3 liang"],
    [/若不下者更服/g, "If no effect, repeat dose"],
    [/初服微烦复服汗出便愈/g, "Mild vexation at first dose; after another dose, sweat and recovery"],
    [/初服更衣者停后服不爾者盡饮之/g, "If bowel movement after first dose, stop further doses; otherwise drink all"],
    [/若渴去半夏加栝蒌根三两/g, "If thirsty, remove Banxia and add Gualou gen 3 liang"],
    [/若微利若噎者去麻黄加附子一枚炮/g, "If slight diarrhea or choking, remove Mahuang and add one blast-processed Fuzi"],
    [/若小便不利少腹满者去麻黄加茯苓四两/g, "If difficult urination with lower abdominal fullness, remove Mahuang and add Fuling 4 liang"],
    [/若喘者加杏仁半升去皮尖/g, "If wheezing, add Xingren 0.5 sheng, skin and tips removed"],
    [/假令汗出已腹中痛者与芍药三两/g, "If after sweating abdominal pain remains, give Shaoyao 3 liang"],
    [/漬之须臾絞去滓/g, "Steep briefly, wring, and strain"],
    [/切三味/g, "Slice three ingredients"],
    [/和膏煎之髮消药成分再服病从小便出/g, "Decoct with lard until hair dissolves; take twice; disease exits through urination"],
    [/蜜为丸如梧桐子大饮服十丸日三服漸加以知为度/g, "Pills with honey, Firmiana-seed sized; take 10 pills with water three times daily, gradually increase as appropriate"],
    [/搗篩二味納杏仁芒硝合研如脂和散取如彈丸一枚別搗甘遂末一方寸匕白蜜二合水二升煮取一升去滓温顿服之/g, "Sift two ingredients; add Xingren and Mangxiao, grind to a lard-like mix; one bullet-sized dose; separately pound Gansui powder 1 fangcun bi; white honey 2 ge; 2 sheng water to 1 sheng; strain; take warm in one dose"],
    [/以水一升半先煮大枣肥者十枚取八合去滓納药末强人服一錢匕羸人服半錢匕温服之/g, "1.5 sheng water; first decoct ten large jujubes to 8 ge; strain; add powder—robust persons take 1 qian bi, weak persons 0.5 qian bi; take warm"],
    [/杵为散以香豉七合煮取汁和散一錢匕温服之不吐稍加得吐止后服/g, "Pound to powder; decoct 7 ge fermented beans for juice; mix with 1 qian bi powder; take warm; if no vomiting, increase slightly; stop when vomiting occurs"],
    [/各別搗篩为散已合治之取一錢匕以香豉一合用热汤七合煮作稀糜去滓取汁和散温頓服之不吐者少少加得快吐乃止諸亡血虚家不可与/g, "Pound and sift separately into powder, mix together; take 1 qian bi; decoct 1 ge fermented beans in 7 ge hot water to thin gruel; strain; mix with powder; take warm in one dose; if no vomiting, increase gradually; stop when vomiting is prompt; do not give to depleted blood households"],
    [/一服后如人行四五里再进一服/g, "After one dose, when one has walked four or five li, take another dose"],
    [/小便当利尿如皂莢汁狀色正赤一宿病減黄从小便去也/g, "Urination should resemble gleditsia-juice in color; within one night the disease lessens and yellow exits through urine"],
    [/如一炊頃可饮粥二升后更服当一日食糜粥温覆之/g, "After one meal's cooking-time, may drink 2 sheng congee; take again; that day eat thin congee and keep warm"],
    [/分温三服一服后如人行四五里再进一服/g, "Divide into three warm doses; after one dose and a walk of four or five li, take another dose"],
  ];

  for (const [re, rep] of steps) t = t.replace(re, rep);
  t = dosesToEn(t);
  t = t.replace(/\s+/g, " ").trim();
  return t;
}

function polishEn(s) {
  return (
    s
      .replace(/甚者加Renshen\s*3\s*liang/gi, "; in severe cases add Renshen 3 liang")
      .replace(/甚者加人参三两/g, "; in severe cases add Renshen 3 liang")
      .replace(/发黄者加茵陈蒿十分/g, "; if jaundice, add one-tenth Yinchenhao")
      .replace(/(:)([A-Z])/g, "$1 $2")
      .replace(/water(decoct|煮)/gi, "water; $1")
      .replace(/decoct to/g, " decoct to")
      .replace(/先煮/g, "; first decoct ")
      .replace(/納|纳/g, "; add ")
      .replace(/再煎/g, "; re-decoct")
      .replace(/取(\d)/g, " obtain $1")
      .replace(/服之/g, "; take")
      .replace(/得/g, "; ")
      .replace(/如/g, "; if ")
      .replace(/搗/g, "pound ")
      .replace(/篩/g, "sift ")
      .replace(/合研如脂和散/g, "grind together to a lard-like powder")
      .replace(/彈丸/g, "bullet-sized dose")
      .replace(/別搗/g, "; separately pound ")
      .replace(/末/g, " powder")
      .replace(/温頓服之/g, "; take warm in one dose")
      .replace(/減/g, "reduce ")
      .replace(/([\u4e00-\u9fff]+)/g, "")
      .replace(/\s+/g, " ")
      .replace(/ ;/g, ";")
      .trim()
  );
}

function translateComposition(lines) {
  return lines.map((line) => {
    const s = line.trim();
    let out;
    if (/^右|^若|^假令|^服|^用/.test(s) || /为散|捣|杵/.test(s)) {
      out = translateMethod(s);
    } else {
      out = translateIngredients(s);
    }
    return polishEn(out);
  });
}

module.exports = { translateComposition };