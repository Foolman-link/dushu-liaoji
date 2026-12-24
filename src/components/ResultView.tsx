"use client";

import { buildConsultResult } from "@/lib/consult";
import { GUIDE_PAYWALL_ENABLED, isUnlocked } from "@/lib/payment";
import { EMPTY_ANSWERS } from "@/lib/questionnaire";
import type { ConsultAnswers, ExternalProtocol } from "@/lib/types";
import { EXTERNAL_EN } from "@/lib/i18n/external-en";
import { FormulaWithLilifa } from "@/components/FormulaWithLilifa";
import { FormulaResultCard } from "@/components/FormulaResultCard";
import { herbNotes, trialDoseNotes } from "@/lib/i18n/dosage-notes";
import { formulaName } from "@/lib/i18n/formula-display";
import { useI18n } from "@/lib/i18n/LocaleProvider";
import { systemUi, xuShiLabel } from "@/lib/i18n/labels";
import type { Locale } from "@/lib/i18n/messages";
import { directionLabel } from "@/lib/i18n/direction-en";
import { ruleLabel } from "@/lib/i18n/rules-en";
import { isChineseLocale, toTraditional } from "@/lib/i18n/s2t";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { PaymentModal } from "./PaymentModal";

function localizeExternal(
  ex: ExternalProtocol,
  locale: Locale,
): ExternalProtocol {
  if (locale === "en") {
    const en = EXTERNAL_EN[ex.id];
    if (!en) return ex;
    return {
      ...ex,
      title: en.title,
      category: en.category,
      indications: en.indications,
      method: en.method,
      illustrationNote: en.illustrationNote,
      points: en.points ?? ex.points,
      meridians: en.meridians ?? ex.meridians,
    };
  }
  if (locale === "zh-Hant") {
    return {
      ...ex,
      title: toTraditional(ex.title),
      category: toTraditional(ex.category),
      indications: ex.indications.map(toTraditional),
      method: toTraditional(ex.method),
      illustrationNote: toTraditional(ex.illustrationNote),
      points: ex.points.map((p) => ({
        name: toTraditional(p.name),
        locate: toTraditional(p.locate),
      })),
      meridians: ex.meridians?.map(toTraditional),
      auxFormulas: ex.auxFormulas.map(toTraditional),
    };
  }
  return ex;
}

function pathSummaryEn(answers: ConsultAnswers): string {
  const parts = [
    answers.system ? `Entry: ${systemUi(answers.system, "en").full}` : "Entry: unset",
    answers.virusThroat ? "Throat branch" : null,
    answers.bodyPainSevere ? "Whole-body pain branch" : null,
    answers.system !== "shaoyin" &&
    answers.system !== "jueyin" &&
    (answers.system === "taiyang" ||
      answers.system === "shaoyang" ||
      answers.coldHeat === "恶寒发热同见" ||
      answers.coldHeat === "往来寒热" ||
      answers.cause === "受凉吹风")
      ? "Exterior → default Xiao Chaihu"
      : null,
  ];
  return parts.filter(Boolean).join(" · ");
}

