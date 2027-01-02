import { useLocale, useTranslations } from "next-intl";
import { Accordion } from "@/components/accordion";
import { ProjectVisual } from "@/components/project-visual";
import { ArrowOut, ArrowRight, SmartLink } from "@/components/ui/primitives";
import type { ProjectItem } from "@/data/projects";
import { getLocalizedValue } from "@/lib/locale";

type ProjectCardProps = {
  project: ProjectItem;
  wide?: boolean;
  priority?: boolean;
  /** Adds the stack and architecture notes (folder pages). */
  detailed?: boolean;
};

/** Links that carry the platform's own name instead of "Visit site". */
const LINK_NAMES = [
  ["figma.com", "Figma"],
  ["github.com", "GitHub"],
  ["npmjs.com", "npm"],
] as const;

export function ProjectCard({ project, wide, priority, detailed }: ProjectCardProps) {
  const locale = useLocale();
  const t = useTranslations("Landing");
  const projectsT = useTranslations("Projects");
  const title = getLocalizedValue(project.title, locale);
  const badge = project.badge ? getLocalizedValue(project.badge, locale) : null;
  const caseStudy = project.caseStudySlug ? `/projects/${project.caseStudySlug}` : null;
  const main = caseStudy ?? project.href;
  const Heading = detailed ? "h2" : "h3";
  const visual = (
    <ProjectVisual
      projectId={project.id}
      fallback={project.image}
      wide={wide}
      priority={priority}
    />
  );

  return (
    <article className="group">
      {main ? (
        <SmartLink href={main} tabIndex={-1} aria-hidden="true" className="block">
          {visual}
        </SmartLink>
      ) : (
        visual
      )}
      <div className={`mt-4 ${wide ? "sm:flex sm:items-start sm:justify-between sm:gap-10" : ""}`}>
        <div className="min-w-0">
          <Heading className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[17px] font-semibold tracking-[-0.015em]">
            {main ? (
              <SmartLink href={main} className="text-foreground no-underline">
                {title}
              </SmartLink>
            ) : (
              title
            )}
            {badge ? <span className="tag font-normal tracking-normal">{badge}</span> : null}
          </Heading>
          <p
            className={`mt-1.5 max-w-[62ch] text-[15px] leading-[1.55] text-pretty text-muted-foreground ${
              detailed ? "" : "line-clamp-3"
            }`}
          >
            {getLocalizedValue(project.description, locale)}
          </p>
          <p className="mt-2.5 text-[13.5px] leading-relaxed text-foreground/80">
            {project.technologies.join(", ")}
          </p>
        </div>
        <div className={`mt-3.5 flex shrink-0 flex-wrap gap-2 ${wide ? "sm:mt-0" : ""}`}>
          {caseStudy ? (
            <SmartLink href={caseStudy} className="btn btn-sm btn-line btn-nudge">
              {project.shortPage ? t("details") : t("caseStudy")}
              <ArrowRight size={14} />
            </SmartLink>
          ) : null}
          {project.href ? (
            <SmartLink
              href={project.href}
              className={`btn btn-sm btn-nudge ${caseStudy ? "btn-quiet" : "btn-line"}`}
            >
              {LINK_NAMES.find(([host]) => project.href?.includes(host))?.[1] ??
                (project.href.includes("youtu.be") ? t("watch") : t("visit"))}
              <ArrowOut />
            </SmartLink>
          ) : null}
          {project.repo ? (
            <SmartLink href={project.repo} className="btn btn-sm btn-quiet btn-nudge">
              GitHub
              <ArrowOut />
            </SmartLink>
          ) : null}
        </div>
      </div>
      {detailed ? (
        <Accordion
          className="mt-4 border-t border-line pt-3"
          summaryClassName="text-[14px] font-medium text-foreground"
          summary={<span className="flex-1">{projectsT("architecture")}</span>}
        >
          <div>
            <p className="mt-2 text-[14.5px] leading-[1.6] text-pretty text-muted-foreground">
              {getLocalizedValue(project.architecture, locale)}
            </p>
          </div>
        </Accordion>
      ) : null}
    </article>
  );
}
