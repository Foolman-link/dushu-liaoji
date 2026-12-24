import { LILIFA_AUTO_FRAMES } from "./lilifa-auto";

export type LilifaBriefData = {
  id: string;
  topic: string;
  overview: string;
  core: string;
  directions: {
    title: string;
    mechanism: string;
    signs: string;
    formula: string;
    alts?: string;
  }[];
  triage: { when: string; then: string }[];
  formulas: { when: string; formula: string; note?: string }[];
  remind: string;
  preferNames: string[];
};

export type FrameDef = {
  id: string;
  keys: string[];
  zh: LilifaBriefData;
  en: LilifaBriefData;
};

const REMIND_ZH =
  "以上为理法主方方向；实际仍需合脉症与虚实再定剂量加减。";
const REMIND_EN =
  "Directional leads only—one direction at a time; refine with pulse and accompanying signs.";

function enBrief(
  id: string,
  topic: string,
  overview: string,
  core: string,
  directions: LilifaBriefData["directions"],
  triage: LilifaBriefData["triage"],
  formulas: LilifaBriefData["formulas"],
  preferNames: string[],
): LilifaBriefData {
  return {
    id,
    topic,
    overview,
    core,
    directions,
    triage,
    formulas,
    remind: REMIND_EN,
    preferNames,
  };
}

/** 脚冷 */
const FOOT_COLD_ZH: LilifaBriefData = {
  id: "foot-cold",
  topic: "脚冷",
  overview:
    "脚冷在桂林古本理法里，最常见是阳气不到足部——少阴肾阳不足或太阴脾阳不足。",
  core:
    "肾阳温煦下焦、推动阳气下行；脾阳运化水湿、布散阳气到四肢。脚冷=阳气下不去、到不了，或被寒湿阻滞。",
  directions: [
    {
      title: "少阴为主（最常见）",
      mechanism: "肾阳虚，下焦温煦减弱。",
      signs: "脚冷、怕冷、腰膝酸冷、夜尿多、脉沉细。",
      formula: "温肾阳 → 肾气丸（重则四逆／附子汤）",
    },
    {
      title: "太阴为主",
      mechanism: "脾阳虚，阳气不能达四肢。",
      signs: "脚冷 + 腹胀、便溏、不欲食、身重。",
      formula: "温中健脾 → 理中汤",
    },
    {
      title: "寒湿阻滞",
      mechanism: "下焦寒湿阻阳。",
      signs: "脚冷沉重、水肿、苔白腻。",
      formula: "温阳利水 → 真武／苓桂术甘",
    },
    {
      title: "血虚不荣",
      mechanism: "血少不能载阳达末端。",
      signs: "脚冷 + 心慌、失眠、唇淡。",
      formula: "先补血 → 炙甘草汤",
    },
    {
      title: "厥阴寒",
      mechanism: "肝经寒凝下焦。",
      signs: "脚冷 + 小腹冷痛、痛经。",
      formula: "温厥阴 → 当归四逆／温经汤",
    },
  ],
  triage: [
    { when: "脚冷 + 怕冷、腰冷、夜尿多", then: "少阴 → 肾气丸" },
    { when: "脚冷 + 腹不适、便溏", then: "太阴 → 理中汤" },
    { when: "脚冷 + 心慌失眠、面淡", then: "血虚 → 炙甘草汤" },
    { when: "脚冷 + 水肿、苔白腻", then: "寒湿 → 真武／苓桂" },
  ],
  formulas: [
    { when: "少阴肾阳虚", formula: "肾气丸", note: "厥冷明显 → 四逆／附子汤" },
    { when: "太阴脾阳虚", formula: "理中汤" },
    { when: "血虚", formula: "炙甘草汤" },
    { when: "寒湿水饮", formula: "真武汤或苓桂术甘汤" },
  ],
  remind: REMIND_ZH,
  preferNames: [
    "肾气丸",
    "四逆汤",
    "附子汤",
    "理中汤",
    "真武汤",
    "苓桂术甘",
    "炙甘草汤",
    "当归四逆",
    "温经汤",
  ],
};

/** 头晕目眩 */
const DIZZY_ZH: LilifaBriefData = {
  id: "dizziness",
  topic: "头晕／目眩",
  overview:
    "头晕目眩在古本里，多从水饮上犯、血虚失养，或外感少阳枢机不利来看。",
  core:
    "清阳当升、浊阴当降。水饮停中则起则眩；血虚则窍失养；外感少阳则头目不清而见一症即可。",
  directions: [
    {
      title: "水饮／痰饮（常见）",
      mechanism: "心下有痰饮，清阳被阻。",
      signs: "头眩、起则眩、胸胁支满、苔滑。",
      formula: "化饮 → 苓桂术甘／泽泻汤／真武",
    },
    {
      title: "血虚失养",
      mechanism: "营血不足，头目失荣。",
      signs: "头晕 + 心慌、面淡、月经量少、脉细。",
      formula: "养血 → 炙甘草／当归芍药等",
    },
    {
      title: "外感少阳",
      mechanism: "枢机不利，但见一症便是。",
      signs: "头晕伴恶寒发热、口苦、咽干、流鼻涕。",
      formula: "和解少阳 → 小柴胡加减",
    },
  ],
  triage: [
    { when: "起则眩、胸满、苔滑", then: "水饮 → 苓桂／泽泻" },
    { when: "头晕 + 心慌面淡", then: "血虚 → 炙甘草类" },
    { when: "头晕 + 恶寒发热流涕", then: "外感 → 小柴胡加减" },
  ],
  formulas: [
    { when: "水饮", formula: "苓桂术甘汤或泽泻汤" },
    { when: "血虚", formula: "炙甘草汤" },
    { when: "外感", formula: "小柴胡汤加减" },
  ],
  remind: REMIND_ZH,
  preferNames: ["苓桂术甘", "泽泻汤", "真武汤", "炙甘草汤", "小柴胡汤", "当归芍药"],
};

