"use client";

import { type CSSProperties, useMemo, useRef, useState } from "react";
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
  type LinkDirectoryCategory,
} from "@/lib/links";

type CategoryFilter = "all" | LinkDirectoryCategory;

type LinksContentProps = {
  initialCategory?: string;
  initialQuery?: string;
};

const GROUPS: LinkDirectoryCategory[] = ["social", "resources", "navigation"];

/** Brand tiles; everything else sits on paper with a red glyph. */
const BRANDS: Record<string, { color: string; icon?: string; ink?: string }> = {
  email: { color: "#e21b23" },
  linkedin: { color: "#0a66c2" },
  github: { color: "#1b1f24" },
  instagram: { color: "linear-gradient(45deg, #fdbb4b, #e4405f 45%, #a033c9)" },
  youtube: { color: "#ff0033" },
  newsletter: { color: "#ff6719" },
  tiktok: { color: "#111113" },
  medium: { color: "#111113" },
  x: { color: "#111113" },
  behance: { color: "#1769ff" },
  "buy-me-a-coffee": { color: "#ffdd00", icon: "simple-icons:buymeacoffee", ink: "#111113" },
};

function normalize(value: string) {
  return value
    .toLocaleLowerCase("tr-TR")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
}

function formatHref(href: string) {
  if (href.startsWith("mailto:")) return href.replace("mailto:", "");
  if (href.startsWith("/")) return href;

  return href.replace(/^https?:\/\//, "").replace(/\/$/, "");
}

function parseCategoryFilter(value?: string): CategoryFilter {
  if (value === "navigation" || value === "social" || value === "resources") {
    return value;
  }

  return "all";
}

function LinkRow({
  id,
  href,
  icon,
  label,
  external,
}: {
  id: string;
  href: string;
  icon: string;
  label: string;
  external?: boolean;
}) {
  const brand = BRANDS[id];

  return (
    <li className="min-w-0">
      <SmartLink
        href={href}
        className="hover-row -mx-2.5 flex items-center gap-3.5 rounded-[14px] px-2.5 py-2.5 text-foreground no-underline transition-colors duration-200 hover:bg-panel"
      >
        <span
          className={`grid size-11 shrink-0 place-items-center rounded-[12px] ${
            brand
              ? "shadow-[inset_0_1px_0_rgb(255_255_255/0.35),inset_0_-2px_4px_rgb(0_0_0/0.18),0_6px_12px_-6px_rgb(12_12_16/0.45)] ring-1 ring-black/10 dark:ring-white/10"
              : "btn-line text-primary!"
          }`}
          style={
            brand
              ? ({ background: brand.color, color: brand.ink ?? "#fff" } as CSSProperties)
              : undefined
          }
        >
          <Icon icon={brand?.icon ?? icon} width={21} height={21} aria-hidden="true" />
        </span>
        <span className="min-w-0 flex-1">
          <span className="block text-[15px] leading-snug font-semibold tracking-[-0.01em]">
            {label}
          </span>
          <span className="block truncate text-[13.5px] text-muted-foreground">
            {formatHref(href).replace(/^www\./, "")}
          </span>
        </span>
        <span data-arrow={external ? "out" : "in"} className="shrink-0 text-muted-foreground">
          {external ? <ArrowOut size={16} /> : <ArrowRight size={16} />}
        </span>
      </SmartLink>
    </li>
  );
}

export function LinksContent({ initialCategory, initialQuery = "" }: LinksContentProps) {
  const t = useTranslations("Links");
  const tNav = useTranslations("Nav");
  const tMenu = useTranslations("Menu");
  const locale = useLocale();
  const input = useRef<HTMLInputElement>(null);
  const [activeCategory, setActiveCategory] = useState<CategoryFilter>(() =>
    parseCategoryFilter(initialCategory),
  );
  const [query, setQuery] = useState(initialQuery);

  const groups = useMemo(() => {
    const labelOf = (id: string, fallback: string) => {
      if (id === "email") return tMenu("email");
      if (id === "buy-me-a-coffee") return tMenu("coffee");
      return tNav.has(id) ? tNav(id) : fallback;
    };
    const tokens = normalize(query.trim()).split(/\s+/).filter(Boolean);

    return GROUPS.filter((id) => activeCategory === "all" || activeCategory === id)
      .map((id) => ({
        id,
        items: LINK_DIRECTORY.filter((item) => item.category === id)
          .map((item) => ({ ...item, label: labelOf(item.id, item.label) }))
          .filter((item) => {
            const haystack = normalize(
              [item.label, item.href, t(`categories.${id}`), ...item.keywords].join(" "),
            );
            return tokens.every((token) => haystack.includes(token));
          }),
      }))
      .filter((group) => group.items.length > 0);
  }, [activeCategory, query, t, tMenu, tNav]);

  return (
    <div>
      <PageHeader title={t("title")} description={t("desc")} />

      <div className="enter" style={{ "--i": 3 } as CSSProperties}>
        <label className="field">
          <Icon icon="lucide:search" width={17} height={17} aria-hidden="true" />
          <input
            ref={input}
            type="text"
            enterKeyHint="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder={t("searchPlaceholder")}
            aria-label={t("searchAriaLabel")}
          />
          {query ? (
            <button
              type="button"
              aria-label={t("clear")}
              onClick={() => {
                setQuery("");
                input.current?.focus();
              }}
              className="swap-in -mr-1.5 grid size-8 shrink-0 cursor-pointer place-items-center text-muted-foreground transition-colors hover:text-foreground"
            >
              <Icon icon="lucide:x" width={16} height={16} aria-hidden="true" />
            </button>
          ) : null}
        </label>
      </div>

      <TabBar role="group" aria-label={t("selectCategory")} className="mt-4">
        {(["all", ...GROUPS] as const).map((id) => (
          <button
            key={id}
            type="button"
            aria-pressed={activeCategory === id}
            onClick={() => setActiveCategory(id)}
            className={tabClass(activeCategory === id)}
          >
            {id === "all" ? t("allCategories") : t(`categories.${id}`)}
          </button>
        ))}
      </TabBar>

      {/* A new key replays the entrance for every filter. */}
      <div key={activeCategory} className="mt-9 flex flex-col gap-12">
        {groups.map((group) => (
          <section key={group.id} aria-labelledby={`links-${group.id}`}>
            <SectionHeader id={`links-${group.id}`} title={t(`categories.${group.id}`)} />
            <ul data-reveal-group className="-mt-2 grid gap-x-9 gap-y-1 sm:grid-cols-2">
              {group.items.map((item) => {
                const href = item.id === "cv" ? getResumeHref(locale) : item.href;
                return (
                  <LinkRow
                    key={item.id}
                    id={item.id}
                    href={href}
                    icon={item.icon}
                    external={item.external || /\.(xml|pdf)$/.test(href)}
                    label={item.label}
                  />
                );
              })}
            </ul>
          </section>
        ))}
        {groups.length === 0 ? (
          <p role="status" className="swap-in text-[15px] text-muted-foreground">
            {t("empty")}
          </p>
        ) : null}
      </div>
    </div>
  );
}
