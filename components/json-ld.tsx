import { getTranslations } from "next-intl/server";
import { TRACKED_SOCIAL_HREFS } from "@/lib/links";
import { SITE_URL, getLocalizedUrl, type SiteLocale } from "@/lib/seo";

function serializeJsonLd(data: object) {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}

function JsonLd({ data }: { data: object }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: serializeJsonLd(data) }}
    />
  );
}

const languageOf = (locale: SiteLocale) => (locale === "tr" ? "tr-TR" : "en-US");

/** The one full description of the site owner; other entities point to its @id. */
const PERSON = {
  "@type": "Person",
  "@id": `${SITE_URL}/#person`,
  name: "Poyraz Avsever",
  url: SITE_URL,
  image: `${SITE_URL}/logo/logo.webp`,
  jobTitle: "Full Stack Developer",
  worksFor: { "@type": "Organization", name: "Omedya Bilişim A.Ş." },
  affiliation: { "@type": "CollegeOrUniversity", name: "OSTİM Teknik Üniversitesi" },
  address: { "@type": "PostalAddress", addressLocality: "Ankara", addressCountry: "TR" },
  knowsLanguage: ["tr", "en"],
  knowsAbout: [
    "JavaScript",
    "TypeScript",
    "C#",
    "React",
    "Next.js",
    "Angular",
    ".NET",
    "React Native",
  ],
  sameAs: Object.values(TRACKED_SOCIAL_HREFS),
};

const SECTION_NAMES: Record<string, Record<SiteLocale, string>> = {
  about: { tr: "Hakkımda", en: "About" },
  projects: { tr: "Projeler", en: "Projects" },
  blog: { tr: "Blog", en: "Blog" },
  agenda: { tr: "Haftalık Gündem", en: "Weekly Agenda" },
  "animation-sources": { tr: "Animasyon Kaynakları", en: "Animation Resources" },
};

function breadcrumbs(locale: SiteLocale, url: string, title: string) {
  const [section] = new URL(url).pathname.split("/").slice(2);
  const parent = getLocalizedUrl(locale, `/${section}`);
  const items = [
    { name: locale === "tr" ? "Ana Sayfa" : "Home", item: getLocalizedUrl(locale, "/") },
    ...(SECTION_NAMES[section] && parent !== url
      ? [{ name: SECTION_NAMES[section][locale], item: parent }]
      : []),
    { name: title, item: url },
  ];
  return {
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      ...item,
    })),
  };
}

export function BreadcrumbJsonLd({
  locale,
  url,
  title,
}: {
  locale: SiteLocale;
  url: string;
  title: string;
}) {
  return <JsonLd data={{ "@context": "https://schema.org", ...breadcrumbs(locale, url, title) }} />;
}

export function HomeJsonLd({ locale, description }: { locale: SiteLocale; description: string }) {
  return (
    <JsonLd
      data={{
        "@context": "https://schema.org",
        "@graph": [
          {
            "@type": "WebSite",
            "@id": `${SITE_URL}/#website`,
            url: SITE_URL,
            name: "Poyraz Avsever",
            description,
            inLanguage: ["tr-TR", "en-US"],
            publisher: { "@id": PERSON["@id"] },
          },
          {
            "@type": "ProfilePage",
            url: getLocalizedUrl(locale, "/"),
            name: "Poyraz Avsever",
            inLanguage: languageOf(locale),
            isPartOf: { "@id": `${SITE_URL}/#website` },
            mainEntity: { "@id": PERSON["@id"] },
          },
          PERSON,
        ],
      }}
    />
  );
}

