"use client";

import { useLocale } from "next-intl";
import { useRouter, usePathname } from "@/i18n/routing";

export function LanguageSwitcher() {
  const locale = useLocale();
  const router = useRouter();
  const pathname = usePathname();

  return (
    <div role="group" aria-label={locale === "tr" ? "Dil" : "Language"} className="flex items-center gap-0.5 text-[13px]">
      {(["tr", "en"] as const).map((item) => (
        <button
          key={item}
          type="button"
          lang={item}
          aria-pressed={locale === item}
          aria-label={item === "tr" ? "Türkçe" : "English"}
          onClick={() => {
            if (locale !== item) router.replace(pathname + window.location.hash, { locale: item });
          }}
          className={`inline-flex h-7 items-center cursor-pointer gap-1 rounded-[7px] px-1 sm:px-1.5 transition-colors ${
            locale === item ? "font-semibold text-foreground" : "text-muted-foreground hover:text-foreground"
          }`}
        >
          <span aria-hidden="true" className="text-base leading-none">{item === "tr" ? "🇹🇷" : "🇬🇧"}</span>
          {item === "tr" ? "TR" : "EN"}
        </button>
      ))}
    </div>
  );
}
