"use client";

import { Icon } from "@iconify/react";
import dynamic from "next/dynamic";
import Image from "next/image";
import { useLocale, useTranslations } from "next-intl";
import { useEffect, useMemo, useState } from "react";
import { Link, usePathname } from "@/i18n/routing";
import type { ThemeMode } from "@/components/app-shell";
import { LanguageSwitcher } from "@/components/language-switcher";
import { MegaMenu } from "@/components/mega-menu";
import { SmartLink } from "@/components/ui/primitives";
import type { AnimationSourceSearchItem } from "@/lib/command-palette-links";
import { getResumeHref, YOUTUBE_SUBSCRIBE_HREF } from "@/lib/links";
import { getMenuGroups, type MenuCovers } from "@/lib/navigation";
import { useKeyboardShortcutLabel } from "@/lib/use-keyboard-shortcut-label";

const AtaturkWidgetModal = dynamic(
  () => import("@/components/ataturk-widget-modal").then((mod) => mod.AtaturkWidgetModal),
  { ssr: false },
);

const SearchCommand = dynamic(
  () => import("@/components/search-command").then((mod) => mod.SearchCommand),
  { ssr: false },
);

type SiteNavbarProps = {
  theme: ThemeMode;
  onThemeChange: (theme: ThemeMode) => void;
  animationSources: AnimationSourceSearchItem[];
  menuCovers: MenuCovers;
};

