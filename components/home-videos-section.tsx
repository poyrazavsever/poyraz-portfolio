import { useTranslations } from "next-intl";
import { SectionHeader } from "@/components/ui/primitives";
import { YoutubeLiteEmbed } from "@/components/youtube-lite-embed";
import { YOUTUBE_VIDEO_LINKS } from "@/data/youtube-videos";
import { TRACKED_SOCIAL_HREFS } from "@/lib/links";

export function HomeVideosSection() {
  const t = useTranslations("Landing");
  const contentT = useTranslations("Content");

  return (
    <section>
      <SectionHeader
        title={t("videos")}
        href={TRACKED_SOCIAL_HREFS.youtube}
        linkLabel={t("videosAll")}
      />
      <div data-reveal-group className="grid gap-4 md:grid-cols-3">
        {YOUTUBE_VIDEO_LINKS.slice(0, 3).map((link) => (
          <div key={link} className="overflow-hidden rounded-[12px]">
            <YoutubeLiteEmbed link={link} title={contentT("youtubeEmbedTitle")} />
          </div>
        ))}
      </div>
    </section>
  );
}
