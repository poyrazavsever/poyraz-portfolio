import { getTranslations } from "next-intl/server";
import { ABOUT_FAQ } from "@/data/about-faq";
import type { ProjectCaseStudy } from "@/data/project-case-studies";
import { TRACKED_SOCIAL_HREFS } from "@/lib/links";
import { SITE_URL, getLocalizedUrl, getProjectOgImage, type SiteLocale } from "@/lib/seo";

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
  givenName: "Poyraz",
  familyName: "Avsever",
  alternateName: "poyrazavsever",
  description:
    "Full-stack developer and technology content creator from Türkiye who builds web, mobile and AI products and explains software in plain language.",
  url: SITE_URL,
  image: `${SITE_URL}/logo/logo.webp`,
  jobTitle: "Full Stack Developer",
  worksFor: { "@type": "Organization", name: "Omedya Bilişim A.Ş.", url: "https://omedya.com" },
  hasOccupation: [
    { "@type": "Occupation", name: "Full Stack Developer" },
    { "@type": "Occupation", name: "Technology Content Creator" },
  ],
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
    "PostgreSQL",
    "Docker",
    "Model Context Protocol",
    "Self-hosting",
  ],
  sameAs: Object.values(TRACKED_SOCIAL_HREFS),
};

/** Built with others, or only contributed to. */
const TEAM_PROJECTS = new Set([
  "ostim-web-portal",
  "ostim-employment",
  "ostim-foreign-trade",
  "targiz-app",
  "tudi-daily",
  "better-payment",
  "hsd-website",
]);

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

export function AboutFaqJsonLd({ locale }: { locale: SiteLocale }) {
  return (
    <JsonLd
      data={{
        "@context": "https://schema.org",
        "@type": "FAQPage",
        "@id": `${getLocalizedUrl(locale, "/about")}#faq`,
        inLanguage: languageOf(locale),
        about: { "@id": PERSON["@id"] },
        mainEntity: ABOUT_FAQ.map((item) => ({
          "@type": "Question",
          name: item.question[locale],
          acceptedAnswer: { "@type": "Answer", text: item.answer[locale] },
        })),
      }}
    />
  );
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
            potentialAction: {
              "@type": "SearchAction",
              target: `${getLocalizedUrl(locale, "/blog")}?search={search_term_string}`,
              "query-input": "required name=search_term_string",
            },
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

/** Articles hosted on this site, as list entries; the others live on Substack. */
export function getListedArticles(
  articles: Array<{ title: string; href: string; external?: boolean }>,
  locale: string,
) {
  return articles
    .filter((article) => !article.external)
    .map((article) => ({
      name: article.title,
      url: getLocalizedUrl(locale === "en" ? "en" : "tr", article.href),
    }));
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
  items,
}: {
  locale: string;
  path: string;
  /** Entries of a list page, in the order they are shown. */
  items?: Array<{ name: string; url: string }>;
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
            ...(items?.length
              ? {
                  mainEntity: {
                    "@type": "ItemList",
                    numberOfItems: items.length,
                    itemListElement: items.map((item, index) => ({
                      "@type": "ListItem",
                      position: index + 1,
                      ...item,
                    })),
                  },
                }
              : {}),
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
  project,
  url,
}: {
  project: ProjectCaseStudy;
  url: string;
}) {
  const person = { "@type": "Person", "@id": PERSON["@id"], name: PERSON.name, url: SITE_URL };
  // Team products and contributions name Poyraz as a contributor, not the only author.
  const contributed = TEAM_PROJECTS.has(project.projectId);
  const image = `${SITE_URL}${getProjectOgImage(project.slug)}`;
  const isDesign = project.liveUrl?.includes("figma.com");
  const appId = `${url}#software-application`;
  const codeId = `${url}#source-code`;
  const shared = {
    name: project.title,
    description: project.summary,
    url,
    image,
    keywords: project.technologies,
    // For a contribution the start date is when Poyraz joined, not when the project began.
    ...(project.projectId === "better-payment" ? {} : { dateCreated: project.start }),
    ...(project.license === "MIT" ? { license: "https://opensource.org/license/mit" } : {}),
    ...(contributed ? { contributor: person } : { author: person, creator: person }),
  };

  return (
    <JsonLd
      data={{
        "@context": "https://schema.org",
        "@graph": [
          {
            "@type": "WebPage",
            "@id": `${url}#page`,
            url,
            name: project.title,
            description: project.summary,
            inLanguage: languageOf(project.locale),
            isPartOf: { "@id": `${SITE_URL}/#website` },
            primaryImageOfPage: image,
            author: { "@id": PERSON["@id"] },
            mainEntity: { "@id": appId },
          },
          {
            "@type": isDesign ? "CreativeWork" : "SoftwareApplication",
            "@id": appId,
            ...shared,
            ...(isDesign
              ? {}
              : {
                  applicationCategory: project.applicationCategory,
                  operatingSystem: project.platform ?? "Web",
                  featureList: (project.results ?? project.decisions).map((item) =>
                    "title" in item ? item.title : item.description,
                  ),
                  screenshot: project.screenshots.map((shot) => `${SITE_URL}${shot.src}`),
                }),
            sameAs: [project.liveUrl, project.sourceUrl].filter(Boolean),
            ...(project.videoUrl
              ? { subjectOf: { "@type": "CreativeWork", url: project.videoUrl } }
              : {}),
          },
          ...(project.sourceUrl
            ? [
                {
                  "@type": "SoftwareSourceCode",
                  "@id": codeId,
                  ...shared,
                  codeRepository: project.sourceUrl,
                  programmingLanguage: project.languages,
                  targetProduct: { "@id": appId },
                },
              ]
            : []),
        ],
      }}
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
    "@type": "BlogPosting",
    "@id": `${url}#article`,
    headline: title,
    description,
    url,
    mainEntityOfPage: url,
    image: image.startsWith("http") ? image : `${SITE_URL}${image}`,
    datePublished,
    isPartOf: { "@id": `${SITE_URL}/#website` },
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
