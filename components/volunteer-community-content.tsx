import { useLocale, useTranslations } from "next-intl";
import { ArrowOut, PageHeader, SmartLink } from "@/components/ui/primitives";
import { VOLUNTEER_COMMUNITY_ITEMS } from "@/data/volunteer-community";
import { getLocalizedValue } from "@/lib/locale";

const DESCRIPTION = {
  tr: "Etkinlik düzenlediğim, konuştuğum ve başkalarının ilk projesini yayına almasına yardım ettiğim yerler.",
  en: "Places where I organize events, give talks and help others ship their first project.",
};

export function VolunteerCommunityContent() {
  const t = useTranslations("About");
  const locale = useLocale();

  return (
    <div>
      <PageHeader
        title={t("volunteerTitle")}
        description={getLocalizedValue(DESCRIPTION, locale)}
        back={{ href: "/about", label: t("title") }}
      />
      <ul data-reveal-group>
        {VOLUNTEER_COMMUNITY_ITEMS.map((item) => (
          <li
            key={item.id}
            id={item.id}
            className="grid gap-x-10 gap-y-1 border-t border-line py-5 last:border-b sm:grid-cols-[150px_minmax(0,1fr)]"
          >
            <p className="text-[13.5px] leading-[1.7] text-muted-foreground tabular-nums">
              {getLocalizedValue(item.timeline, locale)}
            </p>
            <div className="min-w-0">
              <h2 className="text-[16px] font-semibold tracking-[-0.01em]">{item.title}</h2>
              <p className="mt-1.5 max-w-[64ch] text-[14.5px] leading-[1.6] text-pretty text-muted-foreground">
                {getLocalizedValue(item.focus, locale)}
              </p>
              {item.link ? (
                <SmartLink href={item.link} className="link-arrow mt-2 max-w-full">
                  <span className="truncate">{item.link.replace("https://", "")}</span>
                  <ArrowOut />
                </SmartLink>
              ) : null}
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
