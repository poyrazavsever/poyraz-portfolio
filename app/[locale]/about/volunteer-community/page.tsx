import { PageJsonLd } from "@/components/json-ld";
import { VolunteerCommunityContent } from "@/components/volunteer-community-content";
import { getStaticPageMetadata } from "@/lib/seo";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  return getStaticPageMetadata({
    locale,
    page: "volunteerCommunity",
    path: "/about/volunteer-community",
  });
}

export default async function AboutVolunteerCommunityPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  return (
    <>
      <PageJsonLd
        locale={locale}
        page="volunteerCommunity"
        path="/about/volunteer-community"
        type="WebPage"
      />
      <VolunteerCommunityContent />
    </>
  );
}
