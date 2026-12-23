"use client";

import Image from "next/image";
import type { ReactNode } from "react";
import { ArrowOut, ArrowRight, PageHeader } from "@/components/ui/primitives";
import { SPONSORS } from "@/data/sponsors";
import {
  MEDIA_KIT_AGES,
  MEDIA_KIT_DEVICES,
  MEDIA_KIT_GENDER,
  MEDIA_KIT_LOCATIONS,
  MEDIA_KIT_METRICS,
  MEDIA_KIT_PERIOD,
  MEDIA_KIT_RECENT_METRICS,
  MEDIA_KIT_RECENT_PERIOD,
  MEDIA_KIT_TOP_VIDEOS,
  MEDIA_KIT_TOPICS,
  type MediaKitBreakdownRow,
  type MediaKitLocale,
} from "@/data/media-kit";
import type { YouTubeChannelStats } from "@/lib/youtube-channel-stats";
import { TRACKED_SOCIAL_HREFS } from "@/lib/links";

const COPY = {
  tr: {
    eyebrow: "Medya kiti · 2026",
    availability: "İş birliklerine açık",
    title: "Teknolojiyi üretiyor, deneyimliyor ve anlaşılır şekilde paylaşıyorum.",
    intro:
      "Yazılım, teknoloji ve tasarımı gerçek projeler, dürüst deneyimler ve uygulanabilir anlatımlarla buluşturuyorum. Markalarla çalışırken ürünün doğal kullanımını ve izleyici güvenini merkeze alıyorum.",
    emailCta: "İletişime geç",
    youtubeCta: "YouTube kanalı",
    topicsLabel: "İçerik alanları",
    statsTitle: "Kanal görünümü",
    liveData: "Canlı YouTube verisi",
    liveDescription:
      "Görüntüleme ve abone toplamı saatlik yenilenir; diğer değerler YouTube Studio raporundan gelir.",
    snapshotDescription:
      "Toplam abone, ömür boyu görüntüleme ve kitle kırılımları YouTube Studio raporundan alınmıştır.",
    recentTitle: "Son dönem performansı",
    recentDescription:
      "Kanalın son 28 gündeki görüntüleme ve izlenme süresi ile son 48 saatte en çok izlenen içerikler.",
    topVideosTitle: "En çok görüntülenen içerikler",
    topVideosPeriod: "Son 48 saat",
    viewsSuffix: "görüntüleme",
    shortLabel: "Shorts",
    videoLabel: "Video",
    publicTotal: "Herkese açık kanal toplamı",
    audienceTitle: "Kitle profili",
    audienceDescription:
      "İzleyicilerin %69,1’i 18–34 yaş aralığında ve kitlenin %89,2’si Türkiye’den izliyor.",
    ageTitle: "Yaş dağılımı",
    genderTitle: "Cinsiyet dağılımı",
    deviceTitle: "Cihaz türü",
    locationsTitle: "En çok izleyen yerler",
    activeTitle: "İzleyicilerin aktif olduğu saatler",
    activeHours: "16:00–00:00",
    activeDescription:
      "Hafta boyunca en yoğun zaman aralığı. Hafta sonu hareketlilik öğleden sonra daha erken başlıyor.",
    activePeriod: "Yerel saat · GMT +03:00 · Son 28 gün",
    male: "Erkek",
    female: "Kadın",
    partnersTitle: "Birlikte çalıştığım markalar",
    partnersDescription:
      "Ürünü gerçekten deneyimlemeye ve içeriğin doğal akışını korumaya dayalı seçili iş birlikleri.",
    formatsTitle: "İş birliği formatları",
    formats: [
      "Sponsorlu YouTube videosu veya doğal ürün entegrasyonu",
      "Teknik ürün incelemesi ve kullanım senaryosu",
      "Kısa video ve çoklu platform içerik paketi",
      "Uzun dönem marka elçiliği ve içerik serisi",
    ],
    ctaTitle: "Teknoloji kitlesine güvenilir bir hikâyeyle ulaşın.",
    ctaDescription:
      "Ürününüzü anlayan, deneyimleyen ve izleyicisine açık bir dille anlatan bir iş birliği kurgulayalım.",
    dataNote:
      "Demografi, cihaz ve ülke kırılımları ömür boyudur. Son dönem performansı son 28 günü, en çok görüntülenen içerikler son 48 saati gösterir.",
  },
  en: {
    eyebrow: "Media kit · 2026",
    availability: "Open to partnerships",
    title: "I build, experience, and explain technology in a clear way.",
    intro:
      "I bring software, technology, and design together through real projects, honest experiences, and practical storytelling. Brand work is grounded in natural product use and audience trust.",
    emailCta: "Get in touch",
    youtubeCta: "YouTube channel",
    topicsLabel: "Content topics",
    statsTitle: "Channel overview",
    liveData: "Live YouTube data",
    liveDescription:
      "View and subscriber totals refresh hourly; other figures come from YouTube Studio reports.",
    snapshotDescription:
      "Total subscribers, lifetime views, and audience breakdowns come from YouTube Studio reports.",
    recentTitle: "Recent performance",
    recentDescription:
      "Channel views and watch time over the last 28 days, plus the most-viewed content from the last 48 hours.",
    topVideosTitle: "Most-viewed content",
    topVideosPeriod: "Last 48 hours",
    viewsSuffix: "views",
    shortLabel: "Shorts",
    videoLabel: "Video",
    publicTotal: "Public channel total",
    audienceTitle: "Audience profile",
    audienceDescription:
      "69.1% of viewers are between 18 and 34, and 89.2% of the audience watches from Türkiye.",
    ageTitle: "Age distribution",
    genderTitle: "Gender distribution",
    deviceTitle: "Device type",
    locationsTitle: "Top geographies",
    activeTitle: "When viewers are on YouTube",
    activeHours: "4:00 PM–12:00 AM",
    activeDescription:
      "The busiest window throughout the week. Weekend activity starts earlier in the afternoon.",
    activePeriod: "Local time · GMT +03:00 · Last 28 days",
    male: "Male",
    female: "Female",
    partnersTitle: "Brands I have worked with",
    partnersDescription:
      "Selected partnerships based on genuine product experience and preserving the natural flow of the content.",
    formatsTitle: "Partnership formats",
    formats: [
      "Sponsored YouTube video or native product integration",
      "Technical product review and use-case content",
      "Short-form video and multi-platform content package",
      "Long-term brand ambassadorship and content series",
    ],
    ctaTitle: "Reach a technology audience through a credible story.",
    ctaDescription:
      "Let’s shape a partnership that understands, experiences, and explains your product clearly.",
    dataNote:
      "Demographic, device, and geography breakdowns are lifetime figures. Recent performance covers the last 28 days; most-viewed content covers the last 48 hours.",
  },
} as const;

