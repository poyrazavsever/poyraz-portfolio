import { routing } from "@/i18n/routing";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { HomeJsonLd } from "@/components/json-ld";
import { HomeHero } from "@/components/home-hero";
import { HomePostsSection } from "@/components/home-posts-section";
import { HomeProjectsSection } from "@/components/home-projects-section";
import { HomeVideosSection } from "@/components/home-videos-section";
import { NewsletterSubscriptionOptions } from "@/components/newsletter-subscription-options";
import { SponsorMarquee } from "@/components/sponsor-marquee";
import { SectionHeader } from "@/components/ui/primitives";
import { getHomeBlogNews } from "@/data/blog";
import { getStaticPageMetadata } from "@/lib/seo";

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  return getStaticPageMetadata({
    locale,
    page: "home",
    path: "/",
    absoluteTitle: true,
  });
}

export default async function Home({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const [posts, t, seo] = await Promise.all([
    getHomeBlogNews(locale, 5),
    getTranslations({ locale, namespace: "Landing" }),
    getTranslations({ locale, namespace: "Seo.home" }),
  ]);

  return (
    <div className="flex flex-col gap-20 sm:gap-24">
      <HomeJsonLd locale={locale === "en" ? "en" : "tr"} description={seo("description")} />
      <HomeHero />
      <section>
        <SectionHeader reveal={false} title={t("workedWith")} />
        <SponsorMarquee />
      </section>
      <HomePostsSection posts={posts} />
      <HomeProjectsSection />
      <HomeVideosSection />
      <section>
        <SectionHeader title={t("newsletter")} />
        <NewsletterSubscriptionOptions />
      </section>
    </div>
  );
}
