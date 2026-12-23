"use client";

import { type CSSProperties, type ReactNode, useEffect, useRef } from "react";
import { Accordion } from "@/components/accordion";
import { ArticleToc } from "@/components/article-toc";
import { PageHeader } from "@/components/ui/primitives";
import type { MarkdownHeading } from "@/lib/markdown-headings";

function ReadingProgress() {
  const barRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let frame = 0;

    const update = () => {
      frame = 0;
      const page = document.documentElement;
      const distance = page.scrollHeight - page.clientHeight;
      const progress = distance <= 0 ? 1 : Math.min(1, Math.max(0, window.scrollY / distance));
      if (barRef.current) barRef.current.style.transform = `scaleX(${progress})`;
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    update();
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-x-0 top-0 z-50 h-0.5">
      <div ref={barRef} className="h-full origin-left scale-x-0 bg-primary" />
    </div>
  );
}

type ArticleLayoutProps = {
  back: { href: string; label: string };
  title: string;
  description?: string;
  meta: string[];
  /** Sits at the end of the meta row. */
  actions?: ReactNode;
  headings: MarkdownHeading[];
  tocLabel: string;
  children: ReactNode;
};

/** Reading column with the contents beside it, or folded on top on small screens. */
export function ArticleLayout({
  back,
  title,
  description,
  meta,
  actions,
  headings,
  tocLabel,
  children,
}: ArticleLayoutProps) {
  const hasToc = headings.length >= 2;

  return (
    <>
      <ReadingProgress />
      <div className="max-w-[720px]">
        <PageHeader title={title} description={description} back={back}>
          <div className="mt-5 flex flex-wrap items-center justify-between gap-x-6 gap-y-3">
            <p className="text-[14px] text-muted-foreground">{meta.filter(Boolean).join(" · ")}</p>
            {actions}
          </div>
        </PageHeader>
      </div>

      <div
        className="enter grid gap-x-10 border-t border-line pt-8 lg:grid-cols-[minmax(0,1fr)_170px]"
        style={{ "--i": 4 } as CSSProperties}
      >
        <article className="min-w-0 max-w-[640px]">
          {hasToc ? (
            <Accordion
              className="mb-8 rounded-[12px] bg-panel px-4 lg:hidden"
              summaryClassName="h-11 text-[14px] font-medium"
              summary={<span className="flex-1">{tocLabel}</span>}
            >
              {(close) => (
                <div>
                  <div className="pb-4">
                    <ArticleToc headings={headings} title={tocLabel} onNavigate={close} />
                  </div>
                </div>
              )}
            </Accordion>
          ) : null}
          {children}
        </article>

        {hasToc ? (
          <aside className="hidden lg:block">
            <div className="no-scrollbar sticky top-24 max-h-[calc(100dvh-8rem)] overflow-y-auto overscroll-contain">
              <p className="mb-2 text-[13px] font-semibold">{tocLabel}</p>
              <ArticleToc headings={headings} title={tocLabel} />
            </div>
          </aside>
        ) : null}
      </div>
    </>
  );
}