/** Page type, language and place in the site for pages without a richer entity. */
export async function PageJsonLd({
  locale,
  path,
  type = "WebPage",
  page,
  namespace = page ? `Seo.${page}` : undefined,
  title,
  description,
}: {
  locale: string;
  path: string;
  type?: "WebPage" | "CollectionPage" | "ContactPage" | "ImageGallery" | "ProfilePage";
  /** Key under the Seo messages. */
  page?: string;
  namespace?: string;
  title?: string;
  description?: string;
}) {
  const siteLocale: SiteLocale = locale === "en" ? "en" : "tr";
  const t = namespace ? await getTranslations({ locale: siteLocale, namespace }) : null;
  const url = getLocalizedUrl(siteLocale, path);
  const name = title ?? t?.("title") ?? "";

  return (
    <JsonLd
      data={{
        "@context": "https://schema.org",
        "@graph": [
          {
            "@type": type,
            "@id": `${url}#page`,
            url,
            name,
            description: description ?? t?.("description"),
            inLanguage: languageOf(siteLocale),
            isPartOf: { "@id": `${SITE_URL}/#website` },
            ...(type === "ProfilePage"
              ? { mainEntity: PERSON }
              : { about: { "@id": PERSON["@id"] } }),
          },
          breadcrumbs(siteLocale, url, name),
        ],
      }}
    />
  );
}

export type ProjectsJsonLdItem = {
  name: string;
  description: string;
  image: string;
  url?: string;
  technologies: string[];
};

export function ProjectsJsonLd({
  name,
  description,
  url,
  locale,
  projects,
}: {
  name: string;
  description: string;
  url: string;
  locale: "tr" | "en";
  projects: ProjectsJsonLdItem[];
}) {
  const data = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    "@id": `${url}#projects`,
    url,
    name,
    description,
    inLanguage: locale === "tr" ? "tr-TR" : "en-US",
    mainEntity: {
      "@type": "ItemList",
      numberOfItems: projects.length,
      itemListElement: projects.map((project, index) => ({
        "@type": "ListItem",
        position: index + 1,
        item: {
          "@type": "CreativeWork",
          name: project.name,
          description: project.description,
          image: project.image.startsWith("http") ? project.image : `${SITE_URL}${project.image}`,
          url: project.url,
          keywords: project.technologies,
          creator: {
            "@type": "Person",
            "@id": `${SITE_URL}/#person`,
            name: "Poyraz Avsever",
          },
        },
      })),
    },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: serializeJsonLd(data) }}
    />
  );
}

export function ProjectCaseStudyJsonLd({
  name,
  description,
  url,
  liveUrl,
  image,
  locale,
  applicationCategory,
  technologies,
  features,
}: {
  name: string;
  description: string;
  url: string;
  liveUrl: string;
  image: string;
  locale: "tr" | "en";
  applicationCategory: string;
  technologies: string[];
  features: string[];
}) {
  const data = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    "@id": `${url}#software-application`,
    name,
    description,
    url,
    sameAs: liveUrl,
    image: image.startsWith("http") ? image : `${SITE_URL}${image}`,
    inLanguage: locale === "tr" ? "tr-TR" : "en-US",
    applicationCategory,
    operatingSystem: "Web",
    keywords: technologies,
    featureList: features,
    author: {
      "@type": "Person",
      "@id": `${SITE_URL}/#person`,
      name: "Poyraz Avsever",
      url: SITE_URL,
    },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: serializeJsonLd(data) }}
    />
  );
}

export type ArticleJsonLdProps = {
  title: string;
  description: string;
  url: string;
  image: string;
  datePublished: string;
  authorName?: string;
  locale?: "tr" | "en";
};

export function ArticleJsonLd({
  title,
  description,
  url,
  image,
  datePublished,
  authorName = "Poyraz Avsever",
  locale = "tr",
}: ArticleJsonLdProps) {
  const data = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: title,
    description,
    url,
    mainEntityOfPage: url,
    image: image.startsWith("http") ? image : `${SITE_URL}${image}`,
    datePublished,
    dateModified: datePublished,
    inLanguage: locale === "tr" ? "tr-TR" : "en-US",
    author: {
      "@type": "Person",
      ...(authorName === PERSON.name ? { "@id": PERSON["@id"] } : {}),
      name: authorName,
      url: SITE_URL,
    },
    publisher: {
      "@type": "Person",
      name: authorName,
      url: SITE_URL,
      image: `${SITE_URL}/logo/logo.webp`,
    },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: serializeJsonLd(data) }}
    />
  );
}
