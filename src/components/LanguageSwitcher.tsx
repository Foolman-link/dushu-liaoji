"use client";

import { useI18n } from "@/lib/i18n/LocaleProvider";
import type { Locale } from "@/lib/i18n/messages";

export function LanguageSwitcher() {
  const { locale, setLocale, t } = useI18n();

  const items: { id: Locale; label: string }[] = [
    { id: "zh", label: t("langZh") },
    { id: "zh-Hant", label: t("langZhHant") },
    { id: "en", label: t("langEn") },
  ];

  return (
    <div className="flex overflow-hidden rounded-full border border-line text-xs">
      {items.map((item) => (
        <button
          key={item.id}
          type="button"
          onClick={() => setLocale(item.id)}
          className={`px-2.5 py-1 whitespace-nowrap ${
            locale === item.id ? "bg-ink text-paper" : "bg-paper text-ink-soft"
          }`}
        >
          {item.label}
        </button>
      ))}
    </div>
  );
}
