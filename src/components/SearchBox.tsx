"use client";

import { useRouter } from "next/navigation";
import { t } from "@/lib/i18n";
import type { Locale } from "@/lib/types";

export function SearchBox({ locale, prefix }: { locale: Locale; prefix: string }) {
  const router = useRouter();
  return (
    <form
      role="search"
      className="flex items-center gap-1"
      onSubmit={(e) => {
        e.preventDefault();
        const fd = new FormData(e.currentTarget);
        const q = String(fd.get("q") ?? "").trim();
        if (q) router.push(`${prefix}/search?q=${encodeURIComponent(q)}`);
      }}
    >
      <label htmlFor="gsearch" className="sr-only">
        {t(locale, "search")}
      </label>
      <input
        id="gsearch"
        name="q"
        type="search"
        placeholder={t(locale, "search")}
        className="w-40 rounded-full border border-line bg-cream px-3 py-1 text-sm md:w-64"
      />
      <button type="submit" className="rounded-full border border-line px-3 py-1 text-sm">
        Search
      </button>
    </form>
  );
}
