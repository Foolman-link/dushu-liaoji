"use client";

import { useCallback, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import type { BookOrder } from "@/lib/types";
import { useI18n } from "@/lib/i18n/LocaleProvider";

function formatTime(iso: string, locale: string): string {
  try {
    return new Date(iso).toLocaleString(
      locale === "en" ? "en-US" : locale === "zh-Hant" ? "zh-TW" : "zh-CN",
      { hour12: false },
    );
  } catch {
    return iso;
  }
}

export function OrdersPage() {
  const { t, locale } = useI18n();
  const params = useSearchParams();
  const [key, setKey] = useState("");
  const [items, setItems] = useState<BookOrder[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [authed, setAuthed] = useState(false);

  const load = useCallback(
    async (viewKey: string) => {
      if (!viewKey.trim()) {
        setError(t("ordersKeyRequired"));
        setAuthed(false);
        setItems([]);
        return;
      }
      setLoading(true);
      setError("");
      try {
        const res = await fetch(`/api/orders?key=${encodeURIComponent(viewKey)}`, {
          cache: "no-store",
        });
        const data = (await res.json()) as {
          ok?: boolean;
          items?: BookOrder[];
          error?: string;
        };
        if (!res.ok || !data.ok) {
          setAuthed(false);
          setItems([]);
          setError(t("ordersUnauthorized"));
          return;
        }
        setAuthed(true);
        setItems(Array.isArray(data.items) ? data.items : []);
      } catch {
        setAuthed(false);
        setItems([]);
        setError(t("ordersFail"));
      } finally {
        setLoading(false);
      }
    },
    [t],
  );

  useEffect(() => {
    const fromUrl = params.get("key") || "";
    if (fromUrl) {
      setKey(fromUrl);
      void load(fromUrl);
    }
  }, [params, load]);

  return (
    <div className="animate-rise mx-auto max-w-2xl">
      <p className="text-sm tracking-[0.25em] text-gold">{t("ordersEyebrow")}</p>
      <h1 className="mt-2 font-[family-name:var(--font-display)] text-3xl">
        {t("ordersTitle")}
      </h1>
      <p className="mt-2 text-sm leading-relaxed text-ink-soft">{t("ordersLead")}</p>

      <form
        className="mt-6 flex flex-col gap-2 sm:flex-row"
        onSubmit={(e) => {
          e.preventDefault();
          void load(key);
        }}
      >
        <input
          type="password"
          value={key}
          onChange={(e) => setKey(e.target.value)}
          placeholder={t("ordersKeyPh")}
          className="flex-1 rounded-xl border border-line bg-paper px-3 py-3 text-ink"
        />
        <button
          type="submit"
          className="rounded-xl bg-cinnabar px-5 py-3 text-paper"
        >
          {t("ordersUnlock")}
        </button>
      </form>

      {error ? (
        <p className="mt-3 rounded-lg border border-cinnabar/30 bg-cinnabar/5 px-3 py-2 text-sm text-cinnabar">
          {error}
        </p>
      ) : null}

      {loading ? (
        <p className="mt-6 text-sm text-ink-soft">{t("ordersLoading")}</p>
      ) : null}

      {authed && !loading ? (
        <div className="mt-6 space-y-4">
          <p className="text-sm text-ink-soft">
            {t("ordersCount").replace("{n}", String(items.length))}
          </p>
          {items.length === 0 ? (
            <p className="rounded-xl border border-line bg-paper px-4 py-3 text-sm text-ink-soft">
              {t("ordersEmpty")}
            </p>
          ) : (
            items.map((item) => (
              <article
                key={item.id}
                className="rounded-2xl border border-line bg-paper p-4 text-sm"
              >
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h2 className="font-[family-name:var(--font-display)] text-xl text-ink">
                    {item.name || t("ordersPendingName")}
                  </h2>
                  <time className="text-xs text-ink-soft">
                    {formatTime(item.createdAt, locale)}
                  </time>
                </div>
                <p className="mt-2 font-mono text-sm text-cinnabar">
                  {item.orderNo || "—"}
                </p>
                <p className="mt-1 text-xs text-ink-soft">
                  {t("ordersStatus")}：
                  {item.status === "awaiting_ship"
                    ? t("ordersStatusAwaiting")
                    : t("ordersStatusPending")}
                </p>
                {item.phone ? (
                  <p className="mt-2 text-ink">
                    <span className="text-ink-soft">{t("shipPhone")}：</span>
                    {item.phone}
                  </p>
                ) : null}
                {item.address ? (
                  <p className="mt-1 text-ink">
                    <span className="text-ink-soft">{t("shipAddress")}：</span>
                    {item.address}
                  </p>
                ) : null}
                {item.note ? (
                  <p className="mt-1 text-ink">
                    <span className="text-ink-soft">{t("shipNote")}：</span>
                    {item.note}
                  </p>
                ) : null}
                {item.shipScope || item.courier ? (
                  <p className="mt-2 text-ink">
                    <span className="text-ink-soft">{t("ordersShip")}：</span>
                    {item.shipScope === "international"
                      ? t("shipInternational")
                      : item.shipScope === "domestic"
                        ? t("shipDomestic")
                        : "—"}
                    {item.courier ? ` · ${item.courier}` : ""}
                    {item.destRegion ? ` · ${item.destRegion}` : ""}
                  </p>
                ) : null}
                {item.freightEstimate ? (
                  <p className="mt-1 text-ink">
                    <span className="text-ink-soft">{t("ordersFreight")}：</span>
                    {item.freightEstimate === "domestic_actual"
                      ? t("shipDomesticFreight")
                      : item.freightEstimate}
                  </p>
                ) : null}
                <p className="mt-2 text-xs text-ink-soft">
                  {item.currency === "CNY" ? `¥${item.amount}` : `$${item.amount}`}
                  {" · "}
                  {item.payMethod}
                  {" · "}
                  {item.id}
                </p>
              </article>
            ))
          )}
        </div>
      ) : null}
    </div>
  );
}
