"use client";

import { useMemo, useState } from "react";
import { Icon } from "@iconify/react";
import { useLocale, useTranslations } from "next-intl";
import { TabBar } from "@/components/motion";
import {
  ArrowOut,
  ArrowRight,
  PageHeader,
  SectionHeader,
  SmartLink,
  tabClass,
} from "@/components/ui/primitives";
import {
  getResumeHref,
  LINK_DIRECTORY,
  LINK_DIRECTORY_CATEGORIES,
  SOCIAL_LINKS,
  TOP_ICON_LINKS,
  type LinkDirectoryCategory,
} from "@/lib/links";

type CategoryFilter = "all" | LinkDirectoryCategory;

type LinksContentProps = {
  initialCategory?: string;
  initialQuery?: string;
};

const CATEGORY_ORDER = {
  resources: 0,
  navigation: 1,
  social: 2,
} as const;

const DIRECTORY_ITEMS = [...LINK_DIRECTORY].sort((left, right) => {
  const categoryCompare =
    CATEGORY_ORDER[left.category] - CATEGORY_ORDER[right.category];

  return categoryCompare !== 0
    ? categoryCompare
    : left.label.localeCompare(right.label, "tr");
});

function normalize(value: string) {
  return value
    .toLocaleLowerCase("tr-TR")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
}

function formatHref(href: string) {
  if (href.startsWith("mailto:")) return href.replace("mailto:", "");
  if (href.startsWith("/")) return `poyrazavsever.com${href}`;

  return href.replace(/^https?:\/\//, "").replace(/\/$/, "");
}

function parseCategoryFilter(value?: string): CategoryFilter {
  if (value === "navigation" || value === "social" || value === "resources") {
    return value;
  }

  return "all";
}

function LinkIcon({ icon, size = 18 }: { icon: string; size?: number }) {
  return <Icon icon={icon} width={size} height={size} />;
}

function LinkRow({
  href,
  icon,
  label,
  category,
  external,
}: {
  href: string;
  icon: string;
  label: string;
  category?: string;
  external?: boolean;
}) {
  return (
    <li className="min-w-0 border-b border-line">
      <SmartLink
        href={href}
        className="group flex items-center gap-3.5 py-3 text-foreground no-underline"
      >
        <span className="shrink-0 text-muted-foreground">
          <LinkIcon icon={icon} />
        </span>
        <span className="min-w-0 flex-1">
          <span className="block text-[15px] leading-snug font-medium transition-colors group-hover:text-primary">
            {label}
          </span>
          <span className="block truncate text-[13px] text-muted-foreground">
            {formatHref(href)}
          </span>
        </span>
        {category ? (
          <span className="shrink-0 text-[13px] text-muted-foreground">{category}</span>
        ) : null}
        <span className="shrink-0 text-muted-foreground">
          {external ? <ArrowOut /> : <ArrowRight />}
        </span>
      </SmartLink>
    </li>
  );
}

export function LinksContent({
  initialCategory,
  initialQuery = "",
}: LinksContentProps) {
  const t = useTranslations("Links");
  const tNav = useTranslations("Nav");
  const locale = useLocale();
  const [activeCategory, setActiveCategory] = useState<CategoryFilter>(() =>
    parseCategoryFilter(initialCategory),
  );
  const [query, setQuery] = useState(initialQuery);

  const filterItems = useMemo(
    () => [
      { id: "all" as const, label: t("allCategories") },
      ...LINK_DIRECTORY_CATEGORIES.map((item) => ({
        id: item.id,
        label: t(`categories.${item.id}`),
      })),
    ],
    [t],
  );

  const filteredItems = useMemo(() => {
    const normalizedQuery = normalize(query.trim());
    const queryTokens = normalizedQuery.split(/\s+/).filter(Boolean);

    return DIRECTORY_ITEMS.filter((item) => {
      if (activeCategory !== "all" && item.category !== activeCategory) {
        return false;
      }

      if (queryTokens.length === 0) return true;

      const haystack = normalize(
        [
          tNav.has(item.id) ? tNav(item.id) : item.label,
          item.href,
          t(`categories.${item.category}`),
          ...item.keywords,
        ].join(" "),
      );

      return queryTokens.every((token) => haystack.includes(token));
    });
  }, [activeCategory, query, t, tNav]);

  return (
    <div>
      <PageHeader title={t("title")} description={t("desc")}>
        <ul data-reveal-group className="mt-6 flex flex-wrap gap-1.5" aria-label={t("socialLinks")}>
          {SOCIAL_LINKS.map((item) => (
            <li key={item.id}>
              <SmartLink
                href={item.href}
                aria-label={item.label}
                title={item.label}
                className="btn btn-icon btn-line"
              >
                <LinkIcon icon={item.icon} size={17} />
              </SmartLink>
            </li>
          ))}
        </ul>
      </PageHeader>

      <div className="flex flex-col gap-16 sm:gap-20">
        <section aria-labelledby="quick-links-title">
          <SectionHeader id="quick-links-title" title={t("quickLinks")} />
          <p className="-mt-3 mb-5 text-[14.5px] text-muted-foreground">{t("quickLinksDesc")}</p>
          <ul data-reveal-group className="grid gap-x-10 sm:grid-cols-2">
            {TOP_ICON_LINKS.map((item) => {
              const href = item.id === "cv" ? getResumeHref(locale) : item.href;
              return (
                <LinkRow
                  key={item.id}
                  href={href}
                  icon={item.icon}
                  external={item.external || /\.(xml|pdf)$/.test(href)}
                  label={tNav.has(item.id) ? tNav(item.id) : item.label}
                />
              );
            })}
          </ul>
        </section>

        <section aria-labelledby="all-links-title">
          <SectionHeader id="all-links-title" title={t("allLinks")} />
          <p className="-mt-3 mb-5 text-[14.5px] text-muted-foreground">{t("allLinksDesc")}</p>

          <label className="flex h-11 items-center gap-2.5 rounded-[9px] border border-line px-3.5 text-muted-foreground focus-within:border-foreground/40">
            <LinkIcon icon="lucide:search" size={16} />
            <input
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder={t("searchPlaceholder")}
              aria-label={t("searchAriaLabel")}
              className="h-full min-w-0 flex-1 bg-transparent text-[15px] text-foreground outline-none placeholder:text-muted-foreground"
            />
          </label>

          <TabBar
            role="group"
            aria-label={t("selectCategory")}
            className="mt-4"
          >
            {filterItems.map((item) => (
              <button
                key={item.id}
                type="button"
                aria-pressed={activeCategory === item.id}
                onClick={() => setActiveCategory(item.id)}
                className={tabClass(activeCategory === item.id)}
              >
                {item.label}
              </button>
            ))}
          </TabBar>

          <ul data-reveal-group className="mt-px grid gap-x-10 sm:grid-cols-2">
            {filteredItems.map((item) => {
              const href = item.id === "cv" ? getResumeHref(locale) : item.href;
              return (
                <LinkRow
                  key={`${item.category}-${item.id}`}
                  href={href}
                  icon={item.icon}
                  external={item.external || /\.(xml|pdf)$/.test(href)}
                  label={tNav.has(item.id) ? tNav(item.id) : item.label}
                  category={activeCategory === "all" ? t(`categories.${item.category}`) : undefined}
                />
              );
            })}
          </ul>
          {filteredItems.length === 0 ? (
            <p role="status" className="py-6 text-[15px] text-muted-foreground">
              {t("empty")}
            </p>
          ) : null}
        </section>
      </div>
    </div>
  );
}
