import { Icon } from "@iconify/react";
import { useLocale, useTranslations } from "next-intl";
import { ArrowOut, ArrowRight, PageHeader, SmartLink } from "@/components/ui/primitives";
import { TRACKED_SOCIAL_HREFS } from "@/lib/links";
import { getLocalizedValue } from "@/lib/locale";

export const CONTACT_LINKS = [
  {
    id: "email",
    label: "E-posta",
    value: "poyrazavsever@gmail.com",
    href: "mailto:poyrazavsever@gmail.com",
    icon: "mdi:email-outline",
  },
  {
    id: "linkedin",
    label: "LinkedIn",
    value: "linkedin.com/in/poyrazavsever",
    href: TRACKED_SOCIAL_HREFS.linkedin,
    icon: "mdi:linkedin",
  },
  {
    id: "instagram",
    label: "Instagram",
    value: "@poyraz_avsever",
    href: TRACKED_SOCIAL_HREFS.instagram,
    icon: "mdi:instagram",
  },
] as const;

const DESCRIPTION = {
  tr: "Bir proje, iş birliği ya da soru için bana buradan ulaşabilirsin. Uzun konular için en iyisi e-posta.",
  en: "Reach me here about a project, a collaboration or a question. Email works best for longer topics.",
};

const ALL_ACCOUNTS = { tr: "Tüm hesaplarım", en: "All my accounts" };

export function ContactContent() {
  const t = useTranslations("Contact");
  const seoT = useTranslations("Seo.contact");
  const locale = useLocale();

  return (
    <div>
      <PageHeader title={seoT("title")} description={getLocalizedValue(DESCRIPTION, locale)} />
      <ul data-reveal-group>
        {CONTACT_LINKS.map((item) => (
          <li key={item.id} className="border-t border-line last:border-b">
            <SmartLink
              href={item.href}
              className="hover-row flex items-center gap-4 py-5 text-foreground no-underline"
            >
              <Icon
                icon={item.icon}
                width={20}
                height={20}
                aria-hidden="true"
                className="shrink-0 text-muted-foreground"
              />
              <span className="min-w-0 flex-1 sm:flex sm:items-baseline">
                <span className="block w-32 shrink-0 text-[14px] text-muted-foreground">
                  {t(item.id)}
                </span>
                <span className="block truncate text-[17px] font-semibold tracking-[-0.015em] sm:text-[19px]">
                  {item.value}
                </span>
              </span>
              <span data-arrow="out" className="shrink-0 text-muted-foreground">
                <ArrowOut size={17} />
              </span>
            </SmartLink>
          </li>
        ))}
      </ul>
      <p data-reveal className="mt-6">
        <SmartLink href="/links" className="link-arrow">
          {getLocalizedValue(ALL_ACCOUNTS, locale)}
          <ArrowRight />
        </SmartLink>
      </p>
    </div>
  );
}
