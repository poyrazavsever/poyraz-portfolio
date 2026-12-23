"use client";

import Image from "next/image";
import { useLocale, useTranslations } from "next-intl";
import { useEffect, useRef } from "react";
import { RevealAction, RevealPanel, RevealText, useRevealSwitch } from "@/components/text-reveal";
import { SectionHeader } from "@/components/ui/primitives";
import { REFERENCES } from "@/data/references";
import { getLocalizedValue } from "@/lib/locale";

/** Long quotes stop at a word here; the references page has them in full. */
function shorten(quote: string, max = 400) {
  if (quote.length <= max) return quote;
  return `${quote.slice(0, max).replace(/[\s,;:.]+\S*$/, "")}…`;
}

export function ReferencesSection() {
  const t = useTranslations("Landing");
  const locale = useLocale();
  const { active, choose, stateOf } = useRevealSwitch();
  const list = useRef<HTMLUListElement>(null);
  const pill = useRef<HTMLLIElement>(null);

  // The grey pill glides to the chosen person.
  useEffect(() => {
    const row = list.current;
    if (!row) return;
    const place = () => {
      const target = row.children[active + 1] as HTMLElement | undefined;
      if (!target || !pill.current) return;
      pill.current.style.cssText = `width:${target.offsetWidth}px;height:${target.offsetHeight}px;transform:translate(${target.offsetLeft}px,${target.offsetTop}px)`;
    };
    place();
    const observer = new ResizeObserver(place);
    observer.observe(row);
    return () => observer.disconnect();
  }, [active]);

  return (
    <section>
      <SectionHeader
        title={t("references")}
        href="/about/references"
        linkLabel={t("referencesAll")}
      />
      <div data-reveal-group className="grid gap-8 md:grid-cols-[minmax(0,1fr)_250px] md:gap-12">
        {/* Quotes share one grid cell, so changing the person never moves the page. */}
        <div className="order-2 grid md:order-1">
          {REFERENCES.map((person, index) => {
            const quote = shorten(getLocalizedValue(person.quote, locale));
            return (
              <RevealPanel
                key={person.id}
                state={stateOf(index)}
                text={quote}
                className="col-start-1 row-start-1"
              >
                <figure>
                  <blockquote className="text-[19px] leading-[1.5] tracking-[-0.01em] text-pretty sm:text-[21px]">
                    <RevealText text={quote} />
                  </blockquote>
                  <RevealAction>
                    <figcaption className="mt-4 text-[14px] text-muted-foreground">
                      <span className="font-semibold text-foreground">{person.author}</span>
                      <span className="block">{getLocalizedValue(person.role, locale)}</span>
                    </figcaption>
                  </RevealAction>
                </figure>
              </RevealPanel>
            );
          })}
        </div>
        <ul
          ref={list}
          className="no-scrollbar relative order-1 flex gap-1 self-start overflow-x-auto md:order-2 md:flex-col"
        >
          <li
            ref={pill}
            aria-hidden="true"
            className="absolute top-0 left-0 rounded-[10px] bg-panel transition-[transform,width,height] duration-[420ms] ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none"
          />
          {REFERENCES.map((item, index) => (
            <li key={item.id} className="relative shrink-0">
              <button
                type="button"
                aria-pressed={index === active}
                aria-label={item.author}
                onClick={() => choose(index)}
                className={`group flex w-full cursor-pointer items-center gap-3 rounded-[10px] p-1.5 text-left text-[14px] transition-colors duration-300 md:pr-3 ${
                  index === active ? "font-semibold" : "text-muted-foreground hover:text-foreground"
                }`}
              >
                <Image
                  src={item.avatar}
                  alt=""
                  width={72}
                  height={72}
                  className={`size-9 rounded-full object-cover transition-[opacity,scale] duration-300 group-hover:scale-105 ${index === active ? "" : "opacity-65 group-hover:opacity-100"}`}
                />
                <span className="transition-[translate] duration-300 group-hover:translate-x-0.5 max-md:hidden">
                  {item.author}
                </span>
              </button>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