/** 小青龙：表寒 + 心下／肺中水气、肺寒 */
const XIAO_QINGLONG_ZH: LilifaBriefData = {
  id: "xiao-qinglong",
  topic: "小青龙汤",
  overview:
    "小青龙汤专治「伤寒表不解，心下有水气」——表寒未罢，水气停于心下／肺，干呕发热而咳；理法上亦常用于肺寒（鼻炎、流清涕、遇寒咳喘）。",
  core:
    "麻黄、桂枝解表散寒；干姜、细辛、半夏温化寒饮；五味子、芍药敛肺护阴，防发越太过。表寒与里饮同见时，一方兼顾；无表证而肺寒明显时，麻黄宜轻，取其发阳解肺寒。",
  directions: [
    {
      title: "表寒 + 心下有水气（正局）",
      mechanism: "太阳表邪未解，水气停心下，上犯则咳呕。",
      signs: "发热恶寒、干呕、咳，或渴、或利、或噎、或小便不利、少腹满、或喘。",
      formula: "小青龙汤（随证加减麻黄、半夏、附子、茯苓、杏仁等）",
    },
    {
      title: "肺寒／寒痰（常见今用）",
      mechanism: "肺气虚寒，津液停为寒痰；遇寒加重。",
      signs: "咳喘遇寒重、流清涕、鼻炎、脉偏弦或浮；可无明显大热。",
      formula: "小青龙汤（无表证时麻黄少用）；善后可转理中丸温养",
    },
    {
      title: "咳逆倚息不得卧",
      mechanism: "寒饮射肺，气逆难卧。",
      signs: "咳逆倚息、不得卧、脉浮弦。",
      formula: "小青龙汤（咳嗽水饮篇）",
    },
    {
      title: "鉴别（勿混）",
      mechanism: "同是咳，病位与寒热不同则方不同。",
      signs: "腥臭脓痰／肺痈 → 桔梗汤；先脉浮后咳之表咳亦可参小青龙；悬饮内痛脉沉弦 → 十枣汤；虚咳多汗脉浮 → 桂枝加厚朴杏子等。",
      formula: "先辨寒饮／痈脓／悬饮／虚喘，再定方",
    },
  ],
  triage: [
    { when: "表不解 + 干呕发热而咳／喘", then: "小青龙汤" },
    { when: "鼻炎、流清涕、遇寒咳喘（肺寒）", then: "小青龙（麻黄宜轻）→ 理中善后" },
    { when: "咳逆倚息不得卧、脉浮弦", then: "小青龙汤" },
    { when: "吐腥臭浓痰如米粥", then: "勿套小青龙 → 桔梗汤方向" },
  ],
  formulas: [
    {
      when: "表寒里饮正局",
      formula: "小青龙汤",
      note: "渴去半夏加栝蒌根；微利／噎去麻黄加附子；小便不利少腹满去麻黄加茯苓；喘加杏仁",
    },
    { when: "肺寒鼻炎咳喘", formula: "小青龙汤", note: "无表证麻黄二三克即可；后可用理中丸保养" },
    { when: "肺胀兼寒（进阶）", formula: "小青龙加石膏汤", note: "与越婢加半夏汤鉴别选用" },
  ],
  remind: REMIND_ZH,
  preferNames: ["小青龙汤", "小青龙加石膏汤", "小青龙"],
};

/** 桂枝汤：解肌，太阳中风有汗，营卫不和 */
const GUIZHI_ZH: LilifaBriefData = {
  id: "guizhi",
  topic: "桂枝汤",
  overview:
    "桂枝汤本为解肌，专治太阳中风——阳浮而阴弱，发热、汗自出、恶风；亦治营卫不谐的常自汗，复发其汗则营卫和。",
  core:
    "桂枝通阳解肌，芍药敛阴和营，炙甘草、生姜、大枣安中。服后啜热稀粥、温覆，取遍身漐漐微似有汗；汗出如水流漓则病不除。有汗、恶风、脉浮缓才是本方；无汗而脉浮紧不可与。",
  directions: [
    {
      title: "太阳中风（正局）",
      mechanism: "风伤卫，阳浮于外则热自发，阴弱不守则汗自出。",
      signs: "啬啬恶寒，淅淅恶风，翕翕发热，汗出，鼻鸣干呕，脉浮缓。",
      formula: "桂枝汤",
    },
    {
      title: "营卫不和、常自汗",
      mechanism: "荣行脉中、卫行脉外，卫不与荣相谐，腠理不固。",
      signs: "病人常自汗出，不必兼大热大恶寒。",
      formula: "桂枝汤（复发其汗，营卫和则愈）",
    },
    {
      title: "风湿在外",
      mechanism: "湿与风相搏，流于经络。",
      signs: "骨节烦疼，卧不欲食，脉浮缓、按之涩。",
      formula: "桂枝汤微发其汗，令风湿俱去",
    },
    {
      title: "仍是桂枝证，只须加减",
      mechanism: "表未解而津伤、项强或肺气上逆，不另起炉灶。",
      signs: "项背强几几而汗出恶风；发汗后漏汗不止、四肢微急；下之微喘而表未解；下后腹满时痛属太阴。",
      formula: "桂枝加葛根汤／桂枝加附子汤／桂枝加厚朴杏子汤／桂枝加芍药汤",
    },
    {
      title: "鉴别（勿用桂枝汤）",
      mechanism: "无汗、里热作喘、酒客不喜甘，或阴已伤而误攻表，都不是解肌证。",
      signs: "脉浮紧、发热、汗不出 → 麻黄汤；发汗或下后汗出而喘、无大热 → 麻黄杏仁甘草石膏汤，不可更行桂枝；酒客得之必呕；恶寒身痛、四肢不仁、脉浮细紧（寒气并）→ 桂枝麻黄各半汤；发热微恶寒、支节烦疼、微呕、心下支结（太阳少阳合病）→ 柴胡桂枝汤，不是单用桂枝汤；脚挛急、小便数而误攻表 → 先甘草干姜复阳，再芍药甘草。",
      formula: "先辨有汗无汗、表未解还是里热，再定方",
    },
  ],
  triage: [
    { when: "发热、汗出、恶风，脉浮缓", then: "桂枝汤" },
    { when: "常自汗，无明显大寒热", then: "桂枝汤（营卫不和）" },
    { when: "项背强几几，且汗出恶风", then: "桂枝加葛根汤" },
    { when: "发汗后漏汗不止、四肢微急", then: "桂枝加附子汤" },
    { when: "无汗、脉浮紧", then: "勿用桂枝 → 麻黄汤方向" },
    { when: "汗出而喘、无大热", then: "勿更行桂枝 → 麻黄杏仁甘草石膏汤" },
  ],
  formulas: [
    {
      when: "太阳中风、营卫不和、风湿微汗",
      formula: "桂枝汤",
      note: "啜热稀粥一升余，温覆取微似汗；一服汗出病差即停后服",
    },
    { when: "项背强几几、汗出恶风", formula: "桂枝加葛根汤", note: "覆取微似汗，不须啜粥" },
    { when: "发汗漏不止", formula: "桂枝加附子汤", note: "恶风、小便难、四肢微急难以屈伸" },
    { when: "下之微喘、表未解", formula: "桂枝加厚朴杏子汤" },
    { when: "下后腹满时痛属太阴", formula: "桂枝加芍药汤", note: "大实痛 → 桂枝加大黄汤" },
    { when: "发汗过多、心下悸欲按", formula: "桂枝甘草汤", note: "叉手自冒心，顿服" },
  ],
  remind: REMIND_ZH,
  preferNames: [
    "桂枝汤",
    "桂枝加葛根汤",
    "桂枝加附子汤",
    "桂枝加厚朴杏子汤",
    "桂枝加芍药汤",
    "桂枝加大黄汤",
    "桂枝甘草汤",
    "桂枝麻黄各半汤",
  ],
};

