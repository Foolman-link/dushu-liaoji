"use client";

import {
  PRICE,
  getPayPalUrl,
  type PayMethod,
  unlockSession,
} from "@/lib/payment";
import { useI18n } from "@/lib/i18n/LocaleProvider";
import { useState } from "react";
import { PayQrPanel } from "./PayQrPanel";

export function PaymentModal({
  open,
  onClose,
  onSuccess,
}: {
  open: boolean;
  onClose: () => void;
  onSuccess: () => void;
}) {
  const { t } = useI18n();
  const [currency, setCurrency] = useState<"CNY" | "USD">("CNY");
  const [method, setMethod] = useState<PayMethod>("wechat");
  const [paying, setPaying] = useState(false);
  const [error, setError] = useState("");

  if (!open) return null;

  function confirmPaid() {
    setPaying(true);
    setError("");
    unlockSession();
    setPaying(false);
    onSuccess();
  }

  function goPayPal() {
    setError("");
    const url = getPayPalUrl("unlock");
    if (!url) {
      setError(t("payPaypalMissing"));
      return;
    }
    setPaying(true);
    window.location.href = url;
  }

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-ink/45 p-4 sm:items-center">
      <div className="animate-rise w-full max-w-md rounded-2xl border border-line bg-paper p-5 shadow-2xl">
        <div className="mb-1 text-sm tracking-[0.2em] text-ink-soft">{t("payEyebrow")}</div>
        <h3 className="font-[family-name:var(--font-display)] text-2xl text-ink">
          {t("payTitle")}
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-ink-soft">{t("payLead")}</p>

        <div className="mt-4 flex gap-2">
          <button
            type="button"
            onClick={() => {
              setCurrency("CNY");
              setMethod("wechat");
              setError("");
            }}
            className={`flex-1 rounded-xl border px-3 py-3 text-left ${
              currency === "CNY"
                ? "border-cinnabar bg-cinnabar/10"
                : "border-line bg-bg"
            }`}
          >
            <div className="text-xs text-ink-soft">{t("payCny")}</div>
            <div className="text-xl text-cinnabar">¥{PRICE.CNY}</div>
          </button>
          <button
            type="button"
            onClick={() => {
              setCurrency("USD");
              setMethod("card_usd");
              setError("");
            }}
            className={`flex-1 rounded-xl border px-3 py-3 text-left ${
              currency === "USD"
                ? "border-cinnabar bg-cinnabar/10"
                : "border-line bg-bg"
            }`}
          >
            <div className="text-xs text-ink-soft">{t("payUsd")}</div>
            <div className="text-xl text-cinnabar">${PRICE.USD}</div>
          </button>
        </div>

        {currency === "CNY" ? (
          <>
            <div className="mt-3 flex gap-2">
              <button
                type="button"
                onClick={() => setMethod("wechat")}
                className={`flex-1 rounded-lg border px-3 py-2 text-sm ${
                  method === "wechat" ? "border-moss bg-moss/10" : "border-line"
                }`}
              >
                {t("payWechat")}
              </button>
              <button
                type="button"
                onClick={() => setMethod("alipay")}
                className={`flex-1 rounded-lg border px-3 py-2 text-sm ${
                  method === "alipay" ? "border-moss bg-moss/10" : "border-line"
                }`}
              >
                {t("payAlipay")}
              </button>
            </div>
            {(method === "wechat" || method === "alipay") && (
              <PayQrPanel method={method} />
            )}
          </>
        ) : (
          <div className="mt-3 rounded-lg border border-line bg-bg px-3 py-2 text-sm text-ink-soft">
            {t("payUsdChannel")}
          </div>
        )}

        {error ? (
          <p className="mt-3 rounded-lg border border-cinnabar/30 bg-cinnabar/5 px-3 py-2 text-sm text-cinnabar">
            {error}
          </p>
        ) : null}

        <div className="mt-5 flex gap-2">
          <button
            type="button"
            onClick={onClose}
            className="flex-1 rounded-xl border border-line px-4 py-3 text-ink-soft"
          >
            {t("payLater")}
          </button>
          <button
            type="button"
            disabled={paying}
            onClick={() => (currency === "USD" ? goPayPal() : confirmPaid())}
            className="flex-1 rounded-xl bg-cinnabar px-4 py-3 text-paper disabled:opacity-60"
          >
            {paying
              ? t("payPaying")
              : currency === "USD"
                ? t("payPaypalGo")
                : t("payConfirmPaid")}
          </button>
        </div>
      </div>
    </div>
  );
}
