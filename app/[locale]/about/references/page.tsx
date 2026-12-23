import { PageJsonLd } from "@/components/json-ld";
import { ReferencesDetailContent } from "@/components/references-detail-content";
import { getStaticPageMetadata } from "@/lib/seo";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  return getStaticPageMetadata({
    locale,
    page: "references",
    path: "/about/references",
  });
}

export default async function AboutReferencesPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  return (
    <>
      <PageJsonLd locale={locale} page="references" path="/about/references" type="WebPage" />
      <ReferencesDetailContent />
    </>
  );
}
