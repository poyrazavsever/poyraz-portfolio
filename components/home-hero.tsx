"use client";

import Image from "next/image";
import { useTranslations } from "next-intl";
import { useState } from "react";
import { ArrowRight, SmartLink, tabClass } from "@/components/ui/primitives";

const AUDIENCES = [
  { id: "everyone", href: "/about" },
  { id: "recruiters", href: "/projects" },
  { id: "founders", href: "/contact" },
  { id: "developers", href: "/blog" },
] as const;

export function HomeHero() {
  const t = useTranslations("Landing");
  const [active, setActive] = useState(0);

  return (
    <section className="pt-10 sm:pt-16">
      <picture>
        <source media="(prefers-reduced-motion: reduce)" srcSet="/hero/avatar-still.webp" />
        <Image
          src="/hero/avatar.webp"
          alt="Poyraz Avsever"
          width={256}
          height={281}
          preload
          unoptimized
          className="h-[104px] w-auto"
        />
      </picture>

      <h1 className="mt-6 max-w-[16ch] font-display text-[36px] leading-[1.06] font-extrabold tracking-[-0.042em] text-balance sm:text-[56px]">
        {t("headline")}
      </h1>

      <div
        role="tablist"
        aria-label={t("audienceLabel")}
        className="no-scrollbar mt-8 flex gap-5 overflow-x-auto border-b border-line"
        onKeyDown={(event) => {
          const step = { ArrowRight: 1, ArrowLeft: -1 }[event.key];
          if (!step) return;
          event.preventDefault();
          const next = (active + step + AUDIENCES.length) % AUDIENCES.length;
          setActive(next);
          event.currentTarget.querySelectorAll<HTMLElement>("[role=tab]")[next].focus();
        }}
      >
        {AUDIENCES.map((item, index) => (
          <button
            key={item.id}
            id={`audience-${item.id}`}
            type="button"
            role="tab"
            aria-selected={index === active}
            aria-controls={`audience-panel-${item.id}`}
            tabIndex={index === active ? 0 : -1}
            onClick={() => setActive(index)}
            className={`${tabClass(index === active)} -mb-px`}
          >
            {t(`audiences.${item.id}.tab`)}
          </button>
        ))}
      </div>

      {/* All panels share one grid cell so switching never moves the page. */}
      <div className="mt-5 grid">
        {AUDIENCES.map((item, index) => (
          <div
            key={item.id}
            id={`audience-panel-${item.id}`}
            role="tabpanel"
            aria-labelledby={`audience-${item.id}`}
            className={`col-start-1 row-start-1 transition-opacity duration-200 ${
              index === active ? "" : "invisible opacity-0"
            }`}
          >
            <p className="max-w-[58ch] text-[17px] leading-[1.6] text-pretty text-muted-foreground sm:text-[18px]">
              {t.rich(`audiences.${item.id}.text`, {
                b: (chunks) => <span className="mark font-medium">{chunks}</span>,
              })}
            </p>
            <SmartLink
              href={item.href}
              className="link-arrow mt-4 font-medium text-foreground!"
            >
              {t(`audiences.${item.id}.cta`)}
              <ArrowRight />
            </SmartLink>
          </div>
        ))}
      </div>
    </section>
  );
}
