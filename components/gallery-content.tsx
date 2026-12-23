"use client";

import { Icon } from "@iconify/react";
import { useLocale, useTranslations } from "next-intl";
import Image from "next/image";
import { type ReactNode, useCallback, useEffect, useRef, useState } from "react";
import { PageHeader } from "@/components/ui/primitives";
import { getLocalizedValue } from "@/lib/locale";

const COPY = {
  title: { tr: "Galeri", en: "Gallery" },
  description: {
    tr: "Etkinliklerden, sunumlardan ve topluluk çalışmalarından kareler.",
    en: "Moments from events, talks and community work.",
  },
  photo: { tr: "Galeri görseli", en: "Gallery image" },
};

function ControlButton({
  label,
  className,
  onClick,
  children,
}: {
  label: string;
  className: string;
  onClick: () => void;
  children: ReactNode;
}) {
  return (
    <button
      type="button"
      aria-label={label}
      className={`btn btn-line btn-icon absolute z-10 ${className}`}
      onClick={(event) => {
        event.stopPropagation();
        onClick();
      }}
    >
      {children}
    </button>
  );
}

export function GalleryContent({ images }: { images: string[] }) {
  const t = useTranslations("Gallery");
  const locale = useLocale();
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const isOpen = activeIndex !== null;

  const go = useCallback(
    (step: number) =>
      setActiveIndex((index) =>
        index === null ? index : Math.min(images.length - 1, Math.max(0, index + step)),
      ),
    [images.length],
  );

  // The native dialog brings the focus trap, Escape and focus return.
  useEffect(() => {
    if (!isOpen) return;
    const dialog = dialogRef.current;
    dialog?.showModal();
    document.body.style.overflow = "hidden";
    return () => {
      dialog?.close();
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  const photoLabel = (index: number) =>
    `${getLocalizedValue(COPY.photo, locale)} ${index + 1}`;

  return (
    <div>
      <PageHeader
        title={getLocalizedValue(COPY.title, locale)}
        description={getLocalizedValue(COPY.description, locale)}
      />

      {images.length === 0 ? (
        <p className="text-[15px] text-muted-foreground">{t("empty")}</p>
      ) : (
        <div data-reveal-group className="columns-2 gap-3 sm:columns-3">
          {images.map((src, index) => (
            <button
              key={src}
              type="button"
              onClick={() => setActiveIndex(index)}
              className="group mb-3 block w-full cursor-zoom-in break-inside-avoid overflow-hidden rounded-[12px] bg-panel"
            >
              <Image
                src={src}
                alt={photoLabel(index)}
                width={800}
                height={600}
                className="h-auto w-full transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.02] motion-reduce:transition-none"
                sizes="(max-width: 640px) 50vw, 280px"
              />
            </button>
          ))}
        </div>
      )}

      <dialog
        ref={dialogRef}
        aria-label={getLocalizedValue(COPY.title, locale)}
        onClose={() => setActiveIndex(null)}
        onClick={() => setActiveIndex(null)}
        onKeyDown={(event) => {
          if (event.key === "ArrowLeft") go(-1);
          if (event.key === "ArrowRight") go(1);
        }}
        className="fixed inset-0 m-0 h-dvh max-h-none w-screen max-w-none items-center justify-center bg-background text-foreground backdrop:bg-transparent open:flex"
      >
        {activeIndex !== null ? (
          <>
            <ControlButton
              label={t("close")}
              className="top-4 right-4"
              onClick={() => setActiveIndex(null)}
            >
              <Icon icon="lucide:x" width={17} height={17} />
            </ControlButton>
            {activeIndex > 0 ? (
              <ControlButton label={t("prev")} className="bottom-4 left-4 sm:bottom-auto" onClick={() => go(-1)}>
                <Icon icon="lucide:arrow-left" width={17} height={17} />
              </ControlButton>
            ) : null}
            {activeIndex < images.length - 1 ? (
              <ControlButton label={t("next")} className="right-4 bottom-4 sm:bottom-auto" onClick={() => go(1)}>
                <Icon icon="lucide:arrow-right" width={17} height={17} />
              </ControlButton>
            ) : null}
            <Image
              key={images[activeIndex]}
              src={images[activeIndex]}
              alt={photoLabel(activeIndex)}
              width={1920}
              height={1080}
              sizes="100vw"
              loading="eager"
              onClick={(event) => event.stopPropagation()}
              className="swap-in h-auto max-h-[80dvh] w-auto max-w-[92vw] rounded-[12px] object-contain sm:max-w-[calc(100vw-140px)]"
            />
            <p className="absolute bottom-6 left-1/2 -translate-x-1/2 text-[13.5px] text-muted-foreground tabular-nums">
              {activeIndex + 1} / {images.length}
            </p>
          </>
        ) : null}
      </dialog>
    </div>
  );
}
