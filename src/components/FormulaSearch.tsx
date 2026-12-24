"use client";

import { FormulaWithLilifa } from "@/components/FormulaWithLilifa";
import { searchFormulas } from "@/lib/formulas";
import { EN_SEARCH_ALIASES } from "@/lib/i18n/labels";
import { useI18n } from "@/lib/i18n/LocaleProvider";
import { toSimplified, toTraditional } from "@/lib/i18n/s2t";
import { useMemo, useState } from "react";

const EXAMPLES_ZH = [
  "嗓子疼痒",
  "往来寒热口苦",
  "阴毒身痛",
  "心下痞打嗝拉肚子",
  "怕冷发热无汗全身痛",
];

const EXAMPLES_EN = [
  "sore itchy throat",
  "alternating chills bitter taste",
  "whole body pain",
  "epigastric fullness diarrhea",
  "no sweat body aches",
];

export function FormulaSearch() {
  const { t, locale } = useI18n();
  const [q, setQ] = useState("");
  const [submitted, setSubmitted] = useState("");

  const examples =
    locale === "en"
      ? EXAMPLES_EN
      : locale === "zh-Hant"
        ? EXAMPLES_ZH.map(toTraditional)
        : EXAMPLES_ZH;

  const results = useMemo(() => {
    if (!submitted) return [];
    // 白话症状模糊检索；简/繁统一转简体再匹配古本库
    let query = toSimplified(submitted);
    if (locale === "en") {
      const lower = submitted.toLowerCase();
      const extras: string[] = [];
      for (const [phrase, tokens] of Object.entries(EN_SEARCH_ALIASES)) {
        if (lower.includes(phrase)) extras.push(...tokens);
      }
      if (extras.length) query = toSimplified(`${submitted} ${extras.join(" ")}`);
    }
    return searchFormulas(query, 12);
  }, [submitted, locale]);

  return (
    <div className="animate-rise mx-auto max-w-3xl">
      <p className="text-sm tracking-[0.25em] text-gold">{t("searchEyebrow")}</p>
      <h1 className="mt-2 font-[family-name:var(--font-display)] text-3xl">
        {t("searchTitle")}
      </h1>
      <p className="mt-2 text-ink-soft">{t("searchLead")}</p>
      <div className="mt-5 flex flex-col gap-2 sm:flex-row">
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") setSubmitted(q.trim());
          }}
          placeholder={t("searchPlaceholder")}
          className="flex-1 rounded-xl border border-line bg-paper px-4 py-3 outline-none focus:border-cinnabar"
        />
        <button
          type="button"
          onClick={() => setSubmitted(q.trim())}
          className="rounded-xl bg-ink px-5 py-3 text-paper"
        >
          {t("searchBtn")}
        </button>
      </div>
      <div className="mt-3 flex flex-wrap gap-2">
        {examples.map((ex) => (
          <button
            key={ex}
            type="button"
            onClick={() => {
              setQ(ex);
              setSubmitted(ex);
            }}
            className="rounded-full border border-line bg-paper px-3 py-1 text-sm text-ink-soft hover:border-cinnabar"
          >
            {ex}
          </button>
        ))}
      </div>

      <div className="mt-6 space-y-4">
        {submitted && (
          <p className="text-sm text-ink-soft">
            「{submitted}」→ {results.length} {t("searchResults")}
          </p>
        )}
        {results.map((f) => (
          <FormulaWithLilifa key={f.id} formula={f} dense fullText />
        ))}
      </div>
    </div>
  );
}
