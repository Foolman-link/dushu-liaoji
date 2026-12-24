# 读书疗疾

桂林古本《伤寒杂病论》问诊 / 外治 / 白话查方原型（Next.js）。

线上网站：

- https://www.dushuliaoji.com
- https://dushuliaoji.com
- https://dushu-liaoji.vercel.app

## 功能

- 渐进问诊：先分六经，再十问歌精简追问
- 外治为主，古本方为辅
- 白话查方：417 首古本方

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
