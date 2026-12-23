"use client";

import { Icon } from "@iconify/react";
import { useLocale, useTranslations } from "next-intl";
import { type CSSProperties, useState } from "react";
import { ArticleRow } from "@/components/article-row";
import { NewsletterSubscribeForm } from "@/components/newsletter-subscribe-form";
import { TabBar } from "@/components/motion";
import { PageHeader, SectionHeader, tabClass } from "@/components/ui/primitives";
import type { BlogPageData } from "@/data/blog";
import { Link, useRouter } from "@/i18n/routing";
import { formatArticleDate, formatReadTime } from "@/lib/article-date";
import { getLocalizedValue } from "@/lib/locale";

type Section = "blog" | "agenda";

type BlogContentProps = {
  data: BlogPageData;
  section?: Section;
};

const TEXT = {
  title: { tr: "Yazılar", en: "Writing" },
  description: {
    tr: "Yazılım öğrenirken ve ürün geliştirirken tuttuğum notlar.",
    en: "Notes I keep while learning software and building products.",
  },
  all: { tr: "Tümü", en: "All" },
  pages: { tr: "Sayfalar", en: "Pages" },
  previous: { tr: "Önceki", en: "Previous" },
  next: { tr: "Sonraki", en: "Next" },
};

function buildHref(
  params: { page?: number; category?: string; search?: string },
  section: Section,
) {
  const qs = new URLSearchParams();

  if (params.page && params.page > 1) qs.set("page", String(params.page));
  if (params.category && params.category !== "All") qs.set("category", params.category);
  if (params.search) qs.set("search", params.search);

  const query = qs.toString();
  return query ? `/${section}?${query}` : `/${section}`;
}

