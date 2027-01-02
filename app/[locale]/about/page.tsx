import { AboutContent } from "@/components/about-content";
import { AboutFaqJsonLd, PageJsonLd } from "@/components/json-ld";
import { getStaticPageMetadata } from "@/lib/seo";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  return getStaticPageMetadata({ locale, page: "about", path: "/about" });
}

export default async function AboutPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;

  return (
    <>
      <PageJsonLd locale={locale} page="about" path="/about" type="ProfilePage" />
      <AboutFaqJsonLd locale={locale === "en" ? "en" : "tr"} />
      <AboutContent />
    </>
  );
}