/** 黄连阿胶汤：少阴热化，心中烦不得卧 */
const HUANGLIAN_EJIAO_ZH: LilifaBriefData = {
  id: "huanglian-ejiao",
  topic: "黄连阿胶汤",
  overview:
    "黄连阿胶汤治少阴热化：少阴病得之二三日以上，心中烦、不得卧。肾阴不足，心火不下交于肾，不是表热，也不是腑实。",
  core:
    "黄连、黄芩清心火，芍药、阿胶、鸡子黄滋肾阴、养血。先煮连、芩、芍，去滓，纳阿胶烊尽，稍冷再纳鸡子黄搅匀温服。火不下、水不上，才是本方。",
  directions: [
    {
      title: "少阴热化（正局）",
      mechanism: "肾水亏，心火亢，热在阴分，扰乱心神。",
      signs: "心中烦，不得卧，得之二三日以上；可兼口燥咽干，脉细数。",
      formula: "黄连阿胶汤",
    },
    {
      title: "温病热入于里",
      mechanism: "伏气温病日久，热从气分转入阴分。",
      signs: "风温至十余日，脉沉而数，心烦不卧。误汗后大热、脉大而数仍在气分；大便燥实是腑实。",
      formula: "脉沉数、心烦不卧 → 黄连阿胶汤；大热脉大数 → 白虎汤；大实 → 承气",
    },
    {
      title: "秋温便脓血",
      mechanism: "秋温热在中，热伤阴血，下迫为脓血。",
      signs: "发热口渴，腹中热痛，下利便脓血，脉大而短涩。",
      formula: "地黄知母黄连阿胶汤；不便脓血 → 白虎汤",
    },
    {
      title: "伤暑中暍、血分亦热",
      mechanism: "暑热在气分，又入血分、伤阴。",
      signs: "发热，汗出，口渴，脉浮而大，名曰中暍。",
      formula: "白虎加人参黄连阿胶汤（黄连降血分热，阿胶补血补阴）",
    },
    {
      title: "鉴别（勿套黄连阿胶）",
      mechanism: "同是烦、不得眠，有余热留胸、水热互结、少阴寒化，不是阴虚火旺。",
      signs: "发汗吐下后虚烦不得眠、心中懊憹、反复颠倒 → 栀子豉汤；少阴下利六七日、咳而呕渴、心烦不得眠 → 猪苓汤；阳明脉浮发热、渴欲饮水、小便不利 → 亦猪苓汤；少阴口中和、背恶寒、但欲寐 → 附子汤，不可用黄连阿胶。",
      formula: "先辨热在阴分，还是余热、水饮或少阴寒化",
    },
  ],
  triage: [
    { when: "心中烦、不得卧，无大热大渴", then: "黄连阿胶汤" },
    { when: "温病十余日，脉沉数、心烦不卧", then: "黄连阿胶汤" },
    { when: "下利便脓血、腹热痛、脉大短涩", then: "地黄知母黄连阿胶汤" },
    { when: "伤暑汗出、脉浮大，血分亦热", then: "白虎加人参黄连阿胶汤" },
    { when: "虚烦懊憹、反复颠倒", then: "勿套 → 栀子豉汤" },
    { when: "口中和、背恶寒、但欲寐", then: "少阴寒化 → 附子汤" },
  ],
  formulas: [
    {
      when: "少阴热化、温病入里",
      formula: "黄连阿胶汤",
      note: "黄连四两、黄芩、芍药各二两、阿胶三两、鸡子黄二枚；胶烊尽后小冷再下鸡子黄",
    },
    {
      when: "秋温便脓血",
      formula: "地黄知母黄连阿胶汤",
      note: "不便脓血者改白虎汤",
    },
    {
      when: "伤暑中暍",
      formula: "白虎加人参黄连阿胶汤",
      note: "先煮至米熟，阿胶后下烊消",
    },
  ],
  remind: REMIND_ZH,
  preferNames: ["黄连阿胶汤", "地黄知母黄连阿胶汤", "白虎加人参黄连阿胶汤"],
};

/** 白虎：阳明气分热 */
const BAIHU_ZH: LilifaBriefData = {
  id: "baihu",
  topic: "白虎汤",
  overview:
    "白虎汤是阳明气分热的主方。脉大而数，或脉浮滑，发热、汗出、口渴、舌燥；里有热，表无寒。热不退、成腑实，才转承气。",
  core:
    "石膏、知母清气分之热，甘草、粳米护胃气。必见汗出、口渴、脉洪大或浮滑。无汗、身痛、脉紧不是白虎；脉沉数、心烦不卧是热入阴分，不是白虎。",
  directions: [
    {
      title: "阳明气分热（正局）",
      mechanism: "热盛于气分，逼津外泄。",
      signs: "发热，汗出，口渴，舌燥，脉大而数，或脉浮滑。表无寒。",
      formula: "白虎汤（不差，再考虑承气）",
    },
    {
      title: "里热而厥",
      mechanism: "热郁于里，阳气不能外达，所以肢冷而脉滑。",
      signs: "脉滑而厥，无少阴寒象。",
      formula: "白虎汤（里有热，不是四逆）",
    },
    {
      title: "中暍、津气已伤",
      mechanism: "暑热伤气伤津，单清气分不够。",
      signs: "汗出，恶寒，身热而渴；或脉浮而大，名曰中暍。",
      formula: "白虎加人参汤",
    },
    {
      title: "温疟、疸疟",
      mechanism: "但热不寒，热在气分而骨节不利，或阳独发而少气。",
      signs: "身无寒但热，骨节疼烦，时呕；或热而少气、烦闷、手足热。",
      formula: "白虎加桂枝汤或白虎加桂枝人参汤",
    },
    {
      title: "鉴别（勿套白虎）",
      mechanism: "同有热，有在阴分、在血、在肺、在表，不是气分大热。",
      signs: "脉沉而数、心烦不卧 → 黄连阿胶汤；下利便脓血 → 地黄知母黄连阿胶汤；汗出而喘、无大热 → 麻黄杏仁甘草石膏汤；无汗身痛而喘 → 麻黄汤。",
      formula: "先辨汗、渴、脉，再定是不是气分热",
    },
  ],
  triage: [
    { when: "发热汗出、口渴、脉大或浮滑", then: "白虎汤" },
    { when: "脉滑而厥，里有热", then: "白虎汤" },
    { when: "中暍，汗出恶寒、身热而渴", then: "白虎加人参汤" },
    { when: "但热不寒、骨节疼烦", then: "白虎加桂枝汤" },
    { when: "心烦不卧、脉沉数", then: "勿套白虎 → 黄连阿胶汤" },
    { when: "大便硬、潮热、腹满痛", then: "勿再守白虎 → 承气" },
  ],
  formulas: [
    { when: "气分大热", formula: "白虎汤", note: "石膏、知母、甘草、粳米；米熟汤成" },
    { when: "中暍津伤", formula: "白虎加人参汤" },
    { when: "温疟", formula: "白虎加桂枝汤" },
    { when: "疸疟、热而少气", formula: "白虎加桂枝人参汤" },
    { when: "温病留中焦、唇口干燥", formula: "白虎加地黄汤" },
  ],
  remind: REMIND_ZH,
  preferNames: [
    "白虎汤",
    "白虎加人参汤",
    "白虎加桂枝汤",
    "白虎加桂枝人参汤",
    "白虎加地黄汤",
  ],
};