function formatCompactNumber(value: number, locale: MediaKitLocale) {
  return new Intl.NumberFormat(locale === "tr" ? "tr-TR" : "en-US", {
    notation: "compact",
    maximumFractionDigits: 1,
  }).format(value);
}

/** Colour logos with a light and a dark version in /public/sponsors/color. */
const COLOR_LOGOS: Record<string, string> = {
  hostinger: "hostinger",
  testsprite: "testsprite",
  minimax: "minimax",
  higgsfield: "higgsfield",
  "hosting-dunyam": "hosting-dunyam",
  veriteknik: "veriteknik",
  "watchman-tower": "watchmantower",
  "aisa-one": "aisa-one",
  atoms: "atoms",
  stellar: "stellar",
};

function Section({
  title,
  description,
  note,
  children,
}: {
  title: string;
  description?: string;
  note?: string;
  children: ReactNode;
}) {
  return (
    <section>
      <div className="mb-6 sm:flex sm:items-baseline sm:justify-between sm:gap-6">
        <h2 className="font-display text-[19px] font-bold tracking-[-0.025em]">{title}</h2>
        {note ? <p className="text-[13.5px] text-muted-foreground max-sm:mt-1">{note}</p> : null}
      </div>
      {description ? (
        <p className="-mt-4 mb-6 max-w-[62ch] text-[15px] leading-[1.6] text-pretty text-muted-foreground">
          {description}
        </p>
      ) : null}
      {children}
    </section>
  );
}

function Figure({ label, value, detail }: { label: string; value: string; detail: string }) {
  return (
    <div className="border-t border-line pt-3.5">
      <dt className="text-[14px] font-medium">{label}</dt>
      <dd>
        <span className="mt-1 block font-display text-[32px] leading-tight font-extrabold tracking-[-0.035em] tabular-nums">
          {value}
        </span>
        <span className="mt-1 block text-[13.5px] leading-snug text-muted-foreground">
          {detail}
        </span>
      </dd>
    </div>
  );
}

