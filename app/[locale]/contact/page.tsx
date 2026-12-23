import { PageJsonLd } from "@/components/json-ld";
import { ContactContent } from "@/components/contact-content";
import { getStaticPageMetadata } from "@/lib/seo";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  return getStaticPageMetadata({
    locale,
    page: "contact",
    path: "/contact",
  });
}

export default async function ContactPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  return (
    <>
      <PageJsonLd locale={locale} page="contact" path="/contact" type="ContactPage" />
      <ContactContent />
    </>
  );
}
