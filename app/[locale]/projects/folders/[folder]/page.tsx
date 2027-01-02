import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ProjectFolderContent } from "@/components/project-folder-content";
import { BreadcrumbJsonLd, ProjectsJsonLd } from "@/components/json-ld";
import {
  getProjectFolder,
  getProjectFolderPath,
  PROJECT_FOLDER_SLUGS,
} from "@/data/project-folders";
import { getLocalizedValue } from "@/lib/locale";
import {
  clipDescription,
  createPageMetadata,
  getLocalizedUrl,
  getProjectOgImage,
  type SiteLocale,
} from "@/lib/seo";

type ProjectFolderPageProps = {
  params: Promise<{ locale: string; folder: string }>;
};

export function generateStaticParams() {
  return (["tr", "en"] as SiteLocale[]).flatMap((locale) =>
    PROJECT_FOLDER_SLUGS.map((folder) => ({ locale, folder })),
  );
}

export const dynamicParams = false;

export async function generateMetadata({ params }: ProjectFolderPageProps): Promise<Metadata> {
  const { locale, folder: slug } = await params;
  const siteLocale: SiteLocale = locale === "en" ? "en" : "tr";
  const folder = getProjectFolder(slug);

  if (!folder) {
    return {
      title: siteLocale === "en" ? "Folder not found" : "Klasör bulunamadı",
    };
  }

  const path = getProjectFolderPath(folder.slug);
  const title = `${getLocalizedValue(folder.title, siteLocale)} | ${
    siteLocale === "en" ? "Projects" : "Projeler"
  }`;
  const description = getLocalizedValue(folder.description, siteLocale);

  const names = folder.items.map((item) => getLocalizedValue(item.title, siteLocale)).join(", ");

  return createPageMetadata({
    locale: siteLocale,
    title,
    description: clipDescription(`${description} ${names}.`),
    path,
    image: folder.items[0]?.caseStudySlug
      ? getProjectOgImage(folder.items[0].caseStudySlug)
      : undefined,
  });
}

export default async function ProjectFolderPage({ params }: ProjectFolderPageProps) {
  const { locale, folder: slug } = await params;
  const siteLocale: SiteLocale = locale === "en" ? "en" : "tr";
  const folder = getProjectFolder(slug);

  if (!folder) notFound();

  return (
    <>
      <ProjectsJsonLd
        name={getLocalizedValue(folder.title, siteLocale)}
        description={getLocalizedValue(folder.description, siteLocale)}
        url={getLocalizedUrl(siteLocale, getProjectFolderPath(folder.slug))}
        locale={siteLocale}
        projects={folder.items.map((project) => ({
          name: getLocalizedValue(project.title, siteLocale),
          description: getLocalizedValue(project.description, siteLocale),
          image: project.image,
          url: project.caseStudySlug
            ? getLocalizedUrl(siteLocale, `/projects/${project.caseStudySlug}`)
            : project.href,
          technologies: project.technologies,
        }))}
      />
      <BreadcrumbJsonLd
        locale={siteLocale}
        url={getLocalizedUrl(siteLocale, getProjectFolderPath(folder.slug))}
        title={getLocalizedValue(folder.title, siteLocale)}
      />
      <ProjectFolderContent folder={folder} />
    </>
  );
}
