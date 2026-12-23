import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageJsonLd } from "@/components/json-ld";
import { MediaKitContent } from "@/components/media-kit-content";
import type { MediaKitLocale } from "@/data/media-kit";
import { createPageMetadata } from "@/lib/seo";
import { getYouTubeChannelStats } from "@/lib/youtube-channel-stats";

type MediaKitPageProps = {
  params: Promise<{ locale: string }>;
};

const META = {
  tr: {
    title: "Medya Kiti",
    description:
      "Poyraz Avsever'in YouTube kanal verileri, izleyici profili, birlikte çalıştığı markalar ve iş birliği formatları.",
  },
  en: {
    title: "Media Kit",
    description:
      "Poyraz Avsever's YouTube channel figures, audience profile, past brand partners and collaboration formats.",
  },
};

export async function generateMetadata({ params }: MediaKitPageProps): Promise<Metadata> {
  const { locale } = await params;
  const isTurkish = locale === "tr";

  return createPageMetadata({
    locale: isTurkish ? "tr" : "en",
    ...META[isTurkish ? "tr" : "en"],
    path: "/media-kit",
  });
}

export default async function MediaKitPage({ params }: MediaKitPageProps) {
  const { locale } = await params;

  if (locale !== "tr" && locale !== "en") {
    notFound();
  }

  const youtubeStats = await getYouTubeChannelStats();

  return (
    <>
      <PageJsonLd locale={locale} path="/media-kit" {...META[locale]} />
      <MediaKitContent locale={locale as MediaKitLocale} youtubeStats={youtubeStats} />
    </>
  );
}
