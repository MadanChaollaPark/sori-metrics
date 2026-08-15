import type { Metadata } from "next";
import { cookies } from "next/headers";
import { Figtree, Newsreader } from "next/font/google";
import { Shell } from "@/components/Shell";
import type { Locale } from "@/lib/types";
import "./globals.css";

const display = Newsreader({
  subsets: ["latin"],
  variable: "--font-display",
  style: ["normal", "italic"],
});

const body = Figtree({
  subsets: ["latin"],
  variable: "--font-body",
});

export const metadata: Metadata = {
  title: {
    default: "Sori — Korean music metrics",
    template: "%s · Sori",
  },
  description:
    "Independent Circle, Melon, Billboard, awards, and YouTube metrics. Feature-parity remake of the soridata public surface, with honest scoring.",
  alternates: {
    languages: {
      en: "/en",
      "pt-BR": "/pt",
      ko: "/ko",
      ja: "/jp",
      "x-default": "/",
    },
  },
};

export default async function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const jar = await cookies();
  const locale = ((jar.get("sori_lang")?.value as Locale | undefined) ?? "en") as Locale;
  const theme = jar.get("sori_theme")?.value === "light" ? "light" : "dark";
  const prefix = locale === "en" ? "" : `/${locale}`;
  return (
    <html
      lang={locale === "jp" ? "ja" : locale === "pt" ? "pt-BR" : locale}
      data-theme={theme}
      className={`${display.variable} ${body.variable} h-full antialiased`}
    >
      <body className="min-h-full">
        <Shell locale={locale} prefix={prefix}>
          {children}
        </Shell>
      </body>
    </html>
  );
}
