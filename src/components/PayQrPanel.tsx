"use client";

import { QR_SRC, type PayMethod } from "@/lib/payment";
import { useI18n } from "@/lib/i18n/LocaleProvider";

export function PayQrPanel({ method }: { method: Exclude<PayMethod, "card_usd"> }) {
  const { t } = useI18n();
  const label = method === "wechat" ? t("payWechat") : t("payAlipay");

  return (
    <div className="mt-3 rounded-xl border border-line bg-bg px-3 py-4 text-center">
      <p className="text-sm text-ink-soft">{t("payQrHint")}</p>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={QR_SRC[method]}
        alt={label}
        className="mx-auto mt-3 h-56 w-56 rounded-lg border border-line bg-paper object-contain"
      />
      <p className="mt-2 text-xs text-ink-soft">{label}</p>
    </div>
  );
}
