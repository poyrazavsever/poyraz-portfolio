"use client";

import { Icon } from "@iconify/react";
import { useTranslations } from "next-intl";
import { useEffect, useState } from "react";
import type { MarkdownHeading } from "@/lib/markdown-headings";

type ArticleTocProps = {
  headings: MarkdownHeading[];
  title: string;
  onNavigate?: () => void;
};

function scrollBehavior(): ScrollBehavior {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth";
}

export function ArticleToc({ headings, title, onNavigate }: ArticleTocProps) {
  const t = useTranslations("Blog");
  const [activeId, setActiveId] = useState("");

  useEffect(() => {
    const elements = headings.flatMap(({ id }) => document.getElementById(id) ?? []);
    if (elements.length === 0) return;
    let frame = 0;

    const update = () => {
      const passed = elements.filter((element) => element.getBoundingClientRect().top <= 120);
      setActiveId((passed.at(-1) ?? elements[0]).id);
    };
    const observer = new IntersectionObserver(
      () => {
        cancelAnimationFrame(frame);
        frame = requestAnimationFrame(update);
      },
      { rootMargin: "-120px 0px -65% 0px", threshold: [0, 1] },
    );

    for (const element of elements) observer.observe(element);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [headings]);

  return (
    <nav aria-label={title}>
      <ul className="space-y-0.5">
        {headings.map((heading, index) => (
          <li key={`${heading.id}-${index}`}>
            <button
              type="button"
              aria-current={activeId === heading.id ? "location" : undefined}
              onClick={() => {
                // Fold first: closing the list above moves the headings.
                onNavigate?.();
                requestAnimationFrame(() => {
                  document
                    .getElementById(heading.id)
                    ?.scrollIntoView({ behavior: scrollBehavior(), block: "start" });
                });
                setActiveId(heading.id);
              }}
              className={`block w-full cursor-pointer py-1 text-left text-[13px] leading-snug text-pretty transition-colors ${
                heading.level === 3 ? "pl-3" : ""
              } ${
                activeId === heading.id
                  ? "font-medium text-primary"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              {heading.text}
            </button>
          </li>
        ))}
      </ul>
      <button
        type="button"
        onClick={() => {
          onNavigate?.();
          window.scrollTo({ top: 0, behavior: scrollBehavior() });
        }}
        className="link-arrow mt-3 cursor-pointer text-[13px]!"
      >
        {t("backToTop")}
        <Icon icon="lucide:arrow-up" width={14} height={14} aria-hidden="true" />
      </button>
    </nav>
  );
}