/** 建中：小建中、黄芪建中、大建中 */
const JIANZHONG_ZH: LilifaBriefData = {
  id: "jianzhong",
  topic: "建中汤",
  overview:
    "小建中汤是桂枝汤倍芍药、加胶饴，甘温建中。阳脉涩、阴脉弦，腹中急痛，先与小建中；虚劳里急、诸不足，用黄芪建中。",
  core:
    "饴糖后下，微火烊消。甘能缓急、温能建中。呕家不可用，甜故也。气短胸满加生姜；腹满去大枣加茯苓；大便秘结去大枣加枳实。痛剧、有形突起，才是大建中，不是小建中。",
  directions: [
    {
      title: "腹中急痛（正局）",
      mechanism: "中虚，气血不荣，里急而痛。",
      signs: "阳脉涩，阴脉弦，法当腹中急痛。",
      formula: "先小建中汤；不差，再与小柴胡汤",
    },
    {
      title: "心中悸而烦",
      mechanism: "伤寒才二三日，里已虚，不是单解表。",
      signs: "心中悸而烦。",
      formula: "小建中汤",
    },
    {
      title: "虚劳诸不足",
      mechanism: "里急之外，气亦不足。",
      signs: "虚劳里急，诸不足。可兼气短、胸满、腹满。",
      formula: "黄芪建中汤（即小建中加黄芪）",
    },
    {
      title: "腹中寒痛剧",
      mechanism: "中焦大寒，阴寒上冲。",
      signs: "腹中寒痛，呕不能食，痛处突起如有头足，痛不可近。",
      formula: "大建中汤",
    },
    {
      title: "发黄而小便自利",
      mechanism: "不是瘀热在里，是虚劳发黄。",
      signs: "诸黄，小便自利。",
      formula: "当以虚劳法，小建中汤（不是茵陈蒿汤）",
    },
  ],
  triage: [
    { when: "腹中急痛，脉涩弦", then: "先小建中汤" },
    { when: "心中悸而烦", then: "小建中汤" },
    { when: "虚劳里急、诸不足、气短", then: "黄芪建中汤" },
    { when: "痛不可近、有形突起", then: "大建中汤" },
    { when: "呕家", then: "勿用小建中（甜故也）" },
    { when: "发黄而小便不利、头汗", then: "勿套建中 → 茵陈蒿汤" },
  ],
  formulas: [
    {
      when: "中虚里急",
      formula: "小建中汤",
      note: "桂枝汤倍芍药，加胶饴一升；呕家不可用",
    },
    {
      when: "虚劳诸不足",
      formula: "黄芪建中汤",
      note: "小建中加黄芪一两半；气短胸满加生姜，腹满去枣加茯苓",
    },
    { when: "中寒剧痛", formula: "大建中汤" },
  ],
  remind: REMIND_ZH,
  preferNames: ["小建中汤", "黄芪建中汤", "大建中汤"],
};

/** 麻黄：太阳伤寒无汗 */
const MAHUANG_ZH: LilifaBriefData = {
  id: "mahuang",
  topic: "麻黄汤",
  overview:
    "麻黄汤是太阳伤寒无汗的主方。头痛、发热、身疼、腰痛、骨节疼痛、恶风、无汗而喘。有汗、恶风、脉缓是桂枝，不是麻黄。",
  core:
    "麻黄发汗，桂枝通阳，杏仁降气，甘草和中。先煮麻黄去上沫。覆取微似汗，不须啜粥。脉微弱、汗出恶风，不可大发汗。",
  directions: [
    {
      title: "太阳伤寒（正局）",
      mechanism: "寒闭肌表，肺气不降。",
      signs: "头痛，发热，身疼，腰痛，骨节疼痛，恶风，无汗而喘。",
      formula: "麻黄汤",
    },
    {
      title: "不汗出而烦躁",
      mechanism: "表寒郁闭更重，阳郁于内而烦躁。",
      signs: "脉浮紧，发热恶寒，身疼痛，不汗出而烦躁。",
      formula: "大青龙汤（脉微弱、汗出恶风者不可服）",
    },
    {
      title: "汗出而喘、无大热",
      mechanism: "汗下之后，热郁于肺，不是表寒未解。",
      signs: "汗出而喘，无大热。",
      formula: "麻黄杏仁甘草石膏汤（不可更行桂枝汤）",
    },
    {
      title: "少阴反发热",
      mechanism: "少阴本寒，反发热，是表寒兼少阴。",
      signs: "始得之，反发热，脉沉；或得之二三日，无里证。",
      formula: "麻黄附子细辛汤；无里证则麻黄附子甘草汤微发汗",
    },
    {
      title: "湿家身痛",
      mechanism: "寒湿在表，发汗须兼顾湿。",
      signs: "湿家身烦疼；或一身尽疼，日晡所剧。",
      formula: "麻黄加术汤；日晡剧者麻黄杏仁薏苡甘草汤",
    },
  ],
  triage: [
    { when: "无汗、身痛而喘", then: "麻黄汤" },
    { when: "无汗又烦躁、脉浮紧", then: "大青龙汤" },
    { when: "汗出而喘、无大热", then: "麻黄杏仁甘草石膏汤" },
    { when: "少阴脉沉而反发热", then: "麻黄附子细辛汤" },
    { when: "有汗、恶风、脉浮缓", then: "勿用麻黄 → 桂枝汤" },
    { when: "干呕发热而咳、心下有水气", then: "勿套麻黄 → 小青龙汤" },
  ],
  formulas: [
    { when: "太阳伤寒无汗", formula: "麻黄汤", note: "先煮麻黄去上沫；不须啜粥" },
    { when: "无汗烦躁", formula: "大青龙汤", note: "脉微弱、汗出恶风不可服" },
    { when: "汗出而喘", formula: "麻黄杏仁甘草石膏汤" },
    { when: "少阴反发热", formula: "麻黄附子细辛汤" },
    { when: "少阴微发汗", formula: "麻黄附子甘草汤" },
    { when: "湿家身痛", formula: "麻黄加术汤" },
  ],
  remind: REMIND_ZH,
  preferNames: [
    "麻黄汤",
    "大青龙汤",
    "麻黄杏仁甘草石膏汤",
    "麻黄附子细辛汤",
    "麻黄附子甘草汤",
    "麻黄加术汤",
    "麻黄杏仁薏苡甘草汤",
  ],
};

/** 承气：阳明腑实 */
const CHENGQI_ZH: LilifaBriefData = {
  id: "chengqi",
  topic: "承气汤",
  overview:
    "承气汤治阳明腑实。潮热、腹满痛、大便已硬，才可下。外未解、热不潮，不可与承气。",
  core:
    "大承气用大黄、厚朴、枳实、芒硝，峻下燥屎；小承气无芒硝，微和胃气，勿令大泄；调胃承气硝黄配甘草，缓下。得下则止，余勿服。",
  directions: [
    {
      title: "腑实正局",
      mechanism: "燥屎内结，热与实相合。",
      signs: "潮热，手足濈然汗出，大便已硬，腹满而喘，脉实。",
      formula: "大承气汤",
    },
    {
      title: "腹满而实不甚",
      mechanism: "胃气不和，只需微和，不可峻下。",
      signs: "腹大满不通；或热不潮、汗出不多。",
      formula: "小承气汤（微和胃气，勿令大泄下）",
    },
    {
      title: "胃燥而缓下",
      mechanism: "实热在胃，不需枳朴破气。",
      signs: "蒸蒸发热，或吐下后腹胀、胃中燥实。",
      formula: "调胃承气汤",
    },
    {
      title: "热结膀胱、蓄血",
      mechanism: "太阳随经，瘀热在下焦。",
      signs: "少腹急结，其人如狂，小便自利。",
      formula: "桃核承气汤",
    },
    {
      title: "脾约、宿食",
      mechanism: "胃强脾弱则大便硬；宿食则脉滑实。",
      signs: "趺阳脉浮而涩，小便数，大便硬；或寸口脉数而滑、腹满不能食。",
      formula: "脾约用麻子仁丸；宿食在胃用大承气汤，在上脘当吐则瓜蒂散",
    },
  ],
  triage: [
    { when: "潮热、手足汗、大便硬", then: "大承气汤" },
    { when: "腹大满，热不甚", then: "小承气汤" },
    { when: "胃燥、需缓下", then: "调胃承气汤" },
    { when: "少腹急结、如狂", then: "桃核承气汤" },
    { when: "汗多、微发热、仍恶寒", then: "外未解，不可与承气" },
    { when: "只是发热汗出口渴、脉大", then: "仍是白虎，不是承气" },
  ],
  formulas: [
    { when: "燥屎峻下", formula: "大承气汤", note: "得下，余勿服" },
    { when: "微和胃气", formula: "小承气汤" },
    { when: "缓下胃燥", formula: "调胃承气汤" },
    { when: "蓄血如狂", formula: "桃核承气汤" },
    { when: "脾约便硬", formula: "麻子仁丸" },
  ],
  remind: REMIND_ZH,
  preferNames: ["大承气汤", "小承气汤", "调胃承气汤", "桃核承气汤", "麻子仁丸"],
};

