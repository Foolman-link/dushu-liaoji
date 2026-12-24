import type { Metadata } from "next";
import { Cormorant_Garamond } from "next/font/google";
import { LocaleProvider } from "@/lib/i18n/LocaleProvider";
import { SiteShell } from "@/components/SiteShell";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-cormorant",
  display: "swap",
});

export const metadata: Metadata = {
  title: "读书疗疾 / Reading therapy｜Guilin Ancient Shanghan",
  description:
    "Consultation, external point care, and plain-language formula search based on the Guilin Ancient Shanghan Zabing Lun",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN" data-locale="zh" className={cormorant.variable}>
      <body>
        <LocaleProvider>
          <SiteShell>{children}</SiteShell>
        </LocaleProvider>
      </body>
    </html>
  );
}
