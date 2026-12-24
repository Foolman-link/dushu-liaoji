"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { BookPhotos } from "@/components/BookPhotos";
import { useI18n } from "@/lib/i18n/LocaleProvider";
import { toTraditional } from "@/lib/i18n/s2t";
import type { PromptMode } from "@/lib/query-search";

const CHIPS_FORMULA_ZH = [
  "桂枝汤",
  "小青龙汤",
  "小柴胡汤",
  "真武汤",
  "黄连阿胶汤",
  "白虎汤",
  "小建中汤",
  "理中汤",
];

const CHIPS_EXTERNAL_ZH = [
  "落枕脖子不能转",
  "颈椎僵痛头晕",
  "腰痛坐骨放射痛",
  "肩周抬臂困难",
  "网球肘肘外侧痛",
  "咳嗽气喘鼻炎",
  "乳腺胀痛结节",
  "心悸胸闷",
];

const CHIPS_FORMULA_EN = [
  "Guizhi Tang",
  "Xiao Qinglong Tang",
  "Xiao Chaihu Tang",
  "Zhenwu Tang",
  "Huanglian Ejiao Tang",
  "Baihu Tang",
  "Xiao Jianzhong Tang",
  "Lizhong Tang",
];

const CHIPS_EXTERNAL_EN = [
  "wry neck cannot turn",
  "stiff cervical dizziness",
  "low back sciatica",
  "frozen shoulder",
  "tennis elbow",
  "cough rhinitis",
  "breast swelling nodule",
  "palpitation chest tightness",
];

const TABS: {
  id: Exclude<PromptMode, "quick">;
  key: "homePromptTabFormula" | "homePromptTabExternal";
}[] = [
  { id: "formula", key: "homePromptTabFormula" },
  { id: "external", key: "homePromptTabExternal" },
];