export function ResultView() {
  const { t, locale } = useI18n();
  const [answers, setAnswers] = useState<ConsultAnswers | null>(null);
  const [unlocked, setUnlocked] = useState(() => isUnlocked());
  const [payOpen, setPayOpen] = useState(false);

  useEffect(() => {
    try {
      const raw = sessionStorage.getItem("dushu-liaoji-answers");
      if (raw) setAnswers(JSON.parse(raw) as ConsultAnswers);
      else setAnswers(EMPTY_ANSWERS);
    } catch {
      setAnswers(EMPTY_ANSWERS);
    }
    setUnlocked(isUnlocked());
  }, []);

  const result = useMemo(
    () => (answers ? buildConsultResult(answers) : null),
    [answers],
  );

  if (!answers || !result) {
    return (
      <p className="text-ink-soft">
        {locale === "en"
          ? "Summarizing consultation…"
          : locale === "zh-Hant"
            ? "正在匯總問診…"
            : "正在汇总问诊…"}
      </p>
    );
  }

  const systemLabel = answers.system
    ? systemUi(answers.system, locale).full
    : locale === "zh-Hant"
      ? toTraditional(result.systemLabel)
      : result.systemLabel;
  const path =
    locale === "en"
      ? pathSummaryEn(answers)
      : locale === "zh-Hant"
        ? toTraditional(result.pathSummary)
        : result.pathSummary;
  const externals = result.external.map((ex) => localizeExternal(ex, locale));
  const joinMark = isChineseLocale(locale) ? "、" : ", ";

  return (
    <div className="animate-rise mx-auto max-w-3xl">
      <p className="text-sm tracking-[0.25em] text-gold">{t("resultSummary")}</p>
      <h1 className="mt-2 font-[family-name:var(--font-display)] text-3xl sm:text-4xl">
        {systemLabel}
      </h1>
      <p className="mt-2 text-ink-soft">{path}</p>

      <div className="mt-6 grid gap-3 sm:grid-cols-3">
        <div className="rounded-2xl border border-line bg-paper p-4">
          <div className="text-xs text-ink-soft">{t("resultXuShi")}</div>
          <div className="mt-1 text-lg">{xuShiLabel(result.xuShi, locale)}</div>
        </div>
        <div className="rounded-2xl border border-line bg-paper p-4 sm:col-span-2">
          <div className="text-xs text-ink-soft">{t("resultRules")}</div>
          <ul className="mt-1 space-y-1 text-sm leading-relaxed">
            {result.rulesApplied.length ? (
              result.rulesApplied.map((r) => (
                <li key={r}>· {ruleLabel(r, locale)}</li>
              ))
            ) : (
              <li>{t("resultRulesFallback")}</li>
            )}
          </ul>
        </div>
      </div>

      <section className="mt-8">
        <h2 className="font-[family-name:var(--font-display)] text-2xl">
          {t("resultFormulaTitle")}
        </h2>
        <p className="mt-1 text-sm text-ink-soft">
          {t("resultFormulaLead")}
          <span className="text-ink">
            {directionLabel(result.directionName, locale)}
          </span>
        </p>

        <div className="mt-4 space-y-4">
          {result.primaryFormulas.slice(0, 1).map((f) =>
            unlocked ? (
              <FormulaWithLilifa key={f.id} formula={f} dense />
            ) : (
              <article
                key={f.id}
                className="rounded-2xl border border-line bg-paper p-5"
              >
                <h3 className="text-xl">{formulaName(f, locale)}</h3>
                <p className="mt-3 text-sm text-ink-soft">
                  {t("resultLockedHint")}
                </p>
              </article>
            ),
          )}
        </div>

        <p className="mt-4 rounded-xl border border-cinnabar/25 bg-cinnabar/5 px-4 py-3 text-sm leading-relaxed text-cinnabar">
          {t("resultFormulaWarning")}
        </p>
        <div className="mt-3 overflow-hidden rounded-xl border border-line bg-paper text-left">
          <h3 className="border-b border-line px-4 py-3 font-[family-name:var(--font-display)] text-lg">
            {t("resultDosageTitle")}
          </h3>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[20rem] border-collapse text-sm">
              <thead>
                <tr className="bg-bg/80 text-left text-ink-soft">
                  <th className="whitespace-nowrap border-b border-line px-4 py-2.5 font-medium">
                    {t("resultDosageColHerb")}
                  </th>
                  <th className="border-b border-line px-4 py-2.5 font-medium">
                    {t("resultDosageColNote")}
                  </th>
                </tr>
              </thead>
              <tbody>
                {herbNotes(locale).map((note) => (
                  <tr key={note.title} className="align-top odd:bg-paper even:bg-bg/40">
                    <th
                      scope="row"
                      className="whitespace-nowrap border-b border-line/80 px-4 py-2.5 font-medium text-ink"
                    >
                      {note.title}
                    </th>
                    <td className="border-b border-line/80 px-4 py-2.5 leading-relaxed text-ink-soft">
                      {note.body}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="mt-3 overflow-hidden rounded-xl border border-line bg-paper text-left">
          <h3 className="border-b border-line px-4 py-3 font-[family-name:var(--font-display)] text-lg">
            {t("resultTrialDoseTitle")}
          </h3>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[20rem] border-collapse text-sm">
              <thead>
                <tr className="bg-bg/80 text-left text-ink-soft">
                  <th className="whitespace-nowrap border-b border-line px-4 py-2.5 font-medium">
                    {t("resultDosageColHerb")}
                  </th>
                  <th className="border-b border-line px-4 py-2.5 font-medium">
                    {t("resultDosageColNote")}
                  </th>
                </tr>
              </thead>
              <tbody>
                {trialDoseNotes(locale).map((note) => (
                  <tr key={note.title} className="align-top odd:bg-paper even:bg-bg/40">
                    <th
                      scope="row"
                      className="whitespace-nowrap border-b border-line/80 px-4 py-2.5 font-medium text-ink"
                    >
                      {note.title}
                    </th>
                    <td className="border-b border-line/80 px-4 py-2.5 leading-relaxed text-ink-soft">
                      {note.body}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {externals.length > 0 ? (
        <section className="mt-10">
          <h2 className="font-[family-name:var(--font-display)] text-2xl">
            {t("resultExternalTitle")}
          </h2>
          <p className="mt-1 text-sm text-ink-soft">{t("resultExternalLead")}</p>
          <div className="mt-4 space-y-4">
            {externals.map((ex) => (
              <article
                key={ex.id}
                className="rounded-2xl border border-line bg-paper p-5"
              >
                <div className="text-xs tracking-widest text-moss">{ex.category}</div>
                <h3 className="mt-1 text-xl">{ex.title}</h3>
                <p className="mt-2 text-sm text-ink-soft">
                  {ex.indications.join(joinMark)}
                </p>
                {unlocked ? (
                  <>
                    {ex.meridians && (
                      <p className="mt-3 text-sm">
                        <span className="text-ink-soft">{t("resultMeridians")}</span>
                        {ex.meridians.join(joinMark)}
                      </p>
                    )}
                    <ul className="mt-3 space-y-2 text-sm leading-relaxed">
                      {ex.points.map((p) => (
                        <li key={p.name}>
                          <strong>{p.name}</strong> — {p.locate}
                        </li>
                      ))}
                    </ul>
                    <p className="mt-3 rounded-xl bg-bg px-3 py-2 text-sm leading-relaxed">
                      {ex.method}
                    </p>
                  </>
                ) : (
                  <div className="mt-3 rounded-xl bg-bg/80 px-3 py-3 text-sm text-ink-soft blur-[1.5px] select-none">
                    {t("resultHidden")}
                  </div>
                )}
              </article>
            ))}
          </div>
        </section>
      ) : null}

      {GUIDE_PAYWALL_ENABLED && !unlocked && (
        <div className="sticky bottom-4 mt-8 rounded-2xl border border-cinnabar/30 bg-paper/95 p-4 shadow-xl backdrop-blur">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <div className="font-[family-name:var(--font-display)] text-lg">
                {t("resultUnlockTitle")}
              </div>
              <div className="text-sm text-ink-soft">{t("resultUnlockPrice")}</div>
            </div>
            <button
              type="button"
              onClick={() => setPayOpen(true)}
              className="animate-seal rounded-xl bg-cinnabar px-5 py-3 text-paper"
            >
              {t("resultUnlockBtn")}
            </button>
          </div>
        </div>
      )}

      {GUIDE_PAYWALL_ENABLED && unlocked && (
        <p className="mt-8 rounded-xl border border-moss/30 bg-moss/5 px-4 py-3 text-sm text-moss">
          {t("resultUnlocked")}
        </p>
      )}

      <div className="mt-8 flex flex-wrap gap-3 text-sm">
        <Link href="/consult" className="rounded-lg border border-line px-4 py-2">
          {t("resultAgain")}
        </Link>
        <Link href="/search" className="rounded-lg border border-line px-4 py-2">
          {t("resultSearch")}
        </Link>
        <Link href="/" className="rounded-lg border border-line px-4 py-2">
          {t("resultHome")}
        </Link>
      </div>

      {GUIDE_PAYWALL_ENABLED ? (
        <PaymentModal
          open={payOpen}
          onClose={() => setPayOpen(false)}
          onSuccess={() => {
            setUnlocked(true);
            setPayOpen(false);
          }}
        />
      ) : null}
    </div>
  );
}
