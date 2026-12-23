"use client";

import { useTranslations } from "next-intl";
import { useMemo } from "react";
import { ArticleLayout } from "@/components/article-layout";
import { ArticleMarkdown } from "@/components/article-markdown";
import { formatArticleDate } from "@/lib/article-date";
import type { AnimationSource } from "@/data/animation-sources";
import { parseMarkdownHeadings, slugifyMarkdownHeading } from "@/lib/markdown-headings";

export function AnimationSourceDetailContent({ source }: { source: AnimationSource }) {
  const t = useTranslations("AnimationSources");
  const headings = useMemo(() => parseMarkdownHeadings(source.markdown), [source.markdown]);

  return (
    <ArticleLayout
      back={{ href: "/animation-sources", label: t("back") }}
      title={source.title}
      description={source.excerpt}
      meta={[source.author, formatArticleDate(source.date, source.lang), [source.platform, ...source.tools].join(", ")]}
      headings={headings}
      tocLabel={t("toc")}
    >
      <ArticleMarkdown markdown={source.markdown} slugify={slugifyMarkdownHeading} />
    </ArticleLayout>
  );
}
