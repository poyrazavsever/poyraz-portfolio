"use client";

import Image from "next/image";
import { useLocale, useTranslations } from "next-intl";
import { useState } from "react";
import { SectionHeader } from "@/components/ui/primitives";
import { REFERENCES } from "@/data/references";
import { getLocalizedValue } from "@/lib/locale";

export function ReferencesSection() {
  const t = useTranslations("Landing");
  const locale = useLocale();
  const [active, setActive] = useState(0);
  const person = REFERENCES[active];

  return (
    <section>
      <SectionHeader
        title={t("references")}
        href="/about/references"
        linkLabel={t("referencesAll")}
      />
      <div data-reveal-group className="grid gap-8 md:grid-cols-[minmax(0,1fr)_250px] md:gap-12">
        <figure className="order-2 md:order-1" aria-live="polite">
          <blockquote className="line-clamp-[9] text-[19px] leading-[1.5] tracking-[-0.01em] text-pretty sm:text-[21px]">
            {getLocalizedValue(person.quote, locale)}
          </blockquote>
          <figcaption className="mt-4 text-[14px] text-muted-foreground">
            <span className="font-semibold text-foreground">{person.author}</span>
            <span className="block">{getLocalizedValue(person.role, locale)}</span>
          </figcaption>
        </figure>
        <ul className="no-scrollbar order-1 flex gap-1 overflow-x-auto md:order-2 md:flex-col">
          {REFERENCES.map((item, index) => (
            <li key={item.id} className="shrink-0">
              <button
                type="button"
                aria-pressed={index === active}
                aria-label={item.author}
                onClick={() => setActive(index)}
                className={`flex w-full cursor-pointer items-center gap-3 rounded-[10px] p-1.5 text-left text-[14px] transition-colors md:pr-3 ${
                  index === active
                    ? "bg-panel font-semibold"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                <Image
                  src={item.avatar}
                  alt=""
                  width={72}
                  height={72}
                  className={`size-9 rounded-full object-cover transition-opacity ${index === active ? "" : "opacity-65"}`}
                />
                <span className="max-md:hidden">{item.author}</span>
              </button>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