export function HomePage() {
  const { t, locale } = useI18n();
  const router = useRouter();
  const [mode, setMode] = useState<Exclude<PromptMode, "quick">>("formula");
  const [text, setText] = useState("");
  const [error, setError] = useState("");

  const chipsBase =
    mode === "external"
      ? locale === "en"
        ? CHIPS_EXTERNAL_EN
        : CHIPS_EXTERNAL_ZH
      : locale === "en"
        ? CHIPS_FORMULA_EN
        : CHIPS_FORMULA_ZH;

  const chips =
    locale === "zh-Hant" ? chipsBase.map(toTraditional) : chipsBase;

  const accent = mode === "external" ? "external" : "formula";

  function emptyMessage() {
    if (mode === "external") return t("homePromptEmptyExternal");
    return t("homePromptEmptyFormula");
  }

  function goQuery(value?: string) {
    const next = (value ?? text).trim();
    if (!next) {
      setError(emptyMessage());
      return;
    }
    setError("");
    setText(next);
    router.push(`/query?mode=${mode}&q=${encodeURIComponent(next)}`);
  }

  return (
    <div className="relative overflow-hidden">
      <div className="pointer-events-none absolute left-1/2 top-0 h-72 w-[36rem] -translate-x-1/2 rounded-full bg-gold/15 blur-3xl" />
      <div className="pointer-events-none absolute -left-10 bottom-20 h-52 w-52 rounded-full bg-cinnabar/10 blur-3xl" />

      <section className="animate-rise relative mx-auto max-w-3xl pt-4 text-center sm:pt-8">
        <h1 className="font-[family-name:var(--font-display)] text-4xl leading-tight tracking-wide sm:text-5xl">
          {t("homeHeroTitle")}
        </h1>
        <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-ink-soft sm:text-lg">
          {t("homeHeroSub")}
        </p>

        <div
          className={`mt-8 rounded-3xl border bg-paper p-3 text-left shadow-[0_20px_60px_rgba(60,40,10,0.08)] transition-colors sm:p-4 ${
            accent === "external"
              ? "border-moss/45 ring-1 ring-moss/15"
              : "border-cinnabar/50 ring-1 ring-cinnabar/20"
          }`}
        >
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-line/80 pb-3">
            <div className="flex flex-wrap gap-2" role="tablist">
              {TABS.map(({ id, key }) => {
                const active = mode === id;
                return (
                  <button
                    key={id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => {
                      setMode(id);
                      setError("");
                      setText("");
                    }}
                    className={`rounded-full px-3.5 py-1.5 text-sm transition ${
                      active
                        ? id === "external"
                          ? "bg-moss text-paper shadow-md shadow-moss/25"
                          : "bg-cinnabar text-paper shadow-md shadow-cinnabar/30"
                        : "bg-bg text-ink-soft hover:text-ink"
                    }`}
                  >
                    {t(key)}
                  </button>
                );
              })}
            </div>
          </div>

          <textarea
            value={text}
            onChange={(e) => setText(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter" && !e.shiftKey) {
                e.preventDefault();
                goQuery();
              }
            }}
            rows={4}
            placeholder={
              mode === "external"
                ? t("homePromptPlaceholderExternal")
                : t("homePromptPlaceholderFormula")
            }
            className="mt-3 w-full resize-none bg-transparent px-1 py-2 text-base leading-relaxed outline-none placeholder:text-ink-soft/80"
          />

          <div className="mt-2 flex items-center justify-between gap-3">
            {error ? (
              <p className="text-sm text-cinnabar">{error}</p>
            ) : (
              <span />
            )}
            <button
              type="button"
              onClick={() => goQuery()}
              className={`shrink-0 rounded-xl px-5 py-2.5 text-paper shadow-lg ${
                accent === "external"
                  ? "bg-moss shadow-moss/20"
                  : "bg-cinnabar shadow-cinnabar/20"
              }`}
            >
              {t("homePromptSubmit")}
            </button>
          </div>
        </div>

        <p
          className={`mt-6 text-sm ${
            accent === "external" ? "text-moss" : "text-cinnabar"
          }`}
        >
          {mode === "external"
            ? t("homePromptHintExternal")
            : t("homePromptHintFormula")}
        </p>
        <div className="mt-3 flex flex-wrap justify-center gap-2">
          {chips.map((chip) => (
            <button
              key={`${mode}-${chip}`}
              type="button"
              onClick={() => goQuery(chip)}
              className={`rounded-full border px-3 py-1.5 text-left text-sm transition ${
                accent === "formula"
                  ? "border-cinnabar/30 bg-cinnabar/5 text-ink hover:border-cinnabar"
                  : accent === "external"
                    ? "border-moss/30 bg-moss/5 text-ink hover:border-moss"
                    : "border-line bg-paper/90 text-ink-soft hover:border-cinnabar hover:text-ink"
              }`}
            >
              {chip}
              <span className="ml-1 opacity-50">→</span>
            </button>
          ))}
        </div>

        <div className="mt-5 flex flex-wrap justify-center gap-3 text-sm">
          <Link
            href="/consult"
            className="text-cinnabar underline-offset-4 hover:underline"
          >
            {t("homeResultMoreConsult")}
          </Link>
          <Link
            href="/external"
            className="text-ink-soft underline-offset-4 hover:underline"
          >
            {t("navExternal")}
          </Link>
          <Link
            href="/book"
            className="text-ink-soft underline-offset-4 hover:underline"
          >
            {t("navBook")}
          </Link>
          <Link
            href="/feedback"
            className="text-ink-soft underline-offset-4 hover:underline"
          >
            {t("navFeedback")}
          </Link>
        </div>

        <section className="mt-12 rounded-3xl border border-line bg-paper/90 px-5 py-6 text-left shadow-[0_12px_40px_rgba(60,40,10,0.06)] sm:px-7">
          <h2 className="font-[family-name:var(--font-display)] text-2xl">
            {t("homeBookTitle")}
          </h2>
          <BookPhotos variant="home" />
          <p className="mt-3 text-sm leading-relaxed text-ink-soft">
            {t("homeBookLead")}
          </p>
          <Link
            href="/book"
            className="mt-4 inline-flex items-center justify-center rounded-xl bg-ink px-5 py-2.5 text-sm font-medium text-white"
            style={{ color: "#ffffff" }}
          >
            {t("homeBookCta")}
          </Link>
        </section>
      </section>
    </div>
  );
}
