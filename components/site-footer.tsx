"use client";

import { useLocale, useTranslations } from "next-intl";
import { useMemo } from "react";
import { SmartLink } from "@/components/ui/primitives";
import { getResumeHref, TOP_ICON_LINKS } from "@/lib/links";
import { getMenuGroups, type MenuLink } from "@/lib/navigation";

function FooterColumn({ title, links }: { title: string; links: MenuLink[] }) {
  return (
    <div>
      <h2 className="text-[13.5px] font-semibold">{title}</h2>
      <ul className="mt-2.5">
        {links.map((link) => (
          <li key={`${link.label}-${link.href}`}>
            <SmartLink
              href={link.href}
              className="block py-1 text-[13.5px] leading-snug text-muted-foreground no-underline transition-colors hover:text-foreground"
            >
              {link.label}
            </SmartLink>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function SiteFooter() {
  const locale = useLocale();
  const t = useTranslations("Nav");
  const menuT = useTranslations("Menu");
  const groups = useMemo(() => getMenuGroups(locale, menuT, t), [locale, menuT, t]);
  const accounts = groups.find((group) => group.id === "accounts")!;

  const resources: MenuLink[] = [
    ...TOP_ICON_LINKS.map((item) => ({
      label: item.id === "cv" ? t("resume") : item.label,
      href: item.id === "cv" ? getResumeHref(locale) : item.href,
    })),
    { label: t("animationResources"), href: "/animation-sources" },
    { label: "llms.txt", href: "/llms.txt" },
  ];

  return (
    <footer className="mt-24 border-t border-line">
      <div className="page-column py-12">
        <p className="max-w-[20ch] font-display text-[22px] leading-[1.2] font-extrabold tracking-[-0.035em]">
          {menuT("slogan")}
        </p>
        <div className="mt-10 grid grid-cols-2 gap-x-6 gap-y-9 sm:grid-cols-4">
          <FooterColumn
            title={menuT("pages")}
            links={[
              { label: t("about"), href: "/about" },
              { label: t("projects"), href: "/projects" },
              { label: "Blog", href: "/blog" },
              { label: t("agenda"), href: "/agenda" },
              { label: t("content"), href: "/content" },
              { label: t("gallery"), href: "/gallery" },
              { label: t("contact"), href: "/contact" },
            ]}
          />
          <FooterColumn
            title={menuT("more")}
            links={[
              { label: t("references"), href: "/about/references" },
              { label: t("volunteerCommunity"), href: "/about/volunteer-community" },
              { label: t("technologies"), href: "/technologies" },
              { label: t("mediaKit"), href: "/media-kit" },
              { label: t("links"), href: "/links" },
            ]}
          />
          <FooterColumn title={menuT("resources")} links={resources} />
          <FooterColumn
            title={menuT("accounts")}
            links={accounts.columns.flatMap((column) => column.links)}
          />
        </div>
      </div>
    </footer>
  );
}