function Breakdown({
  title,
  rows,
  max = 100,
  locale,
}: {
  title: string;
  rows: { id: string; label: string; value: number }[];
  max?: number;
  locale: MediaKitLocale;
}) {
  return (
    <div>
      <h3 className="mb-3 text-[15px] font-semibold">{title}</h3>
      <dl className="space-y-2.5">
        {rows.map((row) => {
          const value = row.value.toLocaleString(locale === "tr" ? "tr-TR" : "en-US", {
            maximumFractionDigits: 1,
          });
          const width = Math.max((row.value / max) * 100, row.value > 0 ? 1.5 : 0);

          return (
            <div
              key={row.id}
              className="grid grid-cols-[112px_minmax(0,1fr)_52px] items-center gap-3 text-[14px]"
            >
              <dt className="leading-snug text-muted-foreground">{row.label}</dt>
              <dd aria-hidden="true" className="h-2 rounded-[3px] bg-panel">
                <span
                  className="block h-full rounded-[3px] bg-foreground"
                  style={{ width: `${width}%` }}
                />
              </dd>
              <dd className="text-right font-medium tabular-nums">
                {locale === "tr" ? `%${value}` : `${value}%`}
              </dd>
            </div>
          );
        })}
      </dl>
    </div>
  );
}

export function MediaKitContent({
  locale,
  youtubeStats,
}: {
  locale: MediaKitLocale;
  youtubeStats: YouTubeChannelStats | null;
}) {
  const copy = COPY[locale];
  const metrics = MEDIA_KIT_METRICS.map((metric) => {
    const live =
      metric.id === "views"
        ? youtubeStats?.views
        : metric.id === "subscribers"
          ? youtubeStats?.subscribers
          : null;
    const isPublicTotal =
      youtubeStats !== null && (metric.id === "views" || metric.id === "subscribers");

    return {
      id: metric.id,
      label: metric.label[locale],
      value:
        live !== null && live !== undefined
          ? formatCompactNumber(live, locale)
          : metric.value[locale],
      detail: isPublicTotal ? copy.publicTotal : metric.detail[locale],
    };
  });
  const localize = (rows: MediaKitBreakdownRow[]) =>
    rows.map((row) => ({ ...row, label: row.label[locale] }));

  return (
    <div>
      <PageHeader title={copy.title} description={copy.intro}>
        <p className="mt-4 text-[14px] text-muted-foreground">
          {copy.eyebrow}. <span className="mark font-medium">{copy.availability}</span>
        </p>
        <div className="mt-6 flex flex-wrap gap-2">
          <a href="mailto:poyrazavsever@gmail.com" className="btn btn-solid btn-nudge">
            {copy.emailCta}
            <ArrowRight />
          </a>
          <a
            href={TRACKED_SOCIAL_HREFS.youtube}
            target="_blank"
            rel="noreferrer"
            className="btn btn-line btn-nudge"
          >
            {copy.youtubeCta}
            <ArrowOut />
          </a>
        </div>
      </PageHeader>

      <div className="flex flex-col gap-20 sm:gap-24">
        <Section
          title={copy.statsTitle}
          description={youtubeStats ? copy.liveDescription : copy.snapshotDescription}
          note={youtubeStats ? copy.liveData : MEDIA_KIT_PERIOD[locale]}
        >
          <dl data-reveal-group className="grid gap-x-6 gap-y-7 sm:grid-cols-3">
            {metrics.map((metric) => (
              <Figure
                key={metric.id}
                label={metric.label}
                value={metric.value}
                detail={metric.detail}
              />
            ))}
          </dl>
        </Section>

        <Section
          title={copy.recentTitle}
          description={copy.recentDescription}
          note={MEDIA_KIT_RECENT_PERIOD[locale]}
        >
          <dl data-reveal-group className="grid gap-x-6 gap-y-7 sm:grid-cols-2">
            {MEDIA_KIT_RECENT_METRICS.map((metric) => (
              <Figure
                key={metric.id}
                label={metric.label[locale]}
                value={metric.value[locale]}
                detail={metric.detail[locale]}
              />
            ))}
          </dl>

          <div className="mt-10 mb-1 flex items-baseline justify-between gap-4">
            <h3 className="text-[15px] font-semibold">{copy.topVideosTitle}</h3>
            <p className="shrink-0 text-[13.5px] text-muted-foreground">{copy.topVideosPeriod}</p>
          </div>
          <ol data-reveal-group>
            {MEDIA_KIT_TOP_VIDEOS.map((video) => (
              <li key={video.id} className="border-b border-line last:border-0">
                <a
                  href={`https://www.youtube.com/watch?v=${video.id}`}
                  target="_blank"
                  rel="noreferrer"
                  className="group flex items-center gap-4 py-3 text-foreground no-underline"
                >
                  <span className="relative aspect-video w-24 shrink-0 overflow-hidden rounded-[8px] bg-panel">
                    <Image
                      src={`https://i.ytimg.com/vi/${video.id}/mqdefault.jpg`}
                      alt=""
                      fill
                      sizes="96px"
                      className="object-cover"
                    />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="line-clamp-2 text-[15px] leading-snug font-medium transition-colors group-hover:text-primary">
                      {video.title}
                    </span>
                    <span className="mt-1 block text-[13.5px] text-muted-foreground tabular-nums">
                      {formatCompactNumber(video.views, locale)} {copy.viewsSuffix},{" "}
                      {video.format === "short" ? copy.shortLabel : copy.videoLabel}
                    </span>
                  </span>
                </a>
              </li>
            ))}
          </ol>
        </Section>

        <Section title={copy.audienceTitle} description={copy.audienceDescription}>
          <div data-reveal-group className="grid gap-x-12 gap-y-10 md:grid-cols-2">
            <Breakdown title={copy.ageTitle} rows={MEDIA_KIT_AGES} max={50} locale={locale} />
            <Breakdown
              title={copy.genderTitle}
              rows={MEDIA_KIT_GENDER.map((row) => ({
                ...row,
                label: row.id === "male" ? copy.male : copy.female,
              }))}
              locale={locale}
            />
            <Breakdown
              title={copy.deviceTitle}
              rows={localize(MEDIA_KIT_DEVICES)}
              max={50}
              locale={locale}
            />
            <Breakdown
              title={copy.locationsTitle}
              rows={localize(MEDIA_KIT_LOCATIONS)}
              locale={locale}
            />
          </div>
          <p className="mt-8 max-w-[70ch] text-[13.5px] leading-[1.6] text-muted-foreground">
            {copy.dataNote}
          </p>
        </Section>

        <Section title={copy.partnersTitle} description={copy.partnersDescription}>
          <ul data-reveal-group className="grid grid-cols-2 border-t border-l border-line sm:grid-cols-5">
            {SPONSORS.map((sponsor) => {
              const file = COLOR_LOGOS[sponsor.id];
              const logo = (
                <span className="relative block h-9 w-full">
                  {file ? (
                    (["", "-dark"] as const).map((suffix) => (
                      <Image
                        key={suffix}
                        src={`/sponsors/color/${file}${suffix}.png`}
                        alt={suffix ? "" : sponsor.name}
                        fill
                        sizes="180px"
                        className={`object-contain ${suffix ? "logo-on-dark" : "logo-on-light"}`}
                      />
                    ))
                  ) : (
                    <Image
                      src={sponsor.logo}
                      alt={sponsor.name}
                      fill
                      sizes="180px"
                      className="object-contain"
                    />
                  )}
                </span>
              );

              return (
                <li key={sponsor.id} className="border-r border-b border-line">
                  {sponsor.websiteUrl ? (
                    <a
                      href={sponsor.websiteUrl}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={sponsor.name}
                      className="block px-6 py-7 transition-colors hover:bg-panel"
                    >
                      {logo}
                    </a>
                  ) : (
                    <span className="block px-6 py-7">{logo}</span>
                  )}
                </li>
              );
            })}
          </ul>
        </Section>

        <Section title={copy.formatsTitle}>
          <ul data-reveal-group>
            {copy.formats.map((format) => (
              <li key={format} className="border-t border-line py-3 text-[15px] last:border-b">
                {format}
              </li>
            ))}
          </ul>
          <p className="mt-5 text-[14px] leading-[1.6] text-muted-foreground">
            {copy.topicsLabel}: {MEDIA_KIT_TOPICS.map((topic) => topic.label[locale]).join(", ")}
          </p>
        </Section>

        <section>
          <h2 className="max-w-[22ch] font-display text-[26px] leading-[1.15] font-extrabold tracking-[-0.035em] text-balance sm:text-[30px]">
            {copy.ctaTitle}
          </h2>
          <p className="mt-3 max-w-[56ch] text-[16px] leading-[1.6] text-pretty text-muted-foreground">
            {copy.ctaDescription}
          </p>
          <a href="mailto:poyrazavsever@gmail.com" className="btn btn-solid btn-nudge mt-5">
            {copy.emailCta}
            <ArrowRight />
          </a>
        </section>
      </div>
    </div>
  );
}
