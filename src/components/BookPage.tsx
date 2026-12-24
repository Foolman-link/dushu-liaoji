"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { BookPhotos } from "@/components/BookPhotos";
import { BookShippingForm } from "@/components/BookShippingForm";
import { PayQrPanel } from "@/components/PayQrPanel";
import { BOOK_PRICE, getPayPalUrl, type PayMethod } from "@/lib/payment";
import type { BookOrderPayMethod } from "@/lib/types";
import { useI18n } from "@/lib/i18n/LocaleProvider";

const BOOK_PAY_STARTED_KEY = "dushu-liaoji-book-pay-started";
const BOOK_ORDER_NO_KEY = "dushu-liaoji-book-order-no";

function toOrderPayMethod(method: PayMethod): BookOrderPayMethod {
  if (method === "wechat" || method === "alipay") return method;
  return "paypal";
}

function normNo(raw: string): string {
  return raw.replace(/\s+/g, "").trim().toUpperCase();
}

export function BookPage() {
  const { t } = useI18n();
  const [currency, setCurrency] = useState<"CNY" | "USD">("CNY");
  const [method, setMethod] = useState<PayMethod>("wechat");
  const [paying, setPaying] = useState(false);
  const [payStarted, setPayStarted] = useState(false);
  const [orderNo, setOrderNo] = useState("");
  const [paidConfirmed, setPaidConfirmed] = useState(false);
  const [enteredOrderNo, setEnteredOrderNo] = useState("");
  const [copied, setCopied] = useState(false);
  const [showShip, setShowShip] = useState(false);
  const [error, setError] = useState("");

  const payAmountLabel =
    currency === "CNY" ? `¥${BOOK_PRICE.CNY}` : `$${BOOK_PRICE.USD}`;

  const orderNoMatch = useMemo(() => {
    if (!orderNo || !enteredOrderNo) return false;
    return normNo(enteredOrderNo) === normNo(orderNo);
  }, [orderNo, enteredOrderNo]);

  const canConfirmPaid = paidConfirmed && orderNoMatch;

  useEffect(() => {
    try {
      const started = window.sessionStorage.getItem(BOOK_PAY_STARTED_KEY) === "1";
      const savedNo = window.sessionStorage.getItem(BOOK_ORDER_NO_KEY) || "";
      if (started && savedNo) {
        setPayStarted(true);
        setOrderNo(savedNo);
        setCurrency("USD");
        setMethod("card_usd");
      }
    } catch {
      /* ignore */
    }
  }, []);

  function resetPayProgress() {
    setPayStarted(false);
    setOrderNo("");
    setPaidConfirmed(false);
    setEnteredOrderNo("");
    setShowShip(false);
    setError("");
    setCopied(false);
    try {
      window.sessionStorage.removeItem(BOOK_PAY_STARTED_KEY);
      window.sessionStorage.removeItem(BOOK_ORDER_NO_KEY);
    } catch {
      /* ignore */
    }
  }

  async function createPending(): Promise<string | null> {
    const payMethod = toOrderPayMethod(method);
    const amount = currency === "CNY" ? BOOK_PRICE.CNY : BOOK_PRICE.USD;
    const res = await fetch("/api/orders/pending", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ payMethod, currency, amount }),
    });
    const data = (await res.json()) as {
      ok?: boolean;
      orderNo?: string;
      error?: string;
    };
    if (!res.ok || !data.ok || !data.orderNo) {
      setError(t("bookOrderCreateFail"));
      return null;
    }
    return data.orderNo;
  }

  async function startCnyPay() {
    setError("");
    setPaidConfirmed(false);
    setEnteredOrderNo("");
    setPaying(true);
    try {
      const no = await createPending();
      if (!no) return;
      setOrderNo(no);
      setPayStarted(true);
      try {
        window.sessionStorage.setItem(BOOK_ORDER_NO_KEY, no);
      } catch {
        /* ignore */
      }
    } finally {
      setPaying(false);
    }
  }

  async function goPayPal() {
    setError("");
    const url = getPayPalUrl("book");
    if (!url) {
      setError(t("payPaypalMissing"));
      return;
    }
    setPaying(true);
    try {
      let no = orderNo;
      if (!no) {
        const created = await createPending();
        if (!created) {
          setPaying(false);
          return;
        }
        no = created;
        setOrderNo(no);
      }
      try {
        window.sessionStorage.setItem(BOOK_PAY_STARTED_KEY, "1");
        window.sessionStorage.setItem(BOOK_ORDER_NO_KEY, no);
      } catch {
        /* ignore */
      }
      setPayStarted(true);
      window.location.href = url;
    } catch {
      setPaying(false);
      setError(t("bookOrderCreateFail"));
    }
  }

  async function copyOrderNo() {
    if (!orderNo) return;
    try {
      await navigator.clipboard.writeText(orderNo);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setError(t("bookOrderCopyFail"));
    }
  }

  function confirmPaid() {
    if (!canConfirmPaid) {
      setError(t("bookOrderNoMismatch"));
      return;
    }
    setError("");
    setPaying(false);
    setShowShip(true);
  }

  return (
    <div className="animate-rise mx-auto max-w-2xl">
      <p className="text-sm tracking-[0.25em] text-gold">{t("bookEyebrow")}</p>
      <h1 className="mt-2 font-[family-name:var(--font-display)] text-3xl sm:text-4xl">
        {t("bookTitle")}
      </h1>
      <p className="mt-2 text-lg text-ink-soft">{t("bookSubtitle")}</p>
      <BookPhotos variant="detail" />
      <p className="mt-4 text-base leading-relaxed text-ink-soft">{t("bookLead")}</p>

      <section className="mt-8 rounded-2xl border border-line bg-paper p-5">
        <h2 className="font-[family-name:var(--font-display)] text-xl">
          {t("bookSpecTitle")}
        </h2>
        <ul className="mt-3 space-y-2 text-sm leading-relaxed text-ink-soft">
          <li>· {t("bookSpec1")}</li>
          <li>· {t("bookSpec2")}</li>
          <li>· {t("bookSpec3")}</li>
          <li>· {t("bookSpec4")}</li>
          <li>· {t("bookSpec5")}</li>
        </ul>
      </section>

      <section className="mt-6 rounded-2xl border border-line bg-paper p-5">
        <h2 className="font-[family-name:var(--font-display)] text-xl">
          {t("bookPriceTitle")}
        </h2>
        <p className="mt-2 text-sm text-ink-soft">{t("bookPayLead")}</p>

        <div className="mt-4 flex gap-2">
          <button
            type="button"
            onClick={() => {
              setCurrency("CNY");
              setMethod("wechat");
              resetPayProgress();
            }}
            className={`flex-1 rounded-xl border px-3 py-3 text-left ${
              currency === "CNY"
                ? "border-cinnabar bg-cinnabar/10"
                : "border-line bg-bg"
            }`}
          >
            <div className="text-xs text-ink-soft">{t("bookPayCny")}</div>
            <div className="text-xl text-cinnabar">¥{BOOK_PRICE.CNY}</div>
          </button>
          <button
            type="button"
            onClick={() => {
              setCurrency("USD");
              setMethod("card_usd");
              resetPayProgress();
            }}
            className={`flex-1 rounded-xl border px-3 py-3 text-left ${
              currency === "USD"
                ? "border-cinnabar bg-cinnabar/10"
                : "border-line bg-bg"
            }`}
          >
            <div className="text-xs text-ink-soft">{t("bookPayUsd")}</div>
            <div className="text-xl text-cinnabar">${BOOK_PRICE.USD}</div>
          </button>
        </div>

        {currency === "CNY" ? (
          <div className="mt-3 flex gap-2">
            <button
              type="button"
              onClick={() => {
                setMethod("wechat");
                resetPayProgress();
              }}
              className={`flex-1 rounded-lg border px-3 py-2 text-sm ${
                method === "wechat" ? "border-moss bg-moss/10" : "border-line"
              }`}
            >
              {t("bookPayWechat")}
            </button>
            <button
              type="button"
              onClick={() => {
                setMethod("alipay");
                resetPayProgress();
              }}
              className={`flex-1 rounded-lg border px-3 py-2 text-sm ${
                method === "alipay" ? "border-moss bg-moss/10" : "border-line"
              }`}
            >
              {t("bookPayAlipay")}
            </button>
          </div>
        ) : (
          <div className="mt-3 space-y-2">
            <p className="text-sm text-ink-soft">{t("bookPayCard")}</p>
            {payStarted ? (
              <p className="text-xs text-ink-soft">{t("bookPayPalReturnHint")}</p>
            ) : null}
          </div>
        )}

        {payStarted && orderNo ? (
          <div className="mt-4 rounded-xl border border-cinnabar/30 bg-cinnabar/5 px-3 py-3">
            <p className="text-xs text-ink-soft">{t("bookOrderNoLabel")}</p>
            <p className="mt-1 break-all font-mono text-lg tracking-wide text-cinnabar">
              {orderNo}
            </p>
            <p className="mt-2 text-sm text-ink-soft">{t("bookOrderNoRemark")}</p>
            <button
              type="button"
              onClick={() => void copyOrderNo()}
              className="mt-2 rounded-lg border border-line bg-paper px-3 py-1.5 text-sm text-ink"
            >
              {copied ? t("bookOrderCopied") : t("bookOrderCopy")}
            </button>
          </div>
        ) : null}

        {payStarted &&
        currency === "CNY" &&
        (method === "wechat" || method === "alipay") ? (
          <PayQrPanel method={method} />
        ) : null}

        {error ? (
          <p className="mt-3 rounded-lg border border-cinnabar/30 bg-cinnabar/5 px-3 py-2 text-sm text-cinnabar">
            {error}
          </p>
        ) : null}

        <div className="mt-5 flex flex-col gap-2">
          {!payStarted ? (
            <button
              type="button"
              disabled={paying}
              onClick={() =>
                void (currency === "USD" ? goPayPal() : startCnyPay())
              }
              className="w-full rounded-xl bg-cinnabar px-5 py-3 text-paper disabled:opacity-60"
            >
              {paying
                ? t("bookPaying")
                : currency === "USD"
                  ? t("payPaypalGo")
                  : t("bookStartPay")}
            </button>
          ) : (
            <>
              <p className="text-sm text-ink-soft">{t("bookPayThenConfirm")}</p>
              {currency === "USD" ? (
                <button
                  type="button"
                  disabled={paying}
                  onClick={() => void goPayPal()}
                  className="w-full rounded-xl border border-line px-5 py-3 text-ink-soft disabled:opacity-60"
                >
                  {paying ? t("bookPaying") : t("payPaypalGo")}
                </button>
              ) : null}
              <label className="flex cursor-pointer items-start gap-2 rounded-xl border border-line bg-bg px-3 py-3 text-sm text-ink">
                <input
                  type="checkbox"
                  className="mt-0.5"
                  checked={paidConfirmed}
                  onChange={(e) => {
                    setPaidConfirmed(e.target.checked);
                    if (!e.target.checked) setEnteredOrderNo("");
                  }}
                />
                <span>
                  {t("bookConfirmPaidCheck").replace("{amount}", payAmountLabel)}
                </span>
              </label>
              {paidConfirmed ? (
                <label className="block text-sm">
                  <span className="text-ink-soft">{t("bookOrderNoInput")}</span>
                  <input
                    value={enteredOrderNo}
                    onChange={(e) => setEnteredOrderNo(e.target.value)}
                    placeholder={t("bookOrderNoInputPh")}
                    className="mt-1 w-full rounded-xl border border-line bg-bg px-3 py-2 font-mono text-ink"
                    autoComplete="off"
                    spellCheck={false}
                  />
                  {enteredOrderNo && !orderNoMatch ? (
                    <span className="mt-1 block text-xs text-cinnabar">
                      {t("bookOrderNoMismatch")}
                    </span>
                  ) : null}
                </label>
              ) : null}
              <button
                type="button"
                disabled={!canConfirmPaid}
                onClick={confirmPaid}
                className="w-full rounded-xl bg-cinnabar px-5 py-3 text-paper disabled:cursor-not-allowed disabled:opacity-40"
              >
                {t("payConfirmPaid")}
              </button>
            </>
          )}
        </div>
      </section>

      <Link
        href="/"
        className="mt-8 inline-block text-sm text-cinnabar underline-offset-4 hover:underline"
      >
        ← {t("bookBackHome")}
      </Link>

      {showShip && orderNo ? (
        <div className="fixed inset-0 z-50 flex items-end justify-center bg-ink/45 p-4 sm:items-center">
          <div className="animate-rise max-h-[90vh] w-full max-w-md overflow-y-auto rounded-2xl border border-line bg-paper p-5 shadow-2xl">
            <div className="mb-1 text-sm tracking-[0.2em] text-ink-soft">
              {t("shipEyebrow")}
            </div>
            <h3 className="font-[family-name:var(--font-display)] text-2xl text-ink">
              {t("shipTitle")}
            </h3>
            <p className="mt-1 font-mono text-sm text-cinnabar">
              {t("bookOrderNoLabel")} {orderNo}
            </p>
            <div className="mt-4">
              <BookShippingForm
                orderNo={orderNo}
                payMethod={toOrderPayMethod(method)}
                currency={currency}
              />
            </div>
            <button
              type="button"
              onClick={() => setShowShip(false)}
              className="mt-4 w-full rounded-xl border border-line px-4 py-3 text-ink-soft"
            >
              {t("shipClose")}
            </button>
          </div>
        </div>
      ) : null}
    </div>
  );
}