/** 外感感冒 */
const EXTERIOR_ZH: LilifaBriefData = {
  id: "exterior",
  topic: "外感／感冒",
  overview:
    "外感（非少阴／厥阴）在本站理法里，默认先走少阳小柴胡加减——但见一症便是，不必悉具。",
  core:
    "三焦枢机一转，表里气机得通。恶寒、发热、头眩、流涕等见一症即可按此总方向，再随证加减。",
  directions: [
    {
      title: "少阳小柴胡加减（默认）",
      mechanism: "和解枢机，通利三焦。",
      signs: "恶寒发热、口苦咽干、头眩、流涕、一身不适。",
      formula: "小柴胡汤加减",
    },
    {
      title: "咽痛痒（病毒感常见）",
      mechanism: "狐惑／上焦湿热口疮一路。",
      signs: "嗓子疼痒为主，可无明显恶寒。",
      formula: "甘草泻心汤",
    },
    {
      title: "少阴感寒（除外）",
      mechanism: "肾阳不足，寒邪直中。",
      signs: "但欲寐、手足厥冷、脉微。",
      formula: "不走小柴胡 → 四逆汤方向",
    },
  ],
  triage: [
    { when: "一般恶寒发热流涕头晕", then: "小柴胡加减" },
    { when: "嗓子疼痒突出", then: "甘草泻心" },
    { when: "手足厥冷、嗜睡、脉微", then: "少阴四逆" },
  ],
  formulas: [
    { when: "外感默认", formula: "小柴胡汤加减" },
    { when: "咽痛痒", formula: "甘草泻心汤" },
    { when: "少阴", formula: "四逆汤" },
  ],
  remind: REMIND_ZH,
  preferNames: ["小柴胡汤", "甘草泻心汤", "四逆汤"],
};

/** 拉稀 */
const DIARRHEA_ZH: LilifaBriefData = {
  id: "diarrhea",
  topic: "拉肚子／溏泻",
  overview: "溏稀下利在古本太阴理法里，多先温中——理中汤是常见出口。",
  core:
    "脾阳虚则运化失职，寒湿下趋为利。先温中止利；若心下痞、嗳腐明显，再转入开中焦泻心类。",
  directions: [
    {
      title: "太阴虚寒（最常见）",
      mechanism: "脾阳不足，寒湿下利。",
      signs: "便溏、腹满、口淡、吃凉加重、脚冷。",
      formula: "理中汤（理中丸）",
    },
    {
      title: "中焦痞塞",
      mechanism: "心下痞硬，气机不转。",
      signs: "拉肚子 + 心下堵、干噫食臭、腹中雷鸣。",
      formula: "先开中焦 → 生姜泻心／甘草泻心",
    },
    {
      title: "少阴下利",
      mechanism: "肾阳衰，下利清谷。",
      signs: "下利清谷、手足厥冷、脉微。",
      formula: "四逆汤／通脉四逆",
    },
  ],
  triage: [
    { when: "单纯溏泻、口淡、吃凉不适", then: "理中汤" },
    { when: "泻 + 心下痞嗳腐", then: "泻心开中焦" },
    { when: "清谷、厥冷、脉微", then: "四逆类" },
  ],
  formulas: [
    { when: "太阴虚寒", formula: "理中汤" },
    { when: "心下痞", formula: "生姜泻心汤或甘草泻心汤" },
    { when: "少阴", formula: "四逆汤" },
  ],
  remind: REMIND_ZH,
  preferNames: ["理中汤", "生姜泻心汤", "甘草泻心汤", "四逆汤"],
};

/** 咽痛 */
const THROAT_ZH: LilifaBriefData = {
  id: "throat",
  topic: "嗓子疼／咽痒",
  overview:
    "咽痛要分狐惑／病毒感一路，与少阴咽痛、热实咽痛，方向不同，勿混开。",
  core:
    "狐惑咽痛多无中寒病史，常用甘草泻心；少阴咽痛先有恶寒；热实则另议。一次只认一个方向。",
  directions: [
    {
      title: "狐惑／病毒感咽痛痒（常见）",
      mechanism: "上焦湿热、口疮狐惑一类。",
      signs: "嗓子疼或痒，可无明显受凉史。",
      formula: "甘草泻心汤",
    },
    {
      title: "少阴咽痛",
      mechanism: "肾阳不足，寒邪压制，咽干久则痛。",
      signs: "先恶寒、脉沉，后咽痛。",
      formula: "甘草汤／桔梗汤（脉反浮另议）",
    },
    {
      title: "外感少阳兼咽干",
      mechanism: "枢机不利。",
      signs: "咽干 + 口苦、往来寒热。",
      formula: "小柴胡加减",
    },
  ],
  triage: [
    { when: "突然嗓子疼痒、无明确受凉", then: "甘草泻心" },
    { when: "先怕冷后咽痛、脉沉", then: "少阴甘草／桔梗" },
    { when: "咽干口苦往来寒热", then: "小柴胡加减" },
  ],
  formulas: [
    { when: "病毒感咽痛痒", formula: "甘草泻心汤" },
    { when: "少阴咽痛", formula: "桔梗汤或甘草汤" },
    { when: "少阳", formula: "小柴胡汤加减" },
  ],
  remind: REMIND_ZH,
  preferNames: ["甘草泻心汤", "桔梗汤", "甘草汤", "小柴胡汤"],
};

