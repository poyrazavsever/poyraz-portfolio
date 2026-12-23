"use client";

import { useTranslations } from "next-intl";
import { useMemo } from "react";
import { ArticleLayout } from "@/components/article-layout";
import { ArticleMarkdown } from "@/components/article-markdown";
import { ArticleShare } from "@/components/article-share";
import { GiscusComments } from "@/components/giscus-comments";
import { SectionHeader } from "@/components/ui/primitives";
import { formatArticleDate, formatReadTime } from "@/lib/article-date";
import type { BlogDetail } from "@/data/blog-detail";
import { cleanMarkdownHeading, parseMarkdownHeadings } from "@/lib/markdown-headings";

type BlogDetailContentProps = {
  post: BlogDetail;
  section?: "blog" | "agenda";
};

const GISCUS_REPO = process.env.NEXT_PUBLIC_GISCUS_REPO || "";
const GISCUS_REPO_ID = process.env.NEXT_PUBLIC_GISCUS_REPO_ID || "";
const GISCUS_CATEGORY = process.env.NEXT_PUBLIC_GISCUS_CATEGORY || "Announcements";
const GISCUS_CATEGORY_ID = process.env.NEXT_PUBLIC_GISCUS_CATEGORY_ID || "";

/** Keeps Turkish letters, so anchors shared before stay valid. */
function slugify(text: string) {
  return text
    .toLowerCase()
    .replace(/[^a-zçğıöşü0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "");
}

/** Articles open with their own title; it moves to the page header. */
function splitTitle(markdown: string, fallback: string) {
  const match = /^\s*#\s+(.+?)\s*(?:\n|$)/.exec(markdown);
  if (!match) return { title: fallback, body: markdown };
  return { title: cleanMarkdownHeading(match[1]), body: markdown.slice(match[0].length) };
}

export function BlogDetailContent({ post, section = "blog" }: BlogDetailContentProps) {
  const t = useTranslations("Blog");
  const agendaT = useTranslations("Agenda");
  const { title, body } = useMemo(
    () => splitTitle(post.markdown, post.title),
    [post.markdown, post.title],
  );
  const headings = useMemo(
    () => parseMarkdownHeadings(body).map((item) => ({ ...item, id: slugify(item.text) })),
    [body],
  );
  const share = {
    slug: post.slug,
    title: post.title,
    excerpt: post.excerpt,
    author: post.author,
    lang: post.lang,
    section,
  };
  const backLabel = section === "agenda" ? agendaT("backToAgenda") : t("backToBlog");

  return (
    <ArticleLayout
      back={{
        href: section === "agenda" ? "/agenda" : "/blog",
        label: backLabel.replace(/^<-\s*/, ""),
      }}
      title={title}
      meta={[post.author, post.category, formatArticleDate(post.date, post.lang), formatReadTime(post.readTime, t("readTime"))]}
      actions={<ArticleShare {...share} placement="header" />}
      headings={headings}
      tocLabel={t("toc")}
    >
      <ArticleMarkdown markdown={body} slugify={slugify} />

      <div data-reveal className="mt-14 border-t border-line pt-8">
        <ArticleShare {...share} />
      </div>

      {GISCUS_REPO && GISCUS_REPO_ID && GISCUS_CATEGORY_ID ? (
        <section className="mt-14">
          <SectionHeader title={t("comments")} />
          <GiscusComments
            repo={GISCUS_REPO}
            repoId={GISCUS_REPO_ID}
            category={GISCUS_CATEGORY}
            categoryId={GISCUS_CATEGORY_ID}
          />
        </section>
      ) : null}
    </ArticleLayout>
  );
}
