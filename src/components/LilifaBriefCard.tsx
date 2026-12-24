"use client";

import Link from "next/link";
import type { LilifaBrief } from "@/lib/lilifa";
import {
  formulaIntroHref,
  matchLilifaFocus,
  textMentionsFormula,
} from "@/lib/lilifa";
import { useI18n } from "@/lib/i18n/LocaleProvider";
import { toTraditional } from "@/lib/i18n/s2t";

type Props = {
  brief: LilifaBrief;
  /** 高亮／分区展示与该方对应的理法 */
  focusFang?: string;
};

function loc(text: string, hant: boolean) {
  return hant ? toTraditional(text) : text;
}

function FormulaRow({
  when,
  formula,
  note,
  hant,
  muted,
}: {
  when: string;
  formula: string;
  note?: string;
  hant: boolean;
  muted?: boolean;
}) {
  const href = formulaIntroHref(formula);
  const body = (
    <>
      <span className="text-ink-soft">{loc(when, hant)} → </span>
      <span className={muted ? "underline-offset-2" : "font-medium text-ink"}>
        {loc(formula, hant)}
      </span>
      {note ? (
        <p className="mt-1 text-xs text-ink-soft">{loc(note, hant)}</p>
      ) : null}
    </>
  );

  const className = `block rounded-xl border px-3 py-2.5 text-sm leading-relaxed transition ${
    muted
      ? "border-line/60 bg-paper/50 text-ink-soft hover:border-moss/40 hover:bg-paper hover:text-ink"
      : "border-line/70 bg-paper hover:border-moss/40"
  } ${href ? "cursor-pointer" : ""}`;

  if (href) {
    return (
      <Link href={href} className={className}>
        {body}
      </Link>
    );
  }
  return <div className={className}>{body}</div>;
}

