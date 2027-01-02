"use client";

import { Icon } from "@iconify/react";
import dynamic from "next/dynamic";
import Image from "next/image";
import { useLocale, useTranslations } from "next-intl";
import { useCallback, useEffect, useMemo, useState } from "react";
import { Link, usePathname } from "@/i18n/routing";
import type { ThemeMode } from "@/components/app-shell";
import { LanguageSwitcher } from "@/components/language-switcher";
import { MegaMenu } from "@/components/mega-menu";
import { MobileMenu } from "@/components/mobile-menu";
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
  const widgetT = useTranslations("AtaturkWidget");
  const [widgetOpen, setWidgetOpen] = useState(false);
  const shortcut = useKeyboardShortcutLabel();
  const [searchOpen, setSearchOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      const isShortcut = (event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k";
      if (!isShortcut) return;

      event.preventDefault();
      setSearchOpen((current) => !current);
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const groups = useMemo(
    () => getMenuGroups(locale, menuT, t, menuCovers),
    [locale, menuT, t, menuCovers],
  );
  const topLinks = [
    { id: "rss", href: "/rss.xml", label: "RSS", icon: "lucide:rss" },
    { id: "cv", href: getResumeHref(locale), label: t("resume"), icon: "lucide:file-text" },
  ];

  const closeMobile = useCallback(() => setMobileOpen(false), []);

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
              <button
                type="button"
                aria-haspopup="dialog"
                aria-expanded={widgetOpen}
                onClick={() => setWidgetOpen(true)}
                title={widgetT("title")}
                className={`flex size-8 cursor-pointer items-center justify-center overflow-hidden rounded-full border border-line bg-background transition-transform hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 lg:fixed lg:bottom-4 lg:left-4 lg:size-11 ${widgetOpen ? "lg:z-40" : "lg:z-[80]"}`}
                aria-label={widgetT("title")}
              >
                <div className="relative h-full w-full">
                  <Image
                    src="/ataturk.webp"
                    alt={widgetT("alt")}
                    fill
                    sizes="44px"
                    className="object-cover"
                  />
                </div>
              </button>
              {widgetOpen && (
                <AtaturkWidgetModal theme={theme} onOpenChange={setWidgetOpen} />
              )}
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
                aria-label={t("home")}
                className="flex size-9 shrink-0 items-center justify-center max-md:mr-auto"
              >
                <picture>
                  <source media="(prefers-reduced-motion: reduce)" srcSet="/hero/avatar-still-small.webp" />
                  <Image
                    src="/hero/avatar-small.webp"
                    alt=""
                    width={256}
                    height={281}
                    unoptimized
                    loading="eager"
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
                  aria-label={t("menu")}
                  onClick={() => setMobileOpen(true)}
                  className="btn btn-icon btn-quiet md:hidden"
                >
                  <Icon icon="lucide:menu" width={19} height={19} />
                </button>
              </div>
            }
          />
        </div>
      </header>

      <MobileMenu
        open={mobileOpen}
        onClose={closeMobile}
        groups={groups}
        pathname={pathname}
        topLinks={topLinks}
      />
      {searchOpen && (
        <SearchCommand
          open={searchOpen}
          onOpenChange={setSearchOpen}
          animationSources={animationSources}
        />
      )}
    </>
  );
}
