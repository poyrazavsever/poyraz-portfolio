import { formatArticleDate } from "@/lib/article-date";
import { ArticleRow } from "@/components/article-row";
import { PageHeader } from "@/components/ui/primitives";
import type { AnimationSource } from "@/data/animation-sources";

type AnimationSourcesContentProps = {
  title: string;
  description: string;
  sources: AnimationSource[];
  emptyLabel: string;
};

export function AnimationSourcesContent({
  title,
  description,
  sources,
  emptyLabel,
}: AnimationSourcesContentProps) {
  return (
    <div>
      <PageHeader title={title} description={description} />
      {sources.length > 0 ? (
        <ul data-reveal-group className="border-t border-line">
          {sources.map((source) => (
            <li
              key={`${source.lang}-${source.slug}`}
              data-animation-source-card
              className="border-b border-line"
            >
              <ArticleRow
                href={`/animation-sources/${source.slug}`}
                title={source.title}
                excerpt={source.excerpt}
                meta={[source.platform, formatArticleDate(source.date, source.lang)]}
                image={source.coverImage}
              />
            </li>
          ))}
        </ul>
      ) : (
        <p className="border-t border-line pt-6 text-[15px] text-muted-foreground">{emptyLabel}</p>
      )}
    </div>
  );
}
