# 读书疗疾

桂林古本《伤寒杂病论》问诊 / 外治 / 白话查方原型（Next.js）。

线上网站：

- https://www.dushuliaoji.com
- https://dushuliaoji.com
- https://dushu-liaoji.vercel.app

## 功能

- 渐进问诊：先分六经，再十问歌精简追问
- 规则：外感非少阴厥阴 → 小柴胡；咽痛痒 → 甘草泻心；全身痛 → 升麻鳖甲
- 外治为主（穴位手法 / 乳腺同侧背痧），古本方为辅
- 支付解锁：¥64 / $9（当前为模拟支付）
- 白话查方：417 首古本方（V10 + V4）

## 开发

```bash
npm install
npm run dev
```

打开 https://www.dushuliaoji.com

## 目录

- `src/app` 页面
- `src/lib` 问诊规则、外治、方剂检索
- `data/formulas.json` 古本方剂库
