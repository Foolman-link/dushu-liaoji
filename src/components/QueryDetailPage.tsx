"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Suspense, useEffect, useMemo, useState } from "react";
import { PaymentModal } from "@/components/PaymentModal";
import { FormulaWithLilifa } from "@/components/FormulaWithLilifa";
import { matchExternalByText } from "@/lib/external";
import { searchFormulasByMode } from "@/lib/formulas";
import { EXTERNAL_EN } from "@/lib/i18n/external-en";
import { useI18n } from "@/lib/i18n/LocaleProvider";
import { isChineseLocale, toTraditional } from "@/lib/i18n/s2t";
import { GUIDE_PAYWALL_ENABLED, isUnlocked } from "@/lib/payment";
import { buildSearchQuery, parsePromptMode } from "@/lib/query-search";

function QueryDetailInner() {
  const { t, locale } = useI18n();
  const router = useRouter();
  const params = useSearchParams();
  const initialQ = (params.get("q") || "").trim();
  const mode = parsePromptMode(params.get("mode"));

  const [text, setText] = useState(initialQ);
  const [error, setError] = useState("");
  const [unlocked, setUnlocked] = useState(() => isUnlocked());
  const [payOpen, setPayOpen] = useState(false);

  useEffect(() => {
    setText(initialQ);
  }, [initialQ]);

  useEffect(() => {
    setUnlocked(isUnlocked());
  }, []);

  const query = initialQ;
  const joinMark = isChineseLocale(locale) ? "、" : ", ";

  const { formulas, externals } = useMemo(() => {
    if (!query) {
      return { formulas: [], externals: [] };
    }
    const q = buildSearchQuery(query, locale);
    return {
      formulas: searchFormulasByMode(q, mode, mode === "formula" ? 40 : 8),
      externals:
        mode === "external" ? matchExternalByText(q, 8) : [],
    };
  }, [query, mode, locale]);

  function emptyMessage() {
    if (mode === "external") return t("homePromptEmptyExternal");
    return t("homePromptEmptyFormula");
  }

  function runAgain(value?: string) {
    const next = (value ?? text).trim();
    if (!next) {
      setError(emptyMessage());
      return;
    }
    setError("");
    router.push(`/query?mode=${mode}&q=${encodeURIComponent(next)}`);
  }

  const modeLabel =
    mode === "external"
      ? t("homePromptTabExternal")
      : t("homePromptTabFormula");

  const modeHint =
    mode === "external"
      ? t("homePromptModeExternal")
      : t("homePromptModeFormula");

  const placeholder =
    mode === "external"
      ? t("homePromptPlaceholderExternal")
      : t("homePromptPlaceholderFormula");

  return (
    <div className="animate-rise mx-auto max-w-3xl">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Link
          href="/"
          className="text-sm text-cinnabar underline-offset-4 hover:underline"
        >
          ← {t("queryBackHome")}
        </Link>
        <span
          className={`rounded-full px-3 py-1 text-xs ${
            mode === "external"
              ? "bg-moss/10 text-moss"
              : "bg-cinnabar/10 text-cinnabar"
          }`}
        >
          {modeLabel}
        </span>
      </div>

      <p className="mt-4 text-sm tracking-[0.25em] text-gold">
        {t("queryEyebrow")}
      </p>
      <h1 className="mt-2 font-[family-name:var(--font-display)] text-3xl sm:text-4xl">
        {t("queryTitle")}
      </h1>
      <p className="mt-2 text-ink-soft">{t("queryLead")}</p>

      <div
        className={`mt-6 rounded-3xl border bg-paper p-3 sm:p-4 ${
          mode === "external"
            ? "border-moss/40 ring-1 ring-moss/15"
            : "border-cinnabar/40 ring-1 ring-cinnabar/15"
        }`}
      >
        <textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter" && !e.shiftKey) {
              e.preventDefault();
              runAgain();
            }
          }}
          rows={3}
          placeholder={placeholder}
          className="w-full resize-none bg-transparent px-1 py-2 text-base leading-relaxed outline-none placeholder:text-ink-soft/80"
        />
        <div className="mt-2 flex items-center justify-between gap-3">
          {error ? (
            <p className="text-sm text-cinnabar">{error}</p>
          ) : modeHint ? (
            <p className="text-xs text-ink-soft">{modeHint}</p>
          ) : (
            <span />
          )}
          <button
            type="button"
            onClick={() => runAgain()}
            className={`shrink-0 rounded-xl px-5 py-2.5 text-paper shadow-lg ${
              mode === "external"
                ? "bg-moss shadow-moss/20"
                : "bg-cinnabar shadow-cinnabar/20"
            }`}
          >
            {t("homePromptSubmit")}
          </button>
        </div>
      </div>

      {!query ? (
        <p className="mt-8 rounded-2xl border border-dashed border-line bg-paper/70 p-5 text-ink-soft">
          {t("queryEmpty")}
        </p>
      ) : (
        <div className="mt-10 space-y-10">
          {mode !== "external" && (
            <section>
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h2 className="font-[family-name:var(--font-display)] text-2xl">
                  {t("homeResultFormulas")}
                </h2>
                <p className="text-sm text-ink-soft">
                  「{query}」→ {formulas.length}{" "}
                  {mode === "formula"
                    ? t("queryExactPassages")
                    : t("searchResults")}
                </p>
              </div>
              {mode === "formula" && formulas.length > 0 && (
                <p className="mt-2 text-sm text-ink-soft">{t("queryExactLead")}</p>
              )}
              <div className="mt-4 space-y-3">
                {formulas.length === 0 && (
                  <p className="rounded-2xl border border-dashed border-line bg-paper/70 p-4 text-ink-soft">
                    {t("queryEmptyFormulaName")}
                  </p>
                )}
                {formulas.map((f) => (
                  <FormulaWithLilifa
                    key={f.id}
                    formula={f}
                    dense
                    fullText
                  />
                ))}
              </div>
            </section>
          )}

          {mode === "external" && (
            <section>
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h2 className="font-[family-name:var(--font-display)] text-2xl">
                  {t("homeResultExternalPoints")}
                </h2>
                <p className="text-sm text-ink-soft">
                  「{query}」→ {externals.length}{" "}
                  {locale === "en" ? "protocols" : "组外治"}
                </p>
              </div>
              {GUIDE_PAYWALL_ENABLED &&
                externals.length > 0 &&
                !unlocked && (
                <p className="mt-2 text-sm text-ink-soft">
                  {t("homeResultExternalLocked")}
                </p>
              )}
              <div className="mt-4 space-y-3">
                {externals.length === 0 && (
                  <p className="rounded-2xl border border-dashed border-line bg-paper/70 p-4 text-ink-soft">
                    {locale === "en"
                      ? "No external-care match yet. Try neck, shoulder, cough, rhinitis, etc."
                      : "暂无匹配外治。可补充颈椎、肩周、咳嗽、鼻炎等关键词。"}
                  </p>
                )}
                {externals.map((ex) => {
                  const en = EXTERNAL_EN[ex.id];
                  let title = ex.title;
                  let method = ex.method;
                  let indications = ex.indications;
                  let points = ex.points;
                  let category = ex.category;
                  if (locale === "en" && en) {
                    title = en.title;
                    method = en.method;
                    indications = en.indications;
                    points = en.points ?? ex.points;
                    category = en.category ?? ex.category;
                  } else if (locale === "zh-Hant") {
                    title = toTraditional(ex.title);
                    method = toTraditional(ex.method);
                    indications = ex.indications.map(toTraditional);
                    points = ex.points.map((p) => ({
                      name: toTraditional(p.name),
                      locate: toTraditional(p.locate),
                    }));
                    category = toTraditional(ex.category);
                  }

                  const lockDetail = !unlocked;
                  const showDetail = unlocked;

                  return (
                    <article
                      key={ex.id}
                      className="rounded-2xl border border-line bg-paper p-5"
                    >
                      <div className="text-xs tracking-widest text-moss">
                        {category}
                      </div>
                      <h3 className="mt-1 text-xl">{title}</h3>
                      <p className="mt-2 text-sm text-ink-soft">
                        {indications.join(joinMark)}
                      </p>
                      {showDetail ? (
                        <>
                          <div className="mt-4">
                            <div className="text-sm font-medium text-ink">
                              {locale === "en"
                                ? "Points"
                                : locale === "zh-Hant"
                                  ? "腧穴"
                                  : "腧穴"}
                            </div>
                            <ul className="mt-2 space-y-2 text-sm leading-relaxed">
                              {points.map((p) => (
                                <li key={p.name}>
                                  <strong>{p.name}</strong>
                                  <span className="text-ink-soft">
                                    {" "}
                                    — {p.locate}
                                  </span>
                                </li>
                              ))}
                            </ul>
                          </div>
                          <p className="mt-3 rounded-xl bg-bg px-3 py-2 text-sm leading-relaxed">
                            {method}
                          </p>
                        </>
                      ) : (
                        <div className="mt-4 rounded-xl bg-bg/80 px-3 py-3 text-sm text-ink-soft blur-[1.5px] select-none">
                          {lockDetail
                            ? t("homeResultExternalHidden")
                            : t("resultHidden")}
                        </div>
                      )}
                    </article>
                  );
                })}
              </div>
            </section>
          )}

          {GUIDE_PAYWALL_ENABLED &&
            mode === "external" &&
            externals.length > 0 &&
            !unlocked && (
            <div className="sticky bottom-4 rounded-2xl border border-cinnabar/30 bg-paper/95 p-4 shadow-xl backdrop-blur">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <div className="font-[family-name:var(--font-display)] text-lg">
                    {t("homeResultExternalUnlockTitle")}
                  </div>
                  <div className="text-sm text-ink-soft">
                    {t("resultUnlockPrice")}
                  </div>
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

          {GUIDE_PAYWALL_ENABLED && mode === "external" && unlocked && (
            <p className="rounded-xl border border-moss/30 bg-moss/5 px-4 py-3 text-sm text-moss">
              {t("resultUnlocked")}
            </p>
          )}

          <div className="flex flex-wrap gap-4 text-sm">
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
          </div>
        </div>
      )}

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

export function QueryDetailPage() {
  return (
    <Suspense fallback={<p className="text-ink-soft">…</p>}>
      <QueryDetailInner />
    </Suspense>
  );
}
