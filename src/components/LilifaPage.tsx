"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Suspense, useMemo } from "react";
import { LilifaBriefCard } from "@/components/LilifaBriefCard";
import { useI18n } from "@/lib/i18n/LocaleProvider";
import { toTraditional } from "@/lib/i18n/s2t";
import {
  findLilifaFrameIdForFormula,
  getLilifaByFrameId,
  resolveLilifaBrief,
} from "@/lib/lilifa";

function LilifaPageInner() {
  const { t, locale } = useI18n();
  const params = useSearchParams();
  const frameId = (params.get("frame") || "").trim();
  const fang = (params.get("fang") || "").trim();
  const q = (params.get("q") || "").trim();

  const brief = useMemo(() => {
    // 方名优先：保证点开的理法与该方对应，不被查询页的总框架带偏
    if (fang) {
      const id = findLilifaFrameIdForFormula(fang);
      if (id) return getLilifaByFrameId(id, locale);
    }
    if (frameId) {
      const byId = getLilifaByFrameId(frameId, locale);
      if (byId) return byId;
    }
    if (q) return resolveLilifaBrief(q, locale);
    return null;
  }, [frameId, fang, q, locale]);

  const fangLabel =
    locale === "zh-Hant" && fang ? toTraditional(fang) : fang;

  return (
    <div className="animate-rise mx-auto max-w-3xl">
      <p className="text-sm tracking-[0.25em] text-moss">{t("lilifaEyebrow")}</p>
      <h1 className="mt-2 font-[family-name:var(--font-display)] text-3xl sm:text-4xl">
        {t("lilifaPageTitle")}
      </h1>
      {fangLabel ? (
        <p className="mt-2 text-sm text-ink-soft">
          {t("lilifaPageFangLead")}
          <span className="text-ink">{fangLabel}</span>
        </p>
      ) : null}

      <div className="mt-8">
        {brief ? (
          <LilifaBriefCard brief={brief} focusFang={fang || undefined} />
        ) : (
          <p className="rounded-2xl border border-dashed border-line bg-paper/70 p-5 text-ink-soft">
            {t("lilifaPageEmpty")}
          </p>
        )}
      </div>

      <div className="mt-8 flex flex-wrap gap-3 text-sm">
        <Link href="/" className="rounded-lg border border-line px-4 py-2">
          {t("resultHome")}
        </Link>
        <Link href="/search" className="rounded-lg border border-line px-4 py-2">
          {t("resultSearch")}
        </Link>
        <Link href="/consult" className="rounded-lg border border-line px-4 py-2">
          {t("navConsult")}
        </Link>
      </div>
    </div>
  );
}

export function LilifaPage() {
  return (
    <Suspense
      fallback={
        <p className="text-ink-soft">…</p>
      }
    >
      <LilifaPageInner />
    </Suspense>
  );
}
