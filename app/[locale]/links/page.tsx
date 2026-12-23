import { PageJsonLd } from "@/components/json-ld";
import { LinksContent } from "@/components/links-content";
import { getStaticPageMetadata } from "@/lib/seo";

type LinksPageProps = {
  params: Promise<{ locale: string }>;
  searchParams?: Promise<{
    category?: string | string[];
    query?: string | string[];
  }>;
};

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  return getStaticPageMetadata({ locale, page: "links", path: "/links" });
}

function firstParam(value?: string | string[]) {
  return Array.isArray(value) ? value[0] : value;
}

export default async function LinksPage({ params, searchParams }: LinksPageProps) {
  const { locale } = await params;
  const resolvedSearchParams = searchParams ? await searchParams : undefined;
  const initialCategory = firstParam(resolvedSearchParams?.category);
  const initialQuery = firstParam(resolvedSearchParams?.query);

  return (
    <>
      <PageJsonLd locale={locale} page="links" path="/links" type="CollectionPage" />
      <LinksContent
        key={`${initialCategory ?? "all"}-${initialQuery ?? ""}`}
        initialCategory={initialCategory}
        initialQuery={initialQuery}
      />
    </>
  );
}