/** 全身痛 */
const BODY_PAIN_ZH: LilifaBriefData = {
  id: "body-pain",
  topic: "全身痛",
  overview: "身痛如被杖、全身痛明显，古本阴阳毒一路常走升麻鳖甲汤方向。",
  core: "先锁定「身痛如被杖」这一方向，不要同时开麻黄、桂枝、柴胡等多首方对照。",
  directions: [
    {
      title: "阴阳毒／身痛如被杖",
      mechanism: "毒邪滞络，一身尽痛。",
      signs: "全身痛明显，痛如被杖。",
      formula: "升麻鳖甲汤",
    },
    {
      title: "外感表痛",
      mechanism: "邪在肌表。",
      signs: "身痛 + 恶寒发热、无汗或有汗。",
      formula: "仍可先小柴胡加减总方向，表痛作进阶细辨",
    },
  ],
  triage: [
    { when: "全身痛如被杖突出", then: "升麻鳖甲汤" },
    { when: "身痛伴明显外感寒热", then: "小柴胡加减（再细辨）" },
  ],
  formulas: [
    { when: "阴阳毒", formula: "升麻鳖甲汤" },
    { when: "外感", formula: "小柴胡汤加减" },
  ],
  remind: REMIND_ZH,
  preferNames: ["升麻鳖甲汤", "小柴胡汤"],
};

/** 腰痛 */
const LOW_BACK_ZH: LilifaBriefData = {
  id: "low-back",
  topic: "腰痛",
  overview: "腰膝酸冷、腰痛在少阴理法里，多先按肾气丸补肾气、利水。",
  core: "腰为肾之府。肾气不足则腰冷酸痛；水气明显可同参真武／苓桂作进阶。",
  directions: [
    {
      title: "肾气不足（常见）",
      mechanism: "肾阳／肾气虚，府失温养。",
      signs: "腰痛、腰酸、腰膝冷、夜尿多。",
      formula: "肾气丸",
    },
    {
      title: "阳虚水泛",
      mechanism: "肾阳虚，水气内停。",
      signs: "腰痛 + 水肿、沉重、畏寒。",
      formula: "真武汤",
    },
    {
      title: "局部经络不通",
      mechanism: "经络痹阻。",
      signs: "腰痛固定、放射腿痛。",
      formula: "汤药仍认肾气；局部可外治疏通（若勾选外治）",
    },
  ],
  triage: [
    { when: "腰膝酸冷、夜尿多", then: "肾气丸" },
    { when: "腰痛 + 水肿畏寒", then: "真武汤" },
  ],
  formulas: [
    { when: "肾气不足", formula: "肾气丸" },
    { when: "水气", formula: "真武汤" },
  ],
  remind: REMIND_ZH,
  preferNames: ["肾气丸", "真武汤", "苓桂术甘"],
};

/** 心下痞 */
const PIXIN_ZH: LilifaBriefData = {
  id: "pixin",
  topic: "心下痞／胃胀",
  overview: "心下痞硬、嗳腐、腹中雷鸣，理法是先开中焦，再入专病方。",
  core: "中焦气机一开，上下得通。生姜泻心或甘草泻心是常见先手。",
  directions: [
    {
      title: "先开中焦",
      mechanism: "痞塞于心下，升降失常。",
      signs: "心下堵闷、干噫食臭、腹鸣下利。",
      formula: "生姜泻心汤或甘草泻心汤",
    },
    {
      title: "太阴虚寒兼痞",
      mechanism: "脾虚寒湿。",
      signs: "痞 + 便溏、口淡。",
      formula: "可与理中先后，仍一次一个方向",
    },
  ],
  triage: [
    { when: "心下痞、嗳腐、雷鸣", then: "泻心开中焦" },
    { when: "痞 + 明显虚寒下利", then: "先理中或先泻心，择一为主" },
  ],
  formulas: [
    { when: "开中焦", formula: "生姜泻心汤" },
    { when: "狐惑兼痞", formula: "甘草泻心汤" },
  ],
  remind: REMIND_ZH,
  preferNames: ["生姜泻心汤", "甘草泻心汤", "理中汤"],
};

/** 妇人／乳腺 */
const WOMEN_ZH: LilifaBriefData = {
  id: "women",
  topic: "妇人／乳腺",
  overview: "妇人病寒瘀一路，汤药多认温经汤；乳腺局部以同侧背痧外治为先（若勾选）。",
  core: "温经散寒、养血祛瘀。中焦堵满时先开中焦，再入温经——不要同时堆多首妇人方。",
  directions: [
    {
      title: "温经散寒",
      mechanism: "冲任虚寒、瘀血内停。",
      signs: "经行不适、少腹冷、手脚凉、血色暗。",
      formula: "温经汤",
    },
    {
      title: "瘀血明显",
      mechanism: "血瘀成癥。",
      signs: "刺痛、血块、固定痛处。",
      formula: "同一妇人方向内可参桂枝茯苓丸",
    },
    {
      title: "乳腺局部",
      mechanism: "经络气血不通。",
      signs: "乳胀、结节。",
      formula: "汤药温经；局部同侧背部拍刮出痧",
    },
  ],
  triage: [
    { when: "经寒、少腹冷、肢凉", then: "温经汤" },
    { when: "乳胀结节", then: "温经 + 外治背痧（若勾选）" },
  ],
  formulas: [
    { when: "妇人寒瘀", formula: "温经汤" },
    { when: "瘀重", formula: "桂枝茯苓丸（进阶）" },
  ],
  remind: REMIND_ZH,
  preferNames: ["温经汤", "桂枝茯苓丸", "当归四逆汤"],
};

