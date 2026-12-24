"use client";

import Link from "next/link";
import {
  formulaChapter,
  formulaCompositionLines,
  formulaName,
  formulaSyndrome,
  formulaSystem,
} from "@/lib/i18n/formula-display";
import { useI18n } from "@/lib/i18n/LocaleProvider";
import { isChineseLocale } from "@/lib/i18n/s2t";
import {
  findLilifaFrameIdForFormula,
  lilifaPageHref,
} from "@/lib/lilifa";
import type { FormulaHit } from "@/lib/types";

type Props = {
  formula: FormulaHit;
  /** Longer excerpt on query detail / formula mode */
  dense?: boolean;
  /** Show full classical passage + decoction (no truncation) */
  fullText?: boolean;
  /** 覆盖自动匹配的理法框架 id（问诊／快速问诊可传入当前简析） */
  lilifaFrameId?: string | null;
};

export function FormulaResultCard({
  formula: f,
  dense = false,
  fullText = false,
  lilifaFrameId = null,
}: Props) {
  const { t, locale } = useI18n();
  const vertical = isChineseLocale(locale);
  const syndrome = formulaSyndrome(f, locale);
  const synLimit = fullText ? 10000 : dense ? 320 : 240;
  const compositionLines = fullText
    ? formulaCompositionLines(f, locale)
    : formulaCompositionLines(f, locale, dense ? 360 : 240);
  const name = formulaName(f, locale);
  const meta = `${formulaSystem(f, locale)} · ${formulaChapter(f, locale)}`;
  const frameId =
    lilifaFrameId ||
    findLilifaFrameIdForFormula(f.formulaSimplified) ||
    findLilifaFrameIdForFormula(f.formula);
  const lilifaHref = frameId
    ? lilifaPageHref(frameId, f.formulaSimplified || f.formula)
    : null;

  return (
    <article className="rounded-2xl border border-line bg-paper p-5">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        {lilifaHref ? (
          <Link
            href={lilifaHref}
            className="rounded-lg border border-moss/35 bg-moss/5 px-2.5 py-1 text-xs text-moss hover:bg-moss/10"
          >
            {t("lilifaCardLink")}
          </Link>
        ) : (
          <span />
        )}
        <span className="text-xs text-ink-soft">
          {t("resultScore")} {f.score}
        </span>
      </div>

      {vertical ? (
        <div
          className={`formula-col-board w-full overflow-x-auto overflow-y-hidden ${
            fullText ? "max-h-[40rem]" : "max-h-[28rem]"
          }`}
        >
          {/* row-reverse：DOM 靠前的列在视觉最右侧。先卷次大标题，再方名，再正文。 */}
          <div className="formula-col formula-col-meta">{meta}</div>
          <h3 className="formula-col formula-col-title">{name}</h3>
          <p className="formula-col formula-col-body">
            {syndrome.slice(0, synLimit)}
            {syndrome.length > synLimit ? "…" : ""}
          </p>
          {compositionLines.map((line, i) => (
            <p key={`${i}-${line.slice(0, 12)}`} className="formula-col formula-col-body">
              {line}
            </p>
          ))}
        </div>
      ) : (
        <>
          <h3 className="text-xl">{name}</h3>
          <div className="mt-1 text-xs text-moss">{meta}</div>
          <p className="mt-3 text-sm leading-relaxed text-ink-soft">
            {syndrome.slice(0, synLimit)}
            {syndrome.length > synLimit ? "…" : ""}
          </p>
          <div className="mt-4 space-y-1.5 text-sm leading-relaxed text-ink-soft">
            {compositionLines.map((line, i) => (
              <p key={`${i}-${line.slice(0, 12)}`}>{line}</p>
            ))}
          </div>
        </>
      )}
    </article>
  );
}
