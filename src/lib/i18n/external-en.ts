/** English overlays for external protocols keyed by id */
export const EXTERNAL_EN: Record<
  string,
  {
    title: string;
    category: string;
    indications: string[];
    method: string;
    illustrationNote: string;
    points?: { name: string; locate: string }[];
    meridians?: string[];
  }
> = {
  luozhen: {
    title: "Wry neck (Luozhen)",
    category: "Neuromuscular",
    indications: ["Wry neck", "Cannot turn the neck", "Stiff cervical pain"],
    method:
      "Press Jianjing, Shousanli, and Wailaogong to a dull ache/“deqi”, then gently rotate the neck.",
    illustrationNote: "See external-care map: neck–shoulder points (Jianjing etc.)",
    points: [
      {
        name: "Jianjing (GB21)",
        locate: "On the shoulder, midpoint between Dazhui and the acromion",
      },
      {
        name: "Shousanli (LI10)",
        locate: "Elbow flexed 90°, about 2 cun toward the wrist from Quchi; tender on press",
      },
      { name: "Wailaogong", locate: "On the dorsum of the hand, opposite Laogong" },
    ],
  },
  yaotong: {
    title: "Low back / sciatica",
    category: "Neuromuscular",
    indications: ["Low-back pain", "Lumbar ache", "Sciatic radiation"],
    method:
      "Press Weizhong first, then Dachangshu, Huantiao, etc. In deficiency, open key blocks only—do not over-force.",
    illustrationNote: "See Back-Shu map (Shenshu, Dachangshu, etc.)",
    points: [
      { name: "Shenshu (BL23)", locate: "1.5 cun lateral to L2 spinous process" },
      { name: "Dachangshu (BL25)", locate: "1.5 cun lateral to L4 spinous process" },
      { name: "Huantiao (GB30)", locate: "Deep in the buttock near the hip joint" },
      { name: "Chengfu (BL36)", locate: "Midpoint of the gluteal fold" },
      { name: "Weizhong (BL40)", locate: "Midpoint of the popliteal crease" },
    ],
  },
  xinxueguan: {
    title: "Palpitations / chest discomfort",
    category: "Cardiovascular direction",
    indications: ["Palpitations", "Chest pain", "Hypertension-related discomfort"],
    method:
      "Gently press Neiguan primarily; add Quze, Shaohai, Jiquan. Avoid forceful stimulation.",
    illustrationNote: "See medial arm point map (Shaohai etc.)",
    points: [
      {
        name: "Neiguan (PC6)",
        locate: "2 cun above the wrist crease, between the two tendons",
      },
      {
        name: "Quze (PC3)",
        locate: "On the elbow crease, ulnar side of the biceps tendon",
      },
      {
        name: "Shaohai (HT3)",
        locate: "With elbow flexed, midpoint between medial end of crease and medial epicondyle",
      },
      {
        name: "Jiquan (HT1)",
        locate: "At the apex of the axilla, where the axillary artery pulses",
      },
    ],
  },
  jianshe: {
    title: "Tenosynovitis / hand swelling",
    category: "Neuromuscular",
    indications: ["Tenosynovitis", "Hand swelling", "Wrist restriction"],
    method: "Press Yunmen, Zhongfu, and Biheyang to open Hand-Taiyin Lung channel flow.",
    illustrationNote: "See Lung channel map + Biheyang illustration",
    points: [
      {
        name: "Yunmen (LU2)",
        locate: "6 cun lateral to midline, below the clavicle",
      },
      {
        name: "Zhongfu (LU1)",
        locate: "1 cun below Yunmen, level with the 1st intercostal space",
      },
      {
        name: "Biheyang",
        locate: "About 2 cun below the elbow crease on the midline of the arm",
      },
    ],
  },
  wangqiu: {
    title: "Tennis elbow",
    category: "Neuromuscular",
    indications: ["Tennis elbow", "Lateral elbow pain", "Pain on wrist extension"],
    method:
      "Ashi points first, plus Quchi, Shousanli, Jingbailao. Theory: “evil in heart/lung lodges at the elbows.”",
    illustrationNote: "See Yangming Large Intestine forearm map + Jingbailao",
    points: [
      { name: "Ashi", locate: "Wherever it hurts is the point" },
      { name: "Quchi (LI11)", locate: "Lateral end of the elbow crease when flexed" },
      { name: "Shousanli (LI10)", locate: "About 2 cun below Quchi" },
      {
        name: "Jingbailao",
        locate: "About 1 cun lateral and 2 cun above Dazhui",
      },
      {
        name: "Tianjing (TE10)",
        locate: "1 cun above the olecranon tip when elbow flexed",
      },
    ],
  },
  wushijian: {
    title: "Frozen shoulder (fifty-year shoulder)",
    category: "Neuromuscular",
    indications: ["Frozen shoulder", "Cannot raise the arm", "Night shoulder pain"],
    method:
      "Ashi plus Jianzhen, Tianzong, Jianjing, Naoshu; mobilize the joint gradually.",
    illustrationNote: "See posterior shoulder point map",
    points: [
      { name: "Ashi", locate: "Tender peri-shoulder points" },
      { name: "Jianzhen (SI9)", locate: "Above the posterior axillary crease" },
      {
        name: "Tianzong (SI11)",
        locate: "On the scapula, 1/3 down from spine of scapula toward inferior angle",
      },
      {
        name: "Jianjing (GB21)",
        locate: "Midpoint between Dazhui and acromion",
      },
      {
        name: "Naoshu (SI10)",
        locate: "Directly above posterior axillary crease, below scapular spine",
      },
    ],
  },
  huxi: {
    title: "Cold, cough, wheeze / allergic rhinitis",
    category: "Respiratory",
    indications: ["Cold", "Cough", "Wheeze", "Allergic rhinitis"],
    method:
      "Press or gua-sha Dazhui, Tiantu, Zhongfu, Yunmen to open Lung qi.",
    illustrationNote: "See Hand-Taiyin Lung channel (Yunmen, Zhongfu)",
    points: [
      { name: "Dazhui (DU14)", locate: "Below C7 spinous process" },
      { name: "Tiantu (RN22)", locate: "Center of the suprasternal fossa" },
      {
        name: "Zhongfu (LU1)",
        locate: "1 cun below Yunmen, 6 cun from midline",
      },
      {
        name: "Yunmen (LU2)",
        locate: "Below clavicle, 6 cun from midline",
      },
    ],
  },
  beitong: {
    title: "Upper-back pain (Gaohuang)",
    category: "Neuromuscular",
    indications: ["Back pain", "Gaohuang-area discomfort"],
    method:
      "Press or gua-sha the Gaohuang region; stop when the response is enough if mixed xu/shi.",
    illustrationNote: "See upper Back-Shu / Gaohuang region",
    points: [
      {
        name: "Gaohuang (BL43)",
        locate: "3 cun lateral to the T4 spinous process",
      },
    ],
  },
  jingzhui: {
    title: "Cervical issues (gua sha)",
    category: "Neuromuscular",
    indications: ["Cervical discomfort", "Advanced wry neck", "Dizziness with neck tightness"],
    method:
      "Gua sha along nape meridians: Du (midline), Bladder (para), Gallbladder (posterolateral around ear), Triple Burner (more lateral), until sha appears.",
    illustrationNote: "See photo map of four nape meridian lines",
    meridians: ["Du Mai", "Bladder", "Gallbladder", "Triple Burner"],
  },
  ruxian: {
    title: "Breast care (same-side back sha)",
    category: "Women’s / external",
    indications: ["Hyperplasia", "Nodules", "Cysts", "Distending pain"],
    method:
      "Do not aggressively stimulate the front chest. Pat or gua-sha the back area at the same height on the affected side until sha appears; may gently open related Back-Shu zones.",
    illustrationNote: "Front breast ↔ matching back band (overlay Back-Shu map)",
    points: [
      {
        name: "Same-side back corresponding zone",
        locate:
          "Left breast → left back at same height; right → right; both → both sides, until sha",
      },
    ],
  },
};