export const LILIFA_FRAMES: FrameDef[] = [
  {
    id: "xiao-qinglong",
    keys: [
      "小青龙",
      "小青龍",
      "青龙汤",
      "青龍汤",
      "肺寒",
      "心下有水气",
      "干呕发热而咳",
      "咳逆倚息",
      "流清涕",
      "清涕",
      "鼻炎",
      "xiao qinglong",
      "xiaoqinglong",
    ],
    zh: XIAO_QINGLONG_ZH,
    en: enBrief(
      "xiao-qinglong",
      "Xiao Qinglong Tang",
      "For unresolved exterior cold with water-qi under the heart—cough, dry retching, fever; also used for lung-cold rhinitis and clear runny nose.",
      "Mahuang/Guizhi release the exterior; Ganjiang/Xixin/Banxia warm and transform cold rheum; Wuweizi/Shaoyao restrain the lung so sweating is not excessive.",
      XIAO_QINGLONG_ZH.directions,
      XIAO_QINGLONG_ZH.triage,
      XIAO_QINGLONG_ZH.formulas,
      XIAO_QINGLONG_ZH.preferNames,
    ),
  },
  {
    id: "guizhi",
    keys: [
      "桂枝汤",
      "桂枝湯",
      "太阳中风",
      "太陽中風",
      "阳浮而阴弱",
      "陽浮而陰弱",
      "啬啬恶寒",
      "淅淅恶风",
      "翕翕发热",
      "营卫不和",
      "荣卫不和",
      "衛氣不諧",
      "卫气不谐",
      "常自汗",
      "解肌",
      "guizhi",
      "gui zhi",
    ],
    zh: GUIZHI_ZH,
    en: enBrief(
      "guizhi",
      "Guizhi Tang",
      "Releases the muscle in Taiyang wind-strike: floating yang, weak yin, fever with spontaneous sweat and aversion to wind. Also for frequent sweating from ying-wei disharmony.",
      "Guizhi opens the exterior and moves yang; Shaoyao astringes yin and harmonizes ying. Take with hot thin porridge and covering, aiming at a slight sweat over the whole body—not a pouring sweat. Tight pulse with no sweat is not this formula.",
      GUIZHI_ZH.directions,
      GUIZHI_ZH.triage,
      GUIZHI_ZH.formulas,
      GUIZHI_ZH.preferNames,
    ),
  },
  {
    id: "huanglian-ejiao",
    keys: [
      "黄连阿胶",
      "黃連阿膠",
      "心中烦不得卧",
      "心烦不得卧",
      "心烦不卧",
      "huanglian ejiao",
    ],
    zh: HUANGLIAN_EJIAO_ZH,
    en: enBrief(
      "huanglian-ejiao",
      "Huanglian Ejiao Tang",
      "Shaoyin heat pattern: after two or three days, vexation in the heart and inability to lie down. Kidney yin is insufficient and heart fire does not descend.",
      "Huanglian and Huangqin clear heart fire; Shaoyao, Ejiao, and egg yolk nourish kidney yin and blood. Boil the first three, melt in the glue, cool slightly, then stir in the yolk.",
      HUANGLIAN_EJIAO_ZH.directions,
      HUANGLIAN_EJIAO_ZH.triage,
      HUANGLIAN_EJIAO_ZH.formulas,
      HUANGLIAN_EJIAO_ZH.preferNames,
    ),
  },
  {
    id: "baihu",
    keys: ["白虎汤", "白虎加人参", "白虎加桂枝", "中暍", "脉滑而厥", "baihu"],
    zh: BAIHU_ZH,
    en: enBrief(
      "baihu",
      "Baihu Tang",
      "Qi-aspect heat of Yangming: big pulse, fever, sweating, thirst. If it becomes interior excess, move to Chengqi.",
      "Shigao and Zhimu clear qi-aspect heat; Gancao and rice protect the stomach. No sweat with body pain is not this formula.",
      BAIHU_ZH.directions,
      BAIHU_ZH.triage,
      BAIHU_ZH.formulas,
      BAIHU_ZH.preferNames,
    ),
  },
  {
    id: "jianzhong",
    keys: ["小建中", "黄芪建中", "大建中", "虚劳里急", "腹中急痛", "jianzhong"],
    zh: JIANZHONG_ZH,
    en: enBrief(
      "jianzhong",
      "Jianzhong Tang",
      "Xiao Jianzhong is Guizhi Tang with doubled Shaoyao and malt sugar, to build the middle. Huangqi Jianzhong adds Huangqi for taxation with all sorts of insufficiency.",
      "Malt sugar is melted in after the other herbs. Do not use it for habitual vomiting—it is too sweet. Severe cold pain with a visible lump is Da Jianzhong.",
      JIANZHONG_ZH.directions,
      JIANZHONG_ZH.triage,
      JIANZHONG_ZH.formulas,
      JIANZHONG_ZH.preferNames,
    ),
  },
  {
    id: "mahuang",
    keys: ["麻黄汤", "大青龙", "无汗而喘", "不汗出而烦躁", "麻黄附子", "mahuang"],
    zh: MAHUANG_ZH,
    en: enBrief(
      "mahuang",
      "Mahuang Tang",
      "Taiyang cold damage with no sweat: headache, fever, body pain, panting, and no sweating.",
      "Mahuang opens the exterior, Guizhi moves yang, Xingren descends lung qi. Do not use it when there is already sweat and a moderate pulse—that is Guizhi Tang.",
      MAHUANG_ZH.directions,
      MAHUANG_ZH.triage,
      MAHUANG_ZH.formulas,
      MAHUANG_ZH.preferNames,
    ),
  },
  {
    id: "chengqi",
    keys: ["承气汤", "大承气", "小承气", "调胃承气", "潮热", "桃核承气", "chengqi"],
    zh: CHENGQI_ZH,
    en: enBrief(
      "chengqi",
      "Chengqi Tang",
      "Yangming interior excess: tidal fever, abdominal fullness, and hard stool. Do not purge while the exterior is still unresolved.",
      "Da Chengqi purges dried stool; Xiao Chengqi only harmonizes the stomach; Tiaowei Chengqi is the milder purge.",
      CHENGQI_ZH.directions,
      CHENGQI_ZH.triage,
      CHENGQI_ZH.formulas,
      CHENGQI_ZH.preferNames,
    ),
  },
  {
    id: "foot-cold",
    keys: [
      "脚冷",
      "足冷",
      "脚凉",
      "足凉",
      "脚冰凉",
      "手脚冰凉",
      "手足厥冷",
      "四肢厥冷",
      "足寒",
      "下肢冷",
      "cold feet",
      "cold foot",
      "icy feet",
    ],
    zh: FOOT_COLD_ZH,
    en: enBrief(
      "foot-cold",
      "Cold feet",
      "Cold feet usually means yang does not reach the feet—Shaoyin or Taiyin yang insufficiency.",
      "Kidney yang warms below; spleen yang spreads to the limbs. Cold feet = yang blocked or deficient.",
      FOOT_COLD_ZH.directions.map((d) => ({
        title: d.title,
        mechanism: d.mechanism,
        signs: d.signs,
        formula: d.formula,
      })),
      FOOT_COLD_ZH.triage,
      FOOT_COLD_ZH.formulas,
      FOOT_COLD_ZH.preferNames,
    ),
  },
  {
    id: "throat",
    keys: [
      "嗓子疼",
      "嗓子痒",
      "咽痛",
      "咽痒",
      "刀片嗓",
      "喉咙痛",
      "喉咙痒",
      "sore throat",
      "itchy throat",
    ],
    zh: THROAT_ZH,
    en: enBrief(
      "throat",
      "Sore / itchy throat",
      "Separate Hu-huo/viral throat pain from Shaoyin throat pain—different directions.",
      "One direction at a time: Gancao Xiexin vs Shaoyin Gancao/Jiegeng vs Xiao Chaihu.",
      THROAT_ZH.directions,
      THROAT_ZH.triage,
      THROAT_ZH.formulas,
      THROAT_ZH.preferNames,
    ),
  },
  {
    id: "diarrhea",
    keys: [
      "拉肚子",
      "拉稀",
      "腹泻",
      "下利",
      "泄泻",
      "溏稀",
      "溏泻",
      "diarrhea",
      "loose stool",
    ],
    zh: DIARRHEA_ZH,
    en: enBrief(
      "diarrhea",
      "Diarrhea / loose stools",
      "Taiyin cold-deficiency often exits via Lizhong first.",
      "Warm the middle; if epigastric stuffiness dominates, open middle with Xiexin first.",
      DIARRHEA_ZH.directions,
      DIARRHEA_ZH.triage,
      DIARRHEA_ZH.formulas,
      DIARRHEA_ZH.preferNames,
    ),
  },
  {
    id: "body-pain",
    keys: [
      "全身痛",
      "浑身疼",
      "身痛如被杖",
      "一身尽痛",
      "whole body pain",
      "pain as if beaten",
    ],
    zh: BODY_PAIN_ZH,
    en: enBrief(
      "body-pain",
      "Whole-body pain",
      "Pain “as if beaten” often follows Shengma Biejia in this framework.",
      "Lock one direction; do not open Mahuang/Guizhi/Chaihu side by side.",
      BODY_PAIN_ZH.directions,
      BODY_PAIN_ZH.triage,
      BODY_PAIN_ZH.formulas,
      BODY_PAIN_ZH.preferNames,
    ),
  },
  {
    id: "pixin",
    keys: [
      "心下痞",
      "胃胀",
      "打嗝",
      "嗳腐",
      "腹中雷鸣",
      "epigastric",
      "fullness",
      "belching",
    ],
    zh: PIXIN_ZH,
    en: enBrief(
      "pixin",
      "Epigastric stuffiness",
      "Open the middle jiao first, then enter a specialty path.",
      "Shengjiang Xiexin or Gancao Xiexin are common first moves.",
      PIXIN_ZH.directions,
      PIXIN_ZH.triage,
      PIXIN_ZH.formulas,
      PIXIN_ZH.preferNames,
    ),
  },
  {
    id: "low-back",
    keys: ["腰痛", "腰疼", "腰酸", "腰膝", "坐骨", "low back", "lumbago"],
    zh: LOW_BACK_ZH,
    en: enBrief(
      "low-back",
      "Low-back pain",
      "Sore cold low back often follows Shenqi Wan in Shaoyin reasoning.",
      "Tonify kidney qi; if water qi is marked, refine with Zhenwu.",
      LOW_BACK_ZH.directions,
      LOW_BACK_ZH.triage,
      LOW_BACK_ZH.formulas,
      LOW_BACK_ZH.preferNames,
    ),
  },
  {
    id: "dizziness",
    keys: [
      "头晕",
      "头眩",
      "目眩",
      "眩晕",
      "头暈",
      "dizziness",
      "vertigo",
    ],
    zh: DIZZY_ZH,
    en: enBrief(
      "dizziness",
      "Dizziness",
      "Often water/phlegm, blood deficiency, or exterior Shaoyang.",
      "Clear yang should rise; water, blood xu, or Xiao Chaihu exterior path.",
      DIZZY_ZH.directions,
      DIZZY_ZH.triage,
      DIZZY_ZH.formulas,
      DIZZY_ZH.preferNames,
    ),
  },
  {
    id: "women",
    keys: [
      "乳腺",
      "乳房",
      "乳胀",
      "痛经",
      "月经",
      "经水",
      "妇人",
      "breast",
      "menses",
      "period",
    ],
    zh: WOMEN_ZH,
    en: enBrief(
      "women",
      "Women’s / breast",
      "Cold stasis often follows Wenjing; breast issues may add back-sha if selected.",
      "Warm channels, nourish blood, move stasis—one direction at a time.",
      WOMEN_ZH.directions,
      WOMEN_ZH.triage,
      WOMEN_ZH.formulas,
      WOMEN_ZH.preferNames,
    ),
  },
  {
    id: "exterior",
    keys: [
      "外感",
      "感冒",
      "恶寒",
      "怕冷",
      "发热",
      "发烧",
      "流鼻涕",
      "流涕",
      "鼻塞",
      "cold",
      "flu",
      "chills",
      "fever",
      "runny nose",
    ],
    zh: EXTERIOR_ZH,
    en: enBrief(
      "exterior",
      "Exterior cold / flu",
      "Default (not Shaoyin/Jueyin): Xiao Chaihu with modifications—“one sign is enough.”",
      "Regulate sanjiao first; throat-itch may switch to Gancao Xiexin.",
      EXTERIOR_ZH.directions,
      EXTERIOR_ZH.triage,
      EXTERIOR_ZH.formulas,
      EXTERIOR_ZH.preferNames,
    ),
  },
  ...LILIFA_AUTO_FRAMES,
];