export function SiteNavbar({
  theme,
  onThemeChange,
  animationSources,
  menuCovers,
}: SiteNavbarProps) {
  const pathname = usePathname();
  const locale = useLocale();
  const t = useTranslations("Nav");
  const menuT = useTranslations("Menu");
  const shortcut = useKeyboardShortcutLabel();
  const [searchOpen, setSearchOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const groups = useMemo(
    () => getMenuGroups(locale, menuT, t, menuCovers),
    [locale, menuT, t, menuCovers],
  );
  const topLinks = [
    { id: "rss", href: "/rss.xml", label: "RSS", icon: "lucide:rss" },
    { id: "cv", href: getResumeHref(locale), label: t("resume"), icon: "lucide:file-text" },
  ];

  useEffect(() => {
    if (!mobileOpen) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMobileOpen(false);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [mobileOpen]);

  return (
    <>
      <div className="page-column">
        <div className="flex h-14 items-center justify-between gap-1 sm:gap-4">
          <div className="flex min-w-0 items-center gap-2">
            <a
              href={YOUTUBE_SUBSCRIBE_HREF}
              target="_blank"
              rel="noreferrer"
              aria-label={menuT("subscribeYoutube")}
              className="btn btn-sm btn-glow max-[360px]:px-2!"
            >
              <Icon icon="mdi:youtube" className="max-[360px]:hidden" width={18} height={18} aria-hidden="true" />
              {menuT("subscribe")}
            </a>
            {topLinks.map((item) => (
              <SmartLink
                key={item.id}
                href={item.href}
                className="btn btn-sm btn-line max-sm:hidden"
              >
                <Icon
                  icon={item.icon}
                  width={14}
                  height={14}
                  className="text-primary"
                  aria-hidden="true"
                />
                {item.label}
              </SmartLink>
            ))}
          </div>
          <div className="flex items-center gap-1.5">
            {/* Sits in this row on narrow screens, floats beside the column on wide ones. */}
            <span className="mr-1 size-8 shrink-0 lg:contents">
              <AtaturkWidgetModal theme={theme} />
            </span>
            <LanguageSwitcher />
            <button
              type="button"
              aria-label={theme === "dark" ? menuT("lightTheme") : menuT("darkTheme")}
              onClick={() => onThemeChange(theme === "dark" ? "light" : "dark")}
              className="btn btn-sm btn-icon btn-quiet"
            >
              <span key={theme} className="swap-in">
                <Icon icon={theme === "dark" ? "lucide:sun" : "lucide:moon"} width={15} height={15} />
              </span>
            </button>
          </div>
        </div>
      </div>

      <header className="sticky top-3 z-40">
        <div className="page-column">
          <MegaMenu
            groups={groups}
            pathname={pathname}
            label={menuT("mainNavigation")}
            brand={
              <Link
                href="/"
                onClick={() => setMobileOpen(false)}
                aria-label={t("home")}
                className="flex size-9 shrink-0 items-center justify-center max-md:mr-auto"
              >
                <picture>
                  <source media="(prefers-reduced-motion: reduce)" srcSet="/hero/avatar-still.webp" />
                  <Image
                    src="/hero/avatar.webp"
                    alt=""
                    width={256}
                    height={281}
                    unoptimized
                    preload
                    className="h-10 w-auto"
                  />
                </picture>
              </Link>
            }
            links={
              <Link
                href="/contact"
                data-top
                className={`text-[14px] font-medium no-underline transition-colors hover:text-foreground ${
                  pathname === "/contact" ? "text-foreground" : "text-muted-foreground"
                }`}
              >
                {t("contact")}
              </Link>
            }
            end={
              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={() => setSearchOpen(true)}
                  aria-label={t("search")}
                  className="btn btn-quiet px-2.5"
                >
                  <Icon icon="lucide:search" width={16} height={16} />
                  <kbd className="font-sans text-[12.5px] max-md:hidden">{shortcut}</kbd>
                </button>
                <button
                  type="button"
                  aria-expanded={mobileOpen}
                  aria-controls="mobile-menu"
                  aria-label={mobileOpen ? menuT("close") : t("menu")}
                  onClick={() => setMobileOpen((value) => !value)}
                  className="btn btn-icon btn-quiet md:hidden"
                >
                  <Icon icon={mobileOpen ? "lucide:x" : "lucide:menu"} width={19} height={19} />
                </button>
              </div>
            }
          />

          {mobileOpen ? (
            <div
              id="mobile-menu"
              className="mt-2 max-h-[calc(100dvh-96px)] overflow-y-auto overscroll-contain rounded-[14px] border border-line bg-background px-4 pb-4 md:hidden"
            >
              {groups.map((group) => (
                <details key={group.id} name="mobile-menu" className="group border-b border-line">
                  <summary className="flex h-13 cursor-pointer list-none items-center justify-between text-[16px] font-semibold [&::-webkit-details-marker]:hidden">
                    {group.label}
                    <Icon
                      icon="lucide:chevron-down"
                      width={17}
                      height={17}
                      className="text-muted-foreground transition-transform group-open:rotate-180"
                    />
                  </summary>
                  <div className="grid grid-cols-2 gap-x-4 gap-y-5 pb-5">
                    {group.columns.map((column) => (
                      <div key={column.id} className="min-w-0">
                        <SmartLink
                          href={column.href}
                          onClick={() => setMobileOpen(false)}
                          className="block py-1 text-[14px] font-semibold text-foreground no-underline"
                        >
                          {column.title}
                        </SmartLink>
                        {column.links.map((link) => (
                          <SmartLink
                            key={`${link.label}-${link.href}`}
                            href={link.href}
                            onClick={() => setMobileOpen(false)}
                            className="block py-1.5 text-[14px] leading-snug text-muted-foreground no-underline"
                          >
                            {link.label}
                          </SmartLink>
                        ))}
                      </div>
                    ))}
                  </div>
                </details>
              ))}
              <Link
                href="/contact"
                onClick={() => setMobileOpen(false)}
                className="flex h-13 items-center border-b border-line text-[16px] font-semibold text-foreground no-underline"
              >
                {t("contact")}
              </Link>
              <div className="flex flex-wrap gap-2 pt-4">
                {topLinks.map((item) => (
                  <SmartLink key={item.id} href={item.href} className="btn btn-sm btn-line">
                    <Icon
                      icon={item.icon}
                      width={14}
                      height={14}
                      className="text-primary"
                      aria-hidden="true"
                    />
                    {item.label}
                  </SmartLink>
                ))}
              </div>
            </div>
          ) : null}
        </div>
      </header>

      <SearchCommand
        open={searchOpen}
        onOpenChange={setSearchOpen}
        animationSources={animationSources}
      />
    </>
  );
}
