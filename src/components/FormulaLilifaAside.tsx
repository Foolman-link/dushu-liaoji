"use client";

import Link from "next/link";
import {
  getLilifaBriefForFormula,
  lilifaPageHref,
  matchLilifaFocus,
} from "@/lib/lilifa";
import { useI18n } from "@/lib/i18n/LocaleProvider";
import { toTraditional } from "@/lib/i18n/s2t";

type Props = {
  formulaName: string;
};

function loc(text: string, hant: boolean) {
  return hant ? toTraditional(text) : text;
}

/** 查方结果旁：本方理法分析（只突出与该方对应的方向） */
export function FormulaLilifaAside({ formulaName }: Props) {
  const { t, locale } = useI18n();
  const hant = locale === "zh-Hant";
  const brief = getLilifaBriefForFormula(formulaName, locale);
  if (!brief) {
    return (
      <aside className="rounded-2xl border border-dashed border-line bg-paper/60 p-4 text-sm text-ink-soft">
        {t("lilifaAsideEmpty")}
      </aside>
    );
  }

  const focus = matchLilifaFocus(brief, formulaName);
  const directions =
    focus.directionIdx.length > 0
      ? brief.directions.filter((_, i) => focus.directionIdx.includes(i))
      : brief.directions.slice(0, 1);
  const formulas =
    focus.formulaIdx.length > 0
      ? brief.formulas.filter((_, i) => focus.formulaIdx.includes(i))
      : brief.formulas.slice(0, 1);
  const href = lilifaPageHref(brief.id, formulaName);

  return (
    <aside className="rounded-2xl border border-moss/30 bg-moss/[0.05] p-4 sm:p-5">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <p className="text-xs tracking-[0.2em] text-moss">{t("lilifaAsideEyebrow")}</p>
        <Link
          href={href}
          className="text-xs text-moss underline-offset-2 hover:underline"
        >
          {t("lilifaAsideMore")}
        </Link>
      </div>
      <h3 className="mt-1 font-[family-name:var(--font-display)] text-lg">
        {loc(brief.topic, hant)}
      </h3>
      <p className="mt-2 text-sm leading-relaxed text-ink-soft">
        {loc(brief.core, hant)}
      </p>

      {directions.length > 0 ? (
        <div className="mt-4 space-y-2">
          <p className="text-xs font-medium text-ink">{t("lilifaFocusDirections")}</p>
          {directions.map((d) => (
            <div
              key={d.title}
              className="rounded-xl border border-moss/25 bg-paper px-3 py-2.5 text-sm leading-relaxed"
            >
              <div className="font-medium text-ink">{loc(d.title, hant)}</div>
              <p className="mt-1 text-ink-soft">{loc(d.mechanism, hant)}</p>
              <p className="mt-1 text-ink-soft">
                <span className="text-ink">{t("lilifaSigns")}</span>
                {loc(d.signs, hant)}
              </p>
              <p className="mt-1 text-moss">
                <span className="text-ink">{t("lilifaDirectionFormula")}</span>
                {loc(d.formula, hant)}
              </p>
            </div>
          ))}
        </div>
      ) : null}

      {formulas.length > 0 ? (
        <ul className="mt-3 space-y-1.5 text-sm">
          {formulas.map((f) => (
            <li
              key={f.when}
              className="rounded-lg border border-line/70 bg-paper/80 px-3 py-2"
            >
              <span className="text-ink-soft">{loc(f.when, hant)} → </span>
              <span className="font-medium text-ink">{loc(f.formula, hant)}</span>
              {f.note ? (
                <p className="mt-1 text-xs text-ink-soft">{loc(f.note, hant)}</p>
              ) : null}
            </li>
          ))}
        </ul>
      ) : null}
    </aside>
  );
}
