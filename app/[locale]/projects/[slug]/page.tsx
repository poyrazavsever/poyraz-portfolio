import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ProjectCaseStudyContent } from "@/components/project-case-study-content";
import { BreadcrumbJsonLd, ProjectCaseStudyJsonLd } from "@/components/json-ld";
import {
  getProjectCaseStudy,
  PROJECT_CASE_STUDY_SLUGS,
  type ProjectCaseStudyLocale,
} from "@/data/project-case-studies";
import { clipDescription, createPageMetadata, getLocalizedUrl, getProjectOgImage } from "@/lib/seo";

type ProjectCaseStudyPageProps = {
  params: Promise<{ locale: string; slug: string }>;
};

export function generateStaticParams() {
  return (["tr", "en"] as ProjectCaseStudyLocale[]).flatMap((locale) =>
    PROJECT_CASE_STUDY_SLUGS.map((slug) => ({ locale, slug })),
  );
}

export const dynamicParams = false;

export async function generateMetadata({ params }: ProjectCaseStudyPageProps): Promise<Metadata> {
  const { locale, slug } = await params;
  const siteLocale: ProjectCaseStudyLocale = locale === "en" ? "en" : "tr";
  const project = getProjectCaseStudy(slug, siteLocale);

  if (!project) {
    return {
      title: siteLocale === "en" ? "Project not found" : "Proje bulunamadı",
    };
  }

  const suffix = project.compact
    ? project.eyebrow
    : siteLocale === "en"
      ? "Case study"
      : "Vaka çalışması";

  const title = `${project.title}: ${suffix}`;
  // A one-line summary is too short for a search result, so the story starts there.
  const description =
    project.summary.length < 110 ? `${project.summary} ${project.overview[0]}` : project.summary;

  return createPageMetadata({
    locale: siteLocale,
    title:
      title.length > 62
        ? `${project.title}: ${project.technologies.slice(0, 3).join(", ")}`
        : title,
    description: clipDescription(description),
    path: `/projects/${project.slug}`,
    image: getProjectOgImage(project.slug),
  });
}

export default async function ProjectCaseStudyPage({ params }: ProjectCaseStudyPageProps) {
  const { locale, slug } = await params;
  const siteLocale: ProjectCaseStudyLocale = locale === "en" ? "en" : "tr";
  const project = getProjectCaseStudy(slug, siteLocale);

  if (!project) notFound();

  const url = getLocalizedUrl(siteLocale, `/projects/${project.slug}`);

  return (
    <>
      <ProjectCaseStudyJsonLd project={project} url={url} />
      <BreadcrumbJsonLd locale={siteLocale} url={url} title={project.title} />
      <ProjectCaseStudyContent project={project} />
    </>
  );
}
