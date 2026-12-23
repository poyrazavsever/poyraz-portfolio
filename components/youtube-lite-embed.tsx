"use client";

import { Icon } from "@iconify/react";
import { useLocale } from "next-intl";
import Image from "next/image";
import { useMemo, useState } from "react";
import { getLocalizedValue } from "@/lib/locale";
import { getYoutubeEmbedUrl, getYoutubeVideoId } from "@/lib/youtube";

const COPY = {
  title: { tr: "YouTube video oynatıcı", en: "YouTube video player" },
  invalid: { tr: "Geçersiz video bağlantısı.", en: "Invalid video link." },
  play: { tr: "Videoyu oynat", en: "Play video" },
};

type YoutubeLiteEmbedProps = {
  link: string;
  title?: string;
};

export function YoutubeLiteEmbed({ link, title }: YoutubeLiteEmbedProps) {
  const locale = useLocale();
  const [isLoaded, setIsLoaded] = useState(false);
  const [useJpgThumb, setUseJpgThumb] = useState(false);
  const label = title ?? getLocalizedValue(COPY.title, locale);

  const { videoId, embedUrl } = useMemo(
    () => ({
      videoId: getYoutubeVideoId(link),
      embedUrl: getYoutubeEmbedUrl(link),
    }),
    [link],
  );

  if (!videoId || !embedUrl) {
    return (
      <p className="flex aspect-video w-full items-center justify-center bg-panel p-3 text-[14px] text-muted-foreground">
        {getLocalizedValue(COPY.invalid, locale)}
      </p>
    );
  }

  if (isLoaded) {
    return (
      <div className="aspect-video w-full">
        <iframe
          src={embedUrl}
          title={label}
          className="h-full w-full"
          loading="lazy"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          referrerPolicy="strict-origin-when-cross-origin"
          allowFullScreen
        />
      </div>
    );
  }

  const thumbnailSrc = useJpgThumb
    ? `https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`
    : `https://i.ytimg.com/vi_webp/${videoId}/hqdefault.webp`;

  return (
    <button
      type="button"
      onClick={() => setIsLoaded(true)}
      className="group relative block aspect-video w-full cursor-pointer overflow-hidden bg-panel"
      aria-label={`${getLocalizedValue(COPY.play, locale)}: ${label}`}
    >
      <Image
        src={thumbnailSrc}
        alt=""
        fill
        className="object-cover transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.05] motion-reduce:transition-none"
        sizes="(max-width: 768px) 92vw, 400px"
        onError={() => setUseJpgThumb(true)}
      />
      <span className="absolute bottom-2.5 left-2.5 flex size-9 items-center justify-center rounded-[9px] bg-white text-black transition-[background-color,color,scale] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-115 group-hover:bg-primary group-hover:text-white">
        <Icon icon="lucide:play" width={16} height={16} aria-hidden="true" />
      </span>
    </button>
  );
}
