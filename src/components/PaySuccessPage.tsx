"use client";

import Link from "next/link";
import { useEffect, useMemo } from "react";
import { useSearchParams } from "next/navigation";
import { unlockSession } from "@/lib/payment";
import { useI18n } from "@/lib/i18n/LocaleProvider";

export function PaySuccessPage() {
  const { t } = useI18n();
  const params = useSearchParams();
  const product = useMemo(() => {
    const raw = params.get("product");
    if (raw === "book" || raw === "unlock") return raw;
    return "unlock";
  }, [params]);

  useEffect(() => {
    if (product === "unlock") {
      unlockSession();
    }
  }, [product]);

  const isBook = product === "book";

  return (
    <div className="animate-rise mx-auto max-w-lg rounded-2xl border border-line bg-paper p-6">
      <p className="text-center text-sm tracking-[0.2em] text-gold">
        {t("paySuccessEyebrow")}
      </p>
      <h1 className="mt-2 text-center font-[family-name:var(--font-display)] text-3xl text-ink">
        {isBook ? t("paySuccessBookTitle") : t("paySuccessUnlockTitle")}
      </h1>
      <p className="mt-3 text-center text-sm leading-relaxed text-ink-soft">
        {isBook ? t("paySuccessBookLead") : t("paySuccessUnlockLead")}
      </p>

      {isBook ? (
        <div className="mt-6 space-y-3 text-left">
          <p className="text-sm text-ink-soft">{t("bookPaySuccessShipHint")}</p>
          <Link
            href="/book"
            className="inline-block rounded-xl bg-cinnabar px-5 py-3 text-paper"
          >
            {t("bookBackToPay")}
          </Link>
        </div>
      ) : (
        <div className="mt-6 flex flex-col gap-2 sm:flex-row sm:justify-center">
          <Link
            href="/external"
            className="rounded-xl bg-cinnabar px-5 py-3 text-center text-paper"
          >
            {t("paySuccessGoExternal")}
          </Link>
          <Link
            href="/"
            className="rounded-xl border border-line px-5 py-3 text-center text-ink-soft"
          >
            {t("resultHome")}
          </Link>
        </div>
      )}
    </div>
  );
}
