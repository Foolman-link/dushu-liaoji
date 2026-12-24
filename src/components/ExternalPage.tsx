"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useI18n } from "@/lib/i18n/LocaleProvider";
import { toTraditional } from "@/lib/i18n/s2t";

const CHIPS_ZH = [
  "落枕脖子不能转",
  "颈椎僵痛头晕",
  "腰痛坐骨放射痛",
  "肩周抬臂困难",
  "网球肘肘外侧痛",
  "咳嗽气喘鼻炎",
  "乳腺胀痛结节",
  "心悸胸闷",
];

const CHIPS_EN = [
  "wry neck cannot turn",
  "stiff cervical dizziness",
  "low back sciatica",
  "frozen shoulder",
  "tennis elbow",
  "cough rhinitis",
  "breast swelling nodule",
  "palpitation chest tightness",
];

export function ExternalPage() {
  const { t, locale } = useI18n();
  const router = useRouter();
  const [text, setText] = useState("");
  const [error, setError] = useState("");

  const chipsBase = locale === "en" ? CHIPS_EN : CHIPS_ZH;
  const chips =
    locale === "zh-Hant" ? chipsBase.map(toTraditional) : chipsBase;

  function goQuery(value?: string) {
    const next = (value ?? text).trim();
    if (!next) {
      setError(t("homePromptEmptyExternal"));
      return;
    }
    setError("");
    setText(next);
    router.push(`/query?mode=external&q=${encodeURIComponent(next)}`);
  }

  return (
    <div className="animate-rise mx-auto max-w-3xl">
      <p className="text-sm tracking-[0.25em] text-gold">{t("externalEyebrow")}</p>
      <h1 className="mt-2 font-[family-name:var(--font-display)] text-3xl sm:text-4xl">
        {t("externalTitle")}
      </h1>
      <p className="mt-2 text-ink-soft">{t("externalLead")}</p>

      <div className="mt-8 rounded-3xl border border-moss/40 bg-paper p-3 ring-1 ring-moss/15 sm:p-4">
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
          placeholder={t("homePromptPlaceholderExternal")}
          className="w-full resize-none bg-transparent px-1 py-2 text-base leading-relaxed outline-none placeholder:text-ink-soft/80"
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
            className="shrink-0 rounded-xl bg-moss px-5 py-2.5 text-paper shadow-lg shadow-moss/20"
          >
            {t("homePromptSubmit")}
          </button>
        </div>
      </div>

      <p className="mt-6 text-sm text-moss">{t("homePromptHintExternal")}</p>
      <div className="mt-3 flex flex-wrap gap-2">
        {chips.map((chip) => (
          <button
            key={chip}
            type="button"
            onClick={() => goQuery(chip)}
            className="rounded-full border border-moss/30 bg-moss/5 px-3 py-1.5 text-left text-sm text-ink transition hover:border-moss"
          >
            {chip}
            <span className="ml-1 opacity-50">→</span>
          </button>
        ))}
      </div>

      <div className="mt-8 flex flex-wrap gap-4 text-sm">
        <Link
          href="/consult"
          className="text-cinnabar underline-offset-4 hover:underline"
        >
          {t("externalCta")}
        </Link>
        <Link href="/" className="text-ink-soft underline-offset-4 hover:underline">
          {t("navHome")}
        </Link>
      </div>
    </div>
  );
}
