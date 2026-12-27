import Image from "next/image";
import { useLocale, useTranslations } from "next-intl";
import { ArrowOut, SectionHeader, SmartLink } from "@/components/ui/primitives";
import { VOLUNTEER_COMMUNITY_ITEMS } from "@/data/volunteer-community";
import { getLocalizedValue } from "@/lib/locale";

export function VolunteerCommunityContent() {
  const t = useTranslations("About");
  const locale = useLocale();

  return (
    <section id="volunteer-community">
      <SectionHeader title={t("volunteerTitle")} />
      <ul data-reveal-group>
        {VOLUNTEER_COMMUNITY_ITEMS.map((item) => (
          <li key={item.id} id={item.id} className="flex gap-4 py-3">
            <span className="relative h-10 w-16 shrink-0 sm:w-[112px]">
              <Image
                src={item.logo}
                alt=""
                fill
                sizes="(max-width: 639px) 64px, 112px"
                className={`object-contain object-left ${item.monochrome ? "community-ink" : ""}`}
              />
            </span>
            <div className="min-w-0 flex-1">
              <div className="flex flex-col sm:flex-row sm:items-center sm:gap-3">
                <h3 className="text-[15px] leading-snug font-semibold">
                  {item.link ? (
                    <SmartLink href={item.link} className="inline-flex items-center gap-1 hover:text-primary">
                      {item.title}
                      <ArrowOut size={13} />
                    </SmartLink>
                  ) : item.title}
                </h3>
                <span className="leader max-sm:hidden" aria-hidden="true" />
                <p className="shrink-0 text-[13.5px] text-muted-foreground tabular-nums max-sm:mt-0.5">
                  {getLocalizedValue(item.timeline, locale)}
                </p>
              </div>
              <p className="mt-1 max-w-[64ch] text-[14.5px] leading-[1.6] text-pretty text-muted-foreground">
                {getLocalizedValue(item.focus, locale)}
              </p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