export function LilifaBriefCard({ brief, focusFang }: Props) {
  const { t, locale } = useI18n();
  const hant = locale === "zh-Hant";
  const focus = focusFang?.trim()
    ? matchLilifaFocus(brief, focusFang.trim())
    : null;
  const hasFocus =
    !!focus && (focus.directionIdx.length > 0 || focus.formulaIdx.length > 0);

  const focusDirections = hasFocus
    ? brief.directions.filter((_, i) => focus!.directionIdx.includes(i))
    : [];
  const otherDirections = hasFocus
    ? brief.directions.filter((_, i) => !focus!.directionIdx.includes(i))
    : brief.directions;
  const focusFormulas = hasFocus
    ? brief.formulas.filter((_, i) => focus!.formulaIdx.includes(i))
    : [];
  const otherFormulas = hasFocus
    ? brief.formulas.filter((_, i) => !focus!.formulaIdx.includes(i))
    : brief.formulas;

  return (
    <section className="rounded-2xl border border-moss/30 bg-moss/[0.04] p-5 sm:p-6">
      <p className="text-sm tracking-[0.2em] text-moss">{t("lilifaEyebrow")}</p>
      <h2 className="mt-1 font-[family-name:var(--font-display)] text-2xl">
        {loc(brief.topic, hant)}
      </h2>
      <p className="mt-3 text-sm leading-relaxed text-ink">{loc(brief.overview, hant)}</p>
      <p className="mt-2 text-sm leading-relaxed text-ink-soft">
        <span className="text-ink">{t("lilifaCore")} </span>
        {loc(brief.core, hant)}
      </p>

      {hasFocus && focusDirections.length > 0 ? (
        <>
          <h3 className="mt-5 font-[family-name:var(--font-display)] text-lg text-moss">
            {t("lilifaFocusDirections")}
          </h3>
          <ol className="mt-2 space-y-3">
            {focusDirections.map((d, i) => (
              <li
                key={`focus-d-${d.title}`}
                className="rounded-xl border border-moss/40 bg-paper px-3 py-3 text-sm leading-relaxed shadow-sm"
              >
                <div className="font-medium text-ink">
                  {i + 1}. {loc(d.title, hant)}
                </div>
                <p className="mt-1 text-ink-soft">{loc(d.mechanism, hant)}</p>
                <p className="mt-1 text-ink-soft">
                  <span className="text-ink">{t("lilifaSigns")}</span>
                  {loc(d.signs, hant)}
                </p>
                <p className="mt-1 text-moss">
                  <span className="text-ink">{t("lilifaDirectionFormula")}</span>
                  {(() => {
                    const href = formulaIntroHref(d.formula);
                    const label = loc(d.formula, hant);
                    return href ? (
                      <Link href={href} className="underline underline-offset-2 hover:text-cinnabar">
                        {label}
                      </Link>
                    ) : (
                      label
                    );
                  })()}
                </p>
              </li>
            ))}
          </ol>
        </>
      ) : null}

      {hasFocus && focusFormulas.length > 0 ? (
        <>
          <h3 className="mt-5 font-[family-name:var(--font-display)] text-lg text-moss">
            {t("lilifaFocusFormulas")}
          </h3>
          <ul className="mt-2 space-y-2">
            {focusFormulas.map((f) => (
              <li key={`focus-f-${f.when}`}>
                <FormulaRow
                  when={f.when}
                  formula={f.formula}
                  note={f.note}
                  hant={hant}
                />
              </li>
            ))}
          </ul>
        </>
      ) : null}

      {(!hasFocus || otherDirections.length > 0) && (
        <>
          <h3 className="mt-5 font-[family-name:var(--font-display)] text-lg">
            {hasFocus ? t("lilifaOtherDirections") : t("lilifaDirections")}
          </h3>
          <ol className="mt-2 space-y-3">
            {(hasFocus ? otherDirections : brief.directions).map((d, i) => (
              <li
                key={d.title}
                className={`rounded-xl border px-3 py-3 text-sm leading-relaxed ${
                  hasFocus
                    ? "border-line/60 bg-paper/50 text-ink-soft"
                    : "border-line/80 bg-paper/80"
                }`}
              >
                <div className={hasFocus ? "font-medium" : "font-medium text-ink"}>
                  {i + 1}. {loc(d.title, hant)}
                </div>
                <p className="mt-1">{loc(d.mechanism, hant)}</p>
                <p className="mt-1">
                  <span className="text-ink">{t("lilifaSigns")}</span>
                  {loc(d.signs, hant)}
                </p>
                <p className={`mt-1 ${hasFocus ? "" : "text-moss"}`}>
                  <span className="text-ink">{t("lilifaDirectionFormula")}</span>
                  {(() => {
                    const href = formulaIntroHref(d.formula);
                    const label = loc(d.formula, hant);
                    return href ? (
                      <Link
                        href={href}
                        className="underline underline-offset-2 hover:text-cinnabar"
                      >
                        {label}
                      </Link>
                    ) : (
                      label
                    );
                  })()}
                </p>
              </li>
            ))}
          </ol>
        </>
      )}

      <h3 className="mt-5 font-[family-name:var(--font-display)] text-lg">
        {t("lilifaTriage")}
      </h3>
      <ul className="mt-2 space-y-1.5 text-sm leading-relaxed text-ink-soft">
        {brief.triage.map((row) => {
          const hit =
            !!focusFang &&
            (textMentionsFormula(row.then, focusFang) ||
              textMentionsFormula(row.when, focusFang));
          return (
            <li
              key={row.when}
              className={hit ? "rounded-lg bg-moss/10 px-2 py-1 text-ink" : undefined}
            >
              · {loc(row.when, hant)} → {loc(row.then, hant)}
            </li>
          );
        })}
      </ul>

      {(!hasFocus || otherFormulas.length > 0) && (
        <>
          <h3 className="mt-5 font-[family-name:var(--font-display)] text-lg">
            {hasFocus ? t("lilifaOtherFormulas") : t("lilifaFormulas")}
          </h3>
          <ul className="mt-2 space-y-2">
            {(hasFocus ? otherFormulas : brief.formulas).map((f) => (
              <li key={f.when}>
                <FormulaRow
                  when={f.when}
                  formula={f.formula}
                  note={f.note}
                  hant={hant}
                  muted={hasFocus}
                />
              </li>
            ))}
          </ul>
        </>
      )}

      <p className="mt-4 text-xs leading-relaxed text-ink-soft">
        {loc(brief.remind, hant)}
      </p>
    </section>
  );
}
