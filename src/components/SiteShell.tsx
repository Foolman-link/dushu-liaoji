"use client";

import Link from "next/link";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { useI18n } from "@/lib/i18n/LocaleProvider";

export function SiteShell({ children }: { children: React.ReactNode }) {
  const { t } = useI18n();

  return (
    <div className="min-h-screen">
      <header className="border-b border-line/70 bg-paper/70 backdrop-blur">
        <div className="mx-auto flex max-w-5xl items-center justify-between gap-3 px-4 py-4">
          <Link
            href="/"
            className="inline-flex shrink-0 items-center rounded-lg bg-white p-1 shadow-sm ring-1 ring-line/80"
            aria-label={t("brand")}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/logo.jpg?v=2"
              alt={t("brand")}
              width={64}
              height={64}
              className="h-14 w-14 object-contain sm:h-16 sm:w-16"
            />
          </Link>
          <div className="flex items-center gap-3 sm:gap-4">
            <nav className="flex gap-3 text-sm text-ink-soft sm:gap-4">
              <Link href="/" className="hover:text-cinnabar">
                {t("navHome")}
              </Link>
              <Link href="/consult" className="hover:text-cinnabar">
                {t("navConsult")}
              </Link>
              <Link href="/search" className="hover:text-cinnabar">
                {t("navSearch")}
              </Link>
              <Link href="/external" className="hover:text-cinnabar">
                {t("navExternal")}
              </Link>
              <Link href="/book" className="hover:text-cinnabar">
                {t("navBook")}
              </Link>
              <Link href="/feedback" className="hover:text-cinnabar">
                {t("navFeedback")}
              </Link>
            </nav>
            <LanguageSwitcher />
          </div>
        </div>
      </header>
      <main className="mx-auto max-w-5xl px-4 py-8 sm:py-12">{children}</main>
      <footer className="border-t border-line/70 px-4 py-8 text-center text-xs leading-relaxed text-ink-soft">
        {t("footer")}
      </footer>
    </div>
  );
}
