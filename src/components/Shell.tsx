import Link from "next/link";
import { t } from "@/lib/i18n";
import type { Locale } from "@/lib/types";
import { SearchBox } from "./SearchBox";
import { ThemeToggle } from "./ThemeToggle";

const NAV = [
  { href: "/artists", key: "artists" },
  { href: "/awards", key: "awards" },
  { href: "/trending", key: "trending" },
  { href: "/streaming", key: "streaming" },
  { href: "/statistics", key: "stats" },
] as const;

export function Shell({
  locale,
  prefix,
  children,
}: {
  locale: Locale;
  prefix: string;
  children: React.ReactNode;
}) {
  const p = (href: string) => (prefix ? `${prefix}${href}` : href);
  return (
    <div className="relative z-10 mx-auto flex min-h-full max-w-6xl flex-col px-4 pb-16 pt-4">
      <a href="#main" className="sr-only focus:not-sr-only">
        Skip to content
      </a>
      <header className="grain-card rounded-2xl px-4 py-3">
        <div className="flex flex-wrap items-center gap-3">
          <Link href={p("/")} className="font-serif text-2xl tracking-tight">
            Sori
          </Link>
          <nav aria-label="Primary" className="flex flex-wrap gap-3 text-sm">
            {NAV.map((n) => (
              <Link key={n.href} href={p(n.href)} className="text-ink-2 hover:text-ember">
                {t(locale, n.key)}
              </Link>
            ))}
            <details className="relative">
              <summary className="cursor-pointer list-none text-sm text-muted">Menu</summary>
              <div className="grain-card absolute z-30 mt-2 w-56 rounded-xl p-3 text-sm">
                <Link className="block py-1" href={p("/mvs")}>
                  Videos
                </Link>
                <Link className="block py-1" href={p("/sales")}>
                  Sales
                </Link>
                <Link className="block py-1" href={p("/billboard")}>
                  Billboard
                </Link>
                <Link className="block py-1" href={p("/yearly-awards")}>
                  Annual awards
                </Link>
                <Link className="block py-1" href={p("/paks")}>
                  PAK
                </Link>
                <Link className="block py-1" href={p("/database")}>
                  Database
                </Link>
                <Link className="block py-1" href={p("/download")}>
                  Download
                </Link>
                <Link className="block py-1" href={p("/news")}>
                  News
                </Link>
                <Link className="block py-1" href={p("/transparency")}>
                  Transparency
                </Link>
              </div>
            </details>
          </nav>
          <div className="ml-auto flex items-center gap-2">
            <SearchBox locale={locale} prefix={prefix} />
            <ThemeToggle />
            <div className="flex gap-1 text-xs" aria-label="Language">
              {(["en", "pt", "ko", "jp"] as const).map((l) => (
                <Link
                  key={l}
                  href={`/${l}`}
                  hrefLang={l === "jp" ? "ja" : l === "pt" ? "pt-BR" : l}
                  className={l === locale ? "font-semibold text-ember" : "text-muted"}
                >
                  {l.toUpperCase()}
                </Link>
              ))}
            </div>
            <Link href={p("/account")} className="text-sm">
              {t(locale, "login")}
            </Link>
          </div>
        </div>
      </header>
      <p className="px-1 py-2 text-center text-xs text-muted">{t(locale, "donate")}</p>
      <main id="main" className="flex-1">
        {children}
      </main>
      <footer className="mt-12 flex flex-wrap justify-between gap-4 border-t border-line pt-6 text-sm text-muted">
        <p>Sori — independent Korean-music metrics. Not affiliated with Circle, Melon, Billboard, or YouTube.</p>
        <p className="flex gap-3">
          <Link href={p("/transparency")}>Transparency</Link>
          <Link href={p("/contact")}>Contact</Link>
          <Link href={p("/changelog")}>Changelog</Link>
        </p>
      </footer>
    </div>
  );
}
