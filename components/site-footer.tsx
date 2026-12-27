"use client";

import { Icon } from "@iconify/react";
import Image from "next/image";
import { useLocale, useTranslations } from "next-intl";
import { useMemo } from "react";
import { ArrowRight, SmartLink } from "@/components/ui/primitives";
import { getResumeHref, SOCIAL_LINKS, TOP_ICON_LINKS } from "@/lib/links";
import { getMenuGroups, type MenuLink } from "@/lib/navigation";
import s from "./site-footer.module.css";

const SOCIAL_BUTTONS = ["youtube", "github", "linkedin", "instagram", "x", "tiktok"];

function FooterColumn({ title, links }: { title: string; links: MenuLink[] }) {
  return (
    <div>
      <p className="text-[13.5px] font-semibold text-white">{title}</p>
      <ul className="mt-1.5">
        {links.map((link) => (
          <li key={`${link.label}-${link.href}`}>
            <SmartLink
              href={link.href}
              className="inline-block py-0.5 text-[13.5px] leading-snug text-white/60 no-underline transition-[color,translate] duration-200 hover:translate-x-0.5 hover:text-white"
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
  const socials = SOCIAL_BUTTONS.map((id) => SOCIAL_LINKS.find((link) => link.id === id)!);

  const resources: MenuLink[] = [
    ...TOP_ICON_LINKS.map((item) => ({
      label: item.id === "cv" ? t("resume") : item.label,
      href: item.id === "cv" ? getResumeHref(locale) : item.href,
    })),
    { label: t("animationResources"), href: "/animation-sources" },
    { label: "llms.txt", href: "/llms.txt" },
  ];

  return (
    <footer className={`mt-16 ${s.footer}`}>
      <div className="page-column pt-8 sm:pt-10">
        <div
          data-reveal-group
          className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between"
        >
          <div>
            <p className="font-display text-[26px] leading-[1.08] font-extrabold tracking-[-0.04em] text-balance text-white sm:text-[32px]">
              {menuT("footerTitle")}
            </p>
            <p className="mt-2 max-w-[52ch] text-[15px] leading-[1.45] text-pretty text-white/65">
              {menuT("footerText")}
            </p>
            <SmartLink href="/contact" className="btn btn-glow btn-nudge mt-4">
              {menuT("footerCta")}
              <ArrowRight />
            </SmartLink>
          </div>
          <ul className="flex flex-wrap gap-2 sm:max-w-[150px] sm:gap-2.5 sm:justify-end">
            {socials.map((item) => (
              <li key={item.id}>
                <SmartLink
                  href={item.href}
                  aria-label={item.label}
                  title={item.label}
                  className="btn btn-icon btn-line btn-on-dark size-10!"
                >
                  <Icon icon={item.icon} width={18} height={18} aria-hidden="true" />
                </SmartLink>
              </li>
            ))}
          </ul>
        </div>

        <div
          data-reveal-group
          className="mt-6 grid grid-cols-2 gap-x-5 gap-y-4 border-t border-white/10 pt-5 sm:grid-cols-4"
        >
          <FooterColumn
            title={menuT("pages")}
            links={[
              { label: t("about"), href: "/about" },
              { label: t("projects"), href: "/projects" },
              { label: "Blog", href: "/blog" },
              { label: t("agenda"), href: "/agenda" },
              { label: t("gallery"), href: "/gallery" },
              { label: t("contact"), href: "/contact" },
            ]}
          />
          <FooterColumn
            title={menuT("more")}
            links={[
              { label: t("references"), href: "/about#references" },
              { label: t("volunteerCommunity"), href: "/about#volunteer-community" },
              { label: t("technologies"), href: "/technologies" },
              { label: t("mediaKit"), href: "/media-kit" },
              { label: t("links"), href: "/links" },
            ]}
          />
          <FooterColumn title={menuT("resources")} links={resources} />
          <FooterColumn
            title={menuT("accounts")}
            links={accounts.columns
              .flatMap((column) => column.links)
              .filter((link) => !socials.some((social) => social.href === link.href))}
          />
        </div>

        <div className="mt-5 flex items-center justify-between gap-4 text-[13.5px] text-white/60">
          <p>{menuT("slogan")}</p>
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="btn btn-sm btn-line btn-on-dark shrink-0"
          >
            {menuT("backToTop")}
            <Icon icon="lucide:arrow-up" width={14} height={14} aria-hidden="true" />
          </button>
        </div>

        {/* The name in the site's pixel art, with the avatar looking over it. */}
        <div className={s.sign} aria-hidden="true">
          <div className={s.stage}>
            <div data-reveal className={s.peek}>
              <picture>
                <source media="(prefers-reduced-motion: reduce)" srcSet="/hero/avatar-still.webp" />
                <Image
                  src="/hero/avatar.webp"
                  alt=""
                  width={256}
                  height={281}
                  unoptimized
                  loading="lazy"
                />
              </picture>
            </div>
            <span className={s.name}>Poyraz Avsever</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
