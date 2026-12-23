"use client";

import { Icon } from "@iconify/react";
import dynamic from "next/dynamic";
import { useLocale, useTranslations } from "next-intl";
import { useEffect, useMemo, useState } from "react";
import { Modal, ModalContent, ModalTitle } from "poyraz-ui/molecules";
import { Link, usePathname } from "@/i18n/routing";
import type { ThemeMode } from "@/components/app-shell";
import { LanguageSwitcher } from "@/components/language-switcher";
import { MegaMenu } from "@/components/mega-menu";
import { NewsletterSubscriptionOptions } from "@/components/newsletter-subscription-options";
import { SmartLink } from "@/components/ui/primitives";
import type { AnimationSourceSearchItem } from "@/lib/command-palette-links";
import { getResumeHref, TOP_ICON_LINKS } from "@/lib/links";
import { getMenuGroups } from "@/lib/navigation";
import { useKeyboardShortcutLabel } from "@/lib/use-keyboard-shortcut-label";

const SearchCommand = dynamic(
  () => import("@/components/search-command").then((mod) => mod.SearchCommand),
  { ssr: false },
);

const topLinkClass =
  "text-[13px] whitespace-nowrap text-muted-foreground no-underline transition-colors hover:text-foreground";

type SiteNavbarProps = {
  theme: ThemeMode;
  onThemeChange: (theme: ThemeMode) => void;
  animationSources: AnimationSourceSearchItem[];
};

export function SiteNavbar({ theme, onThemeChange, animationSources }: SiteNavbarProps) {
  const pathname = usePathname();
  const locale = useLocale();
  const t = useTranslations("Nav");
  const menuT = useTranslations("Menu");
  const shortcut = useKeyboardShortcutLabel();
  const [searchOpen, setSearchOpen] = useState(false);
  const [newsletterOpen, setNewsletterOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const groups = useMemo(() => getMenuGroups(locale, menuT, t), [locale, menuT, t]);
  const topLinks = TOP_ICON_LINKS.map((item) => ({
    id: item.id,
    href: item.id === "cv" ? getResumeHref(locale) : item.href,
    label: item.id === "cv" ? t("resume") : item.label,
  }));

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
        <div className="flex h-11 items-center justify-between gap-4">
          <div className="flex min-w-0 items-center gap-5">
            <button
              type="button"
              onClick={() => setNewsletterOpen(true)}
              className="cursor-pointer text-[13px] font-medium whitespace-nowrap text-primary transition-opacity hover:opacity-80"
            >
              {menuT("subscribe")}
            </button>
            {topLinks.map((item) => (
              <SmartLink key={item.id} href={item.href} className={`${topLinkClass} max-md:hidden`}>
                {item.label}
              </SmartLink>
            ))}
          </div>
          <div className="flex items-center gap-1.5">
            <LanguageSwitcher />
            <button
              type="button"
              aria-label={theme === "dark" ? menuT("lightTheme") : menuT("darkTheme")}
              onClick={() => onThemeChange(theme === "dark" ? "light" : "dark")}
              className="btn btn-sm btn-icon btn-quiet"
            >
              <Icon icon={theme === "dark" ? "lucide:sun" : "lucide:moon"} width={15} height={15} />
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
                className="mr-1 font-display text-[17px] font-extrabold tracking-[-0.035em] whitespace-nowrap text-foreground no-underline max-md:mr-auto"
              >
                Poyraz Avsever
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
              <div className="flex flex-wrap gap-x-5 gap-y-3 pt-4">
                {topLinks.map((item) => (
                  <SmartLink key={item.id} href={item.href} className={topLinkClass}>
                    {item.label}
                  </SmartLink>
                ))}
              </div>
            </div>
          ) : null}
        </div>
      </header>

      <Modal open={newsletterOpen} onOpenChange={setNewsletterOpen}>
        <ModalContent className="max-h-[90vh] overflow-y-auto rounded-[14px] p-5 sm:max-w-3xl sm:p-6">
          <ModalTitle>{t("newsletterModalTitle")}</ModalTitle>
          <p className="mt-2 text-[14px] leading-6 text-muted-foreground">
            {t("newsletterModalDescription")}
          </p>
          <NewsletterSubscriptionOptions className="mt-5" />
        </ModalContent>
      </Modal>

      <SearchCommand
        open={searchOpen}
        onOpenChange={setSearchOpen}
        animationSources={animationSources}
      />
    </>
  );
}