export function BlogContent({ data, section = "blog" }: BlogContentProps) {
  const router = useRouter();
  const locale = useLocale();
  const t = useTranslations("Blog");
  const agendaT = useTranslations("Agenda");
  const isAgenda = section === "agenda";
  const sectionT = isAgenda ? agendaT : t;
  const [searchInput, setSearchInput] = useState(data.searchQuery);
  const filtered = Boolean(data.searchQuery) || data.selectedCategory !== "All";
  const { currentPage, totalPages } = data;

  const text = (key: keyof typeof TEXT) => getLocalizedValue(TEXT[key], locale);
  const pageHref = (page: number) =>
    buildHref({ page, category: data.selectedCategory, search: data.searchQuery }, section);
  const metaOf = (post: BlogPageData["articles"][number]) => [
    post.category,
    formatArticleDate(post.date, locale),
    formatReadTime(post.readTime, t("readTime")),
  ];
  const submitSearch = (value: string) =>
    router.push(buildHref({ category: data.selectedCategory, search: value.trim() }, section));
  const clearFilters = () => {
    setSearchInput("");
    router.push(`/${section}`);
  };

  // Only the newest entry of the unfiltered first page gets the large cover.
  const featured = !filtered && currentPage === 1 ? data.articles[0] : undefined;
  const rows = featured ? data.articles.slice(1) : data.articles;

  return (
    <div>
      <PageHeader
        title={isAgenda ? agendaT("title") : text("title")}
        description={isAgenda ? agendaT("description") : text("description")}
      />

      <div className="flex flex-col-reverse gap-x-8 gap-y-3 border-b border-line sm:flex-row sm:items-end sm:justify-between">
        {isAgenda ? null : (
          <TabBar
            as="nav"
            memoryKey="blog-categories"
            aria-label={t("categories")}
            className="-mb-px min-w-0 shadow-none!"
          >
            {data.categories.map((category) => {
              const active = category === data.selectedCategory;
              return (
                <Link
                  key={category}
                  href={buildHref({ category, search: data.searchQuery }, section)}
                  aria-current={active ? "page" : undefined}
                  className={tabClass(active)}
                >
                  {category === "All" ? text("all") : category}
                </Link>
              );
            })}
          </TabBar>
        )}
        <form
          role="search"
          style={{ "--i": 4 } as CSSProperties}
          className={`enter mb-3 shrink-0 ${isAgenda ? "w-full" : "sm:mb-2 sm:w-[230px]"}`}
          onSubmit={(event) => {
            event.preventDefault();
            submitSearch(searchInput);
          }}
        >
          <label className={`field ${isAgenda ? "" : "field-sm"}`}>
            <Icon icon="lucide:search" width={15} height={15} aria-hidden="true" />
            <input
              id={`${section}-search`}
              aria-label={sectionT("searchPlaceholder")}
              type="text"
              enterKeyHint="search"
              value={searchInput}
              onChange={(event) => setSearchInput(event.target.value)}
              placeholder={sectionT("searchPlaceholder")}
            />
            {searchInput ? (
              <button
                type="button"
                aria-label={t("clear")}
                onClick={() => {
                  setSearchInput("");
                  if (data.searchQuery) submitSearch("");
                }}
                className="swap-in -mr-1.5 grid size-7 shrink-0 cursor-pointer place-items-center text-muted-foreground transition-colors hover:text-foreground"
              >
                <Icon icon="lucide:x" width={15} height={15} aria-hidden="true" />
              </button>
            ) : null}
          </label>
        </form>
      </div>

      {filtered ? (
        <div className="flex items-center justify-between gap-4 pt-4 text-[14px] text-muted-foreground">
          <p>
            {[
              `${data.articles.length} ${t("results")}`,
              data.searchQuery && `“${data.searchQuery}”`,
              data.selectedCategory !== "All" && data.selectedCategory,
            ]
              .filter(Boolean)
              .join(" · ")}
          </p>
          <button type="button" onClick={clearFilters} className="btn btn-sm btn-quiet">
            {t("clearFilters")}
          </button>
        </div>
      ) : null}

      {featured ? (
        <div data-reveal className="pt-8 pb-5">
          <ArticleRow
            href={featured.href}
            title={featured.title}
            excerpt={featured.excerpt}
            meta={metaOf(featured)}
            image={featured.image}
            featured
          />
        </div>
      ) : null}

      {data.articles.length > 0 ? (
        <ul
          // Replays the entrance for every filter, search and page.
          key={`${data.selectedCategory}-${data.searchQuery}-${currentPage}`}
          data-reveal-group
        >
          {rows.map((post, index) => (
            <li
              key={post.id}
              className={index > 0 || featured ? "border-t border-line" : undefined}
            >
              <ArticleRow
                href={post.href}
                title={post.title}
                excerpt={post.excerpt}
                meta={metaOf(post)}
                image={post.image}
              />
            </li>
          ))}
        </ul>
      ) : (
        <p className="py-14 text-[15px] text-muted-foreground">
          {data.searchQuery
            ? sectionT("noSearch", { search: data.searchQuery })
            : data.selectedCategory === "All"
              ? sectionT("empty")
              : t("emptyCategory", { category: data.selectedCategory })}
        </p>
      )}

      {totalPages > 1 ? (
        <nav
          data-reveal
          aria-label={text("pages")}
          className="flex items-center justify-between gap-2 border-t border-line pt-5"
        >
          {currentPage > 1 ? (
            <Link href={pageHref(currentPage - 1)} rel="prev" className="btn btn-sm btn-line">
              <Icon icon="lucide:arrow-left" width={14} height={14} aria-hidden="true" />
              {text("previous")}
            </Link>
          ) : (
            <span className="btn btn-sm btn-line pointer-events-none opacity-40">
              <Icon icon="lucide:arrow-left" width={14} height={14} aria-hidden="true" />
              {text("previous")}
            </span>
          )}
          <ul className="flex items-center gap-1">
            {Array.from({ length: totalPages }, (_, index) => index + 1).map((page) => (
              <li key={page}>
                <Link
                  href={pageHref(page)}
                  aria-current={page === currentPage ? "page" : undefined}
                  className={`btn btn-sm btn-icon tabular-nums ${
                    page === currentPage ? "bg-panel text-foreground" : "btn-quiet"
                  }`}
                >
                  {page}
                </Link>
              </li>
            ))}
          </ul>
          {currentPage < totalPages ? (
            <Link
              href={pageHref(currentPage + 1)}
              rel="next"
              className="btn btn-sm btn-line btn-nudge"
            >
              {text("next")}
              <Icon icon="lucide:arrow-right" width={14} height={14} aria-hidden="true" />
            </Link>
          ) : (
            <span className="btn btn-sm btn-line pointer-events-none opacity-40">
              {text("next")}
              <Icon icon="lucide:arrow-right" width={14} height={14} aria-hidden="true" />
            </span>
          )}
        </nav>
      ) : null}

      <section className="mt-20">
        <SectionHeader title={sectionT("feedTitle")} />
        <div data-reveal>
          <NewsletterSubscribeForm
            className="max-w-[480px]"
            publication={isAgenda ? "agenda" : "blog"}
          />
        </div>
        <p data-reveal className="mt-2 text-[13.5px] text-muted-foreground">
          {sectionT("feedDescription")}
        </p>
      </section>
    </div>
  );
}
