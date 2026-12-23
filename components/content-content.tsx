"use client";

import { Icon } from "@iconify/react";
import { useLocale, useTranslations } from "next-intl";
import Image from "next/image";
import { Modal, ModalContent, ModalTitle } from "poyraz-ui/molecules";
import { useState } from "react";
import { ArrowOut, PageHeader, SectionHeader } from "@/components/ui/primitives";
import { YoutubeLiteEmbed } from "@/components/youtube-lite-embed";
import { X_JAVASCRIPT_ANATOMY_URL, type XVideo } from "@/data/x-videos";
import type { PdfNote } from "@/lib/content-page";
import { TRACKED_SOCIAL_HREFS } from "@/lib/links";
import { getLocalizedValue } from "@/lib/locale";

const COPY = {
  title: { tr: "Videolar ve notlar", en: "Videos and notes" },
  description: {
    tr: "YouTube videolarım, LinkedIn'de paylaştığım PDF notları ve JavaScript Anatomisi serisi.",
    en: "My YouTube videos, the PDF notes I share on LinkedIn and the JavaScript Anatomy series.",
  },
  latest: { tr: "Son videolarım", en: "Latest videos" },
  newTab: { tr: "Yeni sekmede aç", en: "Open in a new tab" },
};

type ContentContentProps = {
  youtubeLinks: readonly string[];
  pdfFiles: PdfNote[];
  xVideos: readonly XVideo[];
};

export function ContentContent({ youtubeLinks, pdfFiles, xVideos }: ContentContentProps) {
  const t = useTranslations("Content");
  const locale = useLocale();
  const [pdfModalOpen, setPdfModalOpen] = useState(false);
  const [activePdfIndex, setActivePdfIndex] = useState(0);
  const activePdf = pdfFiles[activePdfIndex] ?? null;

  return (
    <div>
      <PageHeader
        title={getLocalizedValue(COPY.title, locale)}
        description={getLocalizedValue(COPY.description, locale)}
      />

      <div className="flex flex-col gap-20 sm:gap-24">
        <section>
          <SectionHeader
            title={getLocalizedValue(COPY.latest, locale)}
            href={TRACKED_SOCIAL_HREFS.youtube}
            linkLabel={t("youtubeChannel")}
          />
          <div data-reveal-group className="grid gap-4 sm:grid-cols-3">
            {youtubeLinks.map((link) => (
              <div key={link} className="overflow-hidden rounded-[12px]">
                <YoutubeLiteEmbed link={link} title={t("youtubeEmbedTitle")} />
              </div>
            ))}
          </div>
        </section>

        <section>
          <SectionHeader
            title={t("pdfTitle")}
            href={TRACKED_SOCIAL_HREFS.linkedin}
            linkLabel={t("linkedinProfile")}
          />
          {pdfFiles.length === 0 ? (
            <p className="text-[15px] text-muted-foreground">{t("pdfNotFound")}</p>
          ) : (
            <div data-reveal-group className="grid grid-cols-2 gap-x-4 gap-y-7 sm:grid-cols-3">
              {pdfFiles.map((pdf, index) => (
                <button
                  key={pdf.fileName}
                  type="button"
                  onClick={() => {
                    setActivePdfIndex(index);
                    setPdfModalOpen(true);
                  }}
                  className="group cursor-pointer self-start text-left"
                  aria-label={t("openPdf", { name: pdf.title })}
                >
                  <span className="relative flex aspect-4/5 items-center justify-center overflow-hidden rounded-[12px] border border-line bg-panel text-muted-foreground">
                    {pdf.thumbnailSrc ? (
                      <Image
                        src={pdf.thumbnailSrc}
                        alt=""
                        fill
                        className="object-cover transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.02] motion-reduce:transition-none"
                        sizes="(max-width: 640px) 46vw, 270px"
                      />
                    ) : (
                      <Icon icon="lucide:file-text" width={30} height={30} />
                    )}
                  </span>
                  <span className="mt-2.5 line-clamp-2 text-[14.5px] leading-snug font-medium transition-colors group-hover:text-primary">
                    {pdf.title}
                  </span>
                </button>
              ))}
            </div>
          )}
        </section>

        <section>
          <SectionHeader
            title={t("xTitle")}
            href={X_JAVASCRIPT_ANATOMY_URL}
            linkLabel={t("xSeries")}
          />
          <div data-reveal-group className="grid gap-4 sm:grid-cols-2">
            {xVideos.map((video, index) => (
              <video
                key={video.src}
                controls
                playsInline
                preload={index === 0 ? "metadata" : "none"}
                className="aspect-video w-full rounded-[12px] bg-black object-cover"
                aria-label={t("xVideoTitle", { episode: video.episode })}
              >
                <source src={video.src} type="video/mp4" />
                {t("videoUnsupported")}
              </video>
            ))}
          </div>
        </section>
      </div>

      <Modal open={pdfModalOpen} onOpenChange={setPdfModalOpen}>
        <ModalContent
          size="xl"
          className="rounded-[14px] border border-line bg-background p-4 shadow-none"
        >
          <ModalTitle className="pr-10 text-[17px] font-semibold">
            {activePdf?.title ?? t("pdfModalDefaultTitle")}
          </ModalTitle>
          <div className="mt-3 flex flex-wrap items-center gap-2">
            <button
              type="button"
              className="btn btn-sm btn-line disabled:pointer-events-none disabled:opacity-40"
              disabled={activePdfIndex === 0}
              onClick={() => setActivePdfIndex(activePdfIndex - 1)}
            >
              {t("prev")}
            </button>
            <button
              type="button"
              className="btn btn-sm btn-line disabled:pointer-events-none disabled:opacity-40"
              disabled={activePdfIndex >= pdfFiles.length - 1}
              onClick={() => setActivePdfIndex(activePdfIndex + 1)}
            >
              {t("next")}
            </button>
            <span className="ml-1 text-[13.5px] text-muted-foreground tabular-nums">
              {pdfFiles.length === 0 ? 0 : activePdfIndex + 1} / {pdfFiles.length}
            </span>
            {activePdf ? (
              <a
                href={activePdf.href}
                target="_blank"
                rel="noopener noreferrer"
                className="link-arrow ml-auto"
              >
                {getLocalizedValue(COPY.newTab, locale)}
                <ArrowOut />
              </a>
            ) : null}
          </div>
          {activePdf ? (
            <iframe
              src={activePdf.href}
              title={activePdf.title}
              className="mt-3 h-[70dvh] w-full rounded-[10px] border border-line"
              loading="lazy"
            />
          ) : (
            <p className="mt-3 text-[15px] text-muted-foreground">{t("pdfNotFound")}</p>
          )}
        </ModalContent>
      </Modal>
    </div>
  );
}
