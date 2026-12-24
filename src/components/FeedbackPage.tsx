"use client";

import { useCallback, useEffect, useState } from "react";
import type { FeedbackItem } from "@/lib/types";
import { useI18n } from "@/lib/i18n/LocaleProvider";
import { toTraditional } from "@/lib/i18n/s2t";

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

export function FeedbackPage() {
  const { t, locale } = useI18n();
  const [name, setName] = useState("");
  const [contact, setContact] = useState("");
  const [message, setMessage] = useState("");
  const [items, setItems] = useState<FeedbackItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");
  const [ok, setOk] = useState(false);

  const load = useCallback(async () => {
    try {
      const res = await fetch("/api/feedback", { cache: "no-store" });
      const data = (await res.json()) as { items?: FeedbackItem[] };
      setItems(Array.isArray(data.items) ? data.items : []);
    } catch {
      setItems([]);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void load();
  }, [load]);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setOk(false);
    if (!message.trim()) {
      setError(t("feedbackEmpty"));
      return;
    }
    setSending(true);
    try {
      const res = await fetch("/api/feedback", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, contact, message }),
      });
      const data = (await res.json()) as { ok?: boolean; error?: string };
      if (!res.ok || !data.ok) {
        setError(
          data.error === "message_too_short"
            ? t("feedbackEmpty")
            : t("feedbackFail"),
        );
        return;
      }
      setMessage("");
      setOk(true);
      await load();
    } catch {
      setError(t("feedbackFail"));
    } finally {
      setSending(false);
    }
  }

  function displayText(text: string): string {
    return locale === "zh-Hant" ? toTraditional(text) : text;
  }

  return (
    <div className="animate-rise mx-auto max-w-2xl">
      <p className="text-sm tracking-[0.25em] text-gold">{t("feedbackEyebrow")}</p>
      <h1 className="mt-2 font-[family-name:var(--font-display)] text-3xl sm:text-4xl">
        {t("feedbackTitle")}
      </h1>
      <p className="mt-2 text-base leading-relaxed text-ink-soft">
        {t("feedbackLead")}
      </p>

      <form
        onSubmit={submit}
        className="mt-8 space-y-4 rounded-2xl border border-line bg-paper p-5"
      >
        <div className="grid gap-4 sm:grid-cols-2">
          <label className="block text-sm">
            <span className="text-ink-soft">{t("feedbackName")}</span>
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              maxLength={40}
              className="mt-1.5 w-full rounded-xl border border-line bg-bg/40 px-3 py-2.5 outline-none focus:border-cinnabar"
              placeholder={t("feedbackNamePh")}
            />
          </label>
          <label className="block text-sm">
            <span className="text-ink-soft">{t("feedbackContact")}</span>
            <input
              value={contact}
              onChange={(e) => setContact(e.target.value)}
              maxLength={80}
              className="mt-1.5 w-full rounded-xl border border-line bg-bg/40 px-3 py-2.5 outline-none focus:border-cinnabar"
              placeholder={t("feedbackContactPh")}
            />
          </label>
        </div>
        <label className="block text-sm">
          <span className="text-ink-soft">{t("feedbackMessage")}</span>
          <textarea
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            rows={5}
            maxLength={2000}
            className="mt-1.5 w-full resize-y rounded-xl border border-line bg-bg/40 px-3 py-2.5 outline-none focus:border-cinnabar"
            placeholder={t("feedbackMessagePh")}
          />
        </label>

        {error && <p className="text-sm text-cinnabar">{error}</p>}
        {ok && (
          <p className="rounded-xl border border-moss/30 bg-moss/5 px-3 py-2 text-sm text-moss">
            {t("feedbackSuccess")}
          </p>
        )}

        <button
          type="submit"
          disabled={sending}
          className="rounded-xl bg-cinnabar px-5 py-3 text-paper disabled:opacity-60"
        >
          {sending ? t("feedbackSending") : t("feedbackSubmit")}
        </button>
      </form>

      <section className="mt-10">
        <h2 className="font-[family-name:var(--font-display)] text-2xl">
          {t("feedbackListTitle")}
        </h2>
        <p className="mt-1 text-sm text-ink-soft">{t("feedbackListLead")}</p>

        <div className="mt-4 space-y-3">
          {loading && (
            <p className="rounded-2xl border border-dashed border-line bg-paper/70 p-4 text-ink-soft">
              {t("feedbackLoading")}
            </p>
          )}
          {!loading && items.length === 0 && (
            <p className="rounded-2xl border border-dashed border-line bg-paper/70 p-4 text-ink-soft">
              {t("feedbackEmptyList")}
            </p>
          )}
          {items.map((item) => (
            <article
              key={item.id}
              className="rounded-2xl border border-line bg-paper p-4 sm:p-5"
            >
              <div className="flex flex-wrap items-baseline justify-between gap-2 text-sm">
                <div className="font-medium text-ink">{displayText(item.name)}</div>
                <div className="text-xs text-ink-soft">
                  {formatTime(item.createdAt, locale)}
                </div>
              </div>
              {item.contact ? (
                <p className="mt-1 text-xs text-ink-soft">
                  {t("feedbackContact")}: {displayText(item.contact)}
                </p>
              ) : null}
              <p className="mt-3 whitespace-pre-wrap text-sm leading-relaxed text-ink">
                {displayText(item.message)}
              </p>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