/** 未命中专病框架时的通用理法 */
export function buildFallbackBrief(
  topic: string,
  locale: "zh" | "en",
): LilifaBriefData {
  if (locale === "en") {
    return {
      id: "general",
      topic: topic || "Symptom",
      overview:
        "In the Guilin framework: triage the six channels and excess/deficiency, then lock one formula direction.",
      core:
        "Exterior (not Shaoyin/Jueyin) → Xiao Chaihu mods; Taiyin diarrhea → Lizhong; Shaoyin cold → Sini/Shenqi; stuffiness → open middle first.",
      directions: [
        {
          title: "Exterior / cold-flu",
          mechanism: "Pivot disharmony.",
          signs: "Chills, fever, runny nose, dizziness.",
          formula: "Xiao Chaihu with modifications",
        },
        {
          title: "Taiyin cold",
          mechanism: "Spleen yang weak.",
          signs: "Loose stool, poor appetite, cold limbs.",
          formula: "Lizhong Tang",
        },
        {
          title: "Shaoyin cold",
          mechanism: "Kidney yang weak.",
          signs: "Cold limbs, desire to sleep, sore low back.",
          formula: "Sini Tang / Shenqi Wan",
        },
        {
          title: "Middle blocked",
          mechanism: "Qi stuck in epigastrium.",
          signs: "Epigastric fullness, foul belching.",
          formula: "Shengjiang / Gancao Xiexin first",
        },
      ],
      triage: [
        { when: "Cold-flu symptoms", then: "Xiao Chaihu mods" },
        { when: "Diarrhea / poor appetite", then: "Lizhong" },
        { when: "Cold limbs / low spirit", then: "Shaoyin formulas" },
        { when: "Epigastric stuffiness", then: "Open middle" },
      ],
      formulas: [
        { when: "Exterior", formula: "Xiao Chaihu Tang" },
        { when: "Taiyin", formula: "Lizhong Tang" },
        { when: "Shaoyin", formula: "Sini Tang or Shenqi Wan" },
      ],
      remind: REMIND_EN,
      preferNames: ["小柴胡汤", "理中汤", "四逆汤", "肾气丸", "生姜泻心汤"],
    };
  }

  return {
    id: "general",
    topic: topic || "当前不适",
    overview:
      "桂林古本理法：先抓主症、分六经与虚实，再锁定一个汤药方向——一次只认一个。",
    core:
      "外感非少阴厥阴 → 小柴胡加减；太阴下利 → 理中；少阴虚寒 → 四逆／肾气；心下痞 → 先开中焦。",
    directions: [
      {
        title: "外感／感冒",
        mechanism: "少阳枢机不利。",
        signs: "恶寒发热、流涕、头眩等，见一症即可。",
        formula: "小柴胡汤加减",
      },
      {
        title: "太阴虚寒",
        mechanism: "脾阳不足。",
        signs: "便溏、口淡、肢凉。",
        formula: "理中汤",
      },
      {
        title: "少阴虚寒",
        mechanism: "肾阳不足。",
        signs: "手足厥冷、但欲寐、腰冷。",
        formula: "四逆汤／肾气丸",
      },
      {
        title: "中焦痞塞",
        mechanism: "气机不转。",
        signs: "心下堵、嗳腐。",
        formula: "生姜泻心／甘草泻心先开中焦",
      },
    ],
    triage: [
      { when: "恶寒发热流涕头晕", then: "小柴胡加减" },
      { when: "拉肚子、口淡", then: "理中汤" },
      { when: "肢冷、精神差、腰冷", then: "少阴方" },
      { when: "心下痞嗳腐", then: "先开中焦" },
    ],
    formulas: [
      { when: "外感", formula: "小柴胡汤加减" },
      { when: "太阴", formula: "理中汤" },
      { when: "少阴", formula: "四逆汤或肾气丸" },
    ],
    remind: REMIND_ZH,
    preferNames: ["小柴胡汤", "理中汤", "四逆汤", "肾气丸", "生姜泻心汤"],
  };
}
