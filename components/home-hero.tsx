"use client";

import Image from "next/image";
import { useTranslations } from "next-intl";
import { type CSSProperties, useEffect, useRef, useState } from "react";
import { TabBar } from "@/components/motion";
import { ArrowRight, SmartLink, tabClass } from "@/components/ui/primitives";
import s from "./home-hero.module.css";

const AUDIENCES = [
  { id: "everyone", href: "/about" },
  { id: "recruiters", href: "/projects" },
  { id: "founders", href: "/contact" },
  { id: "developers", href: "/blog" },
] as const;

/** Time the leaving text needs before the next one starts (see the module CSS). */
const LEAVE_MS = 300;

/** Splits "plain <b>marked</b> plain" into words that animate one by one. */
function RevealText({ text }: { text: string }) {
  const parts = text.split(/(<b>.*?<\/b>)/).filter(Boolean);
  const words = (value: string, from: number) =>
    value.split(/(\s+)/).map((token, index) =>
      token.trim() ? (
        <span key={index} className={s.word} style={{ "--w": from + index / 2 } as CSSProperties}>
          {token}
        </span>
      ) : (
        token
      ),
    );
  const count = (value: string) => value.trim().split(/\s+/).filter(Boolean).length;

  return parts.map((part, index) => {
    const from = parts
      .slice(0, index)
      .reduce((total, item) => total + count(item.replace(/<\/?b>/g, "")), 0);
    if (!part.startsWith("<b>")) return <span key={index}>{words(part, from)}</span>;
    const marked = part.slice(3, -4);
    return (
      <span
        key={index}
        className={`mark font-medium ${s.mark}`}
        style={{ "--w": from, "--n": count(marked) } as CSSProperties}
      >
        {words(marked, from)}
      </span>
    );
  });
}

export function HomeHero() {
  const t = useTranslations("Landing");
  const [active, setActive] = useState(0);
  // The panel on screen trails the chosen tab until the old text has left.
  const [shown, setShown] = useState(0);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  useEffect(() => () => clearTimeout(timer.current), []);

  const choose = (index: number) => {
    if (index === active) return;
    setActive(index);
    clearTimeout(timer.current);
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (still || index === shown) setShown(index);
    else timer.current = setTimeout(() => setShown(index), LEAVE_MS);
  };

  return (
    <section className="pt-2 sm:pt-5">
      <div className="flex items-center gap-3 sm:gap-5">
        <picture className="enter -ml-1.5 shrink-0 sm:-ml-2.5">
          <source media="(prefers-reduced-motion: reduce)" srcSet="/hero/avatar-still.webp" />
          <Image
            src="/hero/avatar.webp"
            alt="Poyraz Avsever"
            width={256}
            height={281}
            preload
            unoptimized
            className="h-[92px] w-auto sm:h-[clamp(96px,15.6vw,132px)]"
          />
        </picture>
        <h1
          className="enter min-w-0 font-display text-[clamp(21px,6.3vw,32px)] leading-[1.1] font-extrabold tracking-[-0.042em] text-balance sm:text-[clamp(35px,6.1vw,53px)]"
          style={{ "--i": 1 } as CSSProperties}
        >
          {t("headline")}
        </h1>
      </div>

      <div className="enter" style={{ "--i": 2 } as CSSProperties}>
        <TabBar
          role="tablist"
          aria-label={t("audienceLabel")}
          className="mt-7"
          onKeyDown={(event) => {
            const step = { ArrowRight: 1, ArrowLeft: -1 }[event.key];
            if (!step) return;
            event.preventDefault();
            const next = (active + step + AUDIENCES.length) % AUDIENCES.length;
            choose(next);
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
              onClick={() => choose(index)}
              className={tabClass(index === active)}
            >
              {t(`audiences.${item.id}.tab`)}
            </button>
          ))}
        </TabBar>
      </div>

      {/* All panels share one grid cell so switching never moves the page. */}
      <div className="mt-5 grid">
        {AUDIENCES.map((item, index) => {
          const text = t.raw(`audiences.${item.id}.text`) as string;
          return (
            <div
              key={item.id}
              id={`audience-panel-${item.id}`}
              role="tabpanel"
              aria-labelledby={`audience-${item.id}`}
              data-state={index !== shown ? "off" : index === active ? "in" : "out"}
              className={`col-start-1 row-start-1 ${s.panel}`}
              style={{ "--total": text.split(/\s+/).length } as CSSProperties}
            >
              <p className="max-w-[60ch] text-[17px] leading-[1.6] text-pretty text-muted-foreground sm:text-[18px]">
                <RevealText text={text} />
              </p>
              <div className={s.action}>
                <SmartLink href={item.href} className="btn btn-glow btn-nudge mt-5">
                  {t(`audiences.${item.id}.cta`)}
                  <ArrowRight />
                </SmartLink>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
