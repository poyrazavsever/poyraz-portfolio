import { getTranslations } from "next-intl/server";
import Image from "next/image";
import type { ReactNode } from "react";
import { ProjectVisual } from "@/components/project-visual";
import { ArrowOut, PageHeader } from "@/components/ui/primitives";
import type { ProjectCaseStudy } from "@/data/project-case-studies";

const BODY = "text-[16px] leading-[1.7] text-pretty text-foreground/85";

/** Heading on the left, text on the right; stacked on small screens. */
function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="grid gap-x-10 gap-y-4 border-t border-line pt-7 md:grid-cols-[200px_minmax(0,1fr)]">
      <h2 className="font-display text-[19px] leading-snug font-bold tracking-[-0.025em] text-balance">
        {title}
      </h2>
      <div className="min-w-0">{children}</div>
    </section>
  );
}

export async function ProjectCaseStudyContent({ project }: { project: ProjectCaseStudy }) {
  const t = await getTranslations({
    locale: project.locale,
    namespace: "ProjectCaseStudy",
  });

  const facts: { label: string; value: ReactNode }[] = [
    { label: t("role"), value: project.role },
    {
      label: t("team"),
      value: project.teamUrl ? (
        <a
          href={project.teamUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="link-text"
        >
          {project.team}
        </a>
      ) : (
        project.team
      ),
    },
    { label: t("context"), value: project.context },
    { label: t("technologies"), value: project.technologies.join(", ") },
  ];

  return (
    <article>
      <PageHeader
        title={project.title}
        description={project.summary}
        back={{ href: "/projects", label: t("back") }}
      >
        <p className="mt-3 text-[14px] text-muted-foreground">{project.eyebrow}</p>
        <div className="mt-5 flex flex-wrap gap-2">
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-solid btn-nudge"
          >
            {t("liveDemo")}
            <ArrowOut />
          </a>
          {project.sourceUrl ? (
            <a
              href={project.sourceUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-line btn-nudge"
            >
              {t("sourceCode")}
              <ArrowOut />
            </a>
          ) : null}
        </div>
      </PageHeader>

      <ProjectVisual projectId={project.projectId} fallback={project.image} wide priority />

      <dl className="mt-8 grid gap-x-10 gap-y-5 sm:grid-cols-2">
        {facts.map((fact) => (
          <div key={fact.label}>
            <dt className="text-[13.5px] text-muted-foreground">{fact.label}</dt>
            <dd className="mt-0.5 text-[15px] leading-[1.55] font-medium text-pretty">
              {fact.value}
            </dd>
          </div>
        ))}
      </dl>

      <div className="mt-14 flex flex-col gap-14">
        <Section title={t("overview")}>
          <div className="space-y-4">
            {project.overview.map((paragraph) => (
              <p key={paragraph} className={BODY}>
                {paragraph}
              </p>
            ))}
          </div>
        </Section>

        <Section title={t("problemConstraints")}>
          <p className={BODY}>{project.problem}</p>
          <h3 className="mt-7 text-[15px] font-semibold">{t("constraints")}</h3>
          <ul className="mt-2.5 list-disc space-y-2 pl-5 marker:text-muted-foreground">
            {project.constraints.map((item) => (
              <li key={item} className="text-[15.5px] leading-[1.65] text-foreground/85">
                {item}
              </li>
            ))}
          </ul>
        </Section>

        <Section title={t("architectureDecisions")}>
          <ul className="space-y-6">
            {project.decisions.map((decision) => (
              <li key={decision.title}>
                <h3 className="text-[16px] font-semibold tracking-[-0.01em]">{decision.title}</h3>
                <p className="mt-1 text-[15.5px] leading-[1.65] text-pretty text-muted-foreground">
                  {decision.description}
                </p>
              </li>
            ))}
          </ul>
        </Section>

        <Section title={t("designProcess")}>
          <p className={BODY}>{project.designProcess}</p>
          <ol className="mt-5 list-decimal space-y-2 pl-5 marker:text-muted-foreground marker:tabular-nums">
            {project.designSteps.map((step) => (
              <li key={step} className="pl-1 text-[15.5px] leading-[1.65] text-foreground/85">
                {step}
              </li>
            ))}
          </ol>
        </Section>

        <Section title={t("challenge")}>
          <p className={BODY}>{project.challenge}</p>
        </Section>

        <Section title={t("solution")}>
          <p className={BODY}>{project.solution}</p>
        </Section>

        <Section title={t("results")}>
          <dl>
            {project.results.map((result) => (
              <div
                key={result.label}
                className="grid gap-x-6 gap-y-1 border-b border-line py-4 first:pt-0 sm:grid-cols-[120px_minmax(0,1fr)]"
              >
                <dd className="font-display text-[28px] leading-none font-extrabold tracking-[-0.035em] tabular-nums">
                  {result.value}
                </dd>
                <dt className="text-[15px] font-semibold">
                  {result.label}
                  <span className="mt-0.5 block text-[14.5px] leading-[1.55] font-normal text-muted-foreground">
                    {result.description}
                  </span>
                </dt>
              </div>
            ))}
          </dl>
          <p className="mt-4 text-[13.5px] leading-[1.6] text-muted-foreground">
            {project.metricsNote}
          </p>
        </Section>

        <section className="border-t border-line pt-7">
          <h2 className="font-display text-[19px] font-bold tracking-[-0.025em]">
            {t("screenshots")}
          </h2>
          <div className="mt-5 grid gap-x-6 gap-y-9 sm:grid-cols-2">
            {project.screenshots.map((screenshot) => (
              <a
                key={screenshot.src}
                href={screenshot.src}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${screenshot.alt}: ${t("openScreenshot")}`}
                className="group block cursor-zoom-in text-foreground no-underline"
              >
                <span className="relative block aspect-video overflow-hidden rounded-[12px] border border-line bg-panel">
                  <Image
                    src={screenshot.src}
                    alt={screenshot.alt}
                    fill
                    sizes="(max-width: 640px) 92vw, 410px"
                    className="object-cover object-top transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.02] motion-reduce:transition-none"
                  />
                </span>
                <span className="mt-2.5 block text-[14px] leading-[1.55] text-pretty text-muted-foreground">
                  {screenshot.caption}
                </span>
              </a>
            ))}
          </div>
        </section>

        <Section title={t("repository")}>
          <p className="text-[15.5px] leading-[1.65] text-muted-foreground">{project.sourceNote}</p>
        </Section>
      </div>
    </article>
  );
}
