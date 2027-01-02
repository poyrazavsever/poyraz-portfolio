import { getTranslations } from "next-intl/server";
import { Icon } from "@iconify/react";
import Image from "next/image";
import type { CSSProperties, ReactNode } from "react";
import { BrowserFrame, PhoneFrame } from "@/components/device-frame";
import { ProjectVisual } from "@/components/project-visual";
import { ArrowOut, PageHeader } from "@/components/ui/primitives";
import { getPixelBackground } from "@/data/project-visuals";
import type { ProjectCaseStudy } from "@/data/project-case-studies";

const BODY = "text-[16px] leading-[1.7] text-pretty text-foreground/85";

type Screenshot = ProjectCaseStudy["screenshots"][number];

/** Icon and heading on the left, content on the right; stacked on small screens. */
function Section({ icon, title, children }: { icon: string; title: string; children: ReactNode }) {
  return (
    <section
      data-reveal-group
      className="grid gap-x-10 gap-y-4 border-t border-line pt-7 md:grid-cols-[210px_minmax(0,1fr)]"
    >
      <div className="flex items-center gap-3 md:flex-col md:items-start">
        <IconTile icon={icon} />
        <h2 className="font-display text-[19px] leading-snug font-bold tracking-[-0.025em] text-balance">
          {title}
        </h2>
      </div>
      <div className="min-w-0">{children}</div>
    </section>
  );
}

function IconTile({ icon }: { icon: string }) {
  return (
    <span className="btn-line grid size-10 shrink-0 place-items-center rounded-[11px] text-primary!">
      <Icon icon={icon} width={19} height={19} aria-hidden="true" />
    </span>
  );
}

/** A real screenshot in a device frame, on the project's own pixel art. */
function Figure({
  screenshot,
  projectId,
  url,
  openLabel,
  compact = false,
}: {
  screenshot: Screenshot;
  projectId: string;
  url?: string;
  openLabel: string;
  compact?: boolean;
}) {
  const isPhone =
    screenshot.frame === "phone" ||
    (!screenshot.frame && screenshot.width < 900 && screenshot.height > screenshot.width * 1.5);
  const sizes = compact ? "(max-width: 640px) 80vw, 350px" : "(max-width: 880px) 84vw, 660px";

  return (
    <figure data-reveal>
      <a
        href={screenshot.src}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`${screenshot.alt}: ${openLabel}`}
        className={`group relative block cursor-zoom-in overflow-hidden rounded-[14px] ${
          compact ? "aspect-[4/3]" : "aspect-[4/3] sm:aspect-[2/1]"
        }`}
      >
        <span
          className="pixels absolute inset-0"
          style={{ backgroundImage: `url(${getPixelBackground(projectId)})` }}
        />
        <span className="absolute inset-0 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-1.5 motion-reduce:transition-none">
          {isPhone ? (
            <PhoneFrame
              src={screenshot.src}
              alt={screenshot.alt}
              sizes="260px"
              className="mx-auto mt-[7%] w-[34%]"
            />
          ) : screenshot.frame === "plain" ? (
            <span
              className={`relative block overflow-hidden rounded-[10px] bg-panel shadow-[0_0_0_1px_rgb(12_12_16/0.12),0_18px_30px_-14px_rgb(12_12_16/0.55)] ${
                compact
                  ? "mx-auto mt-[9%] w-[84%]"
                  : "mx-auto mt-[9%] w-[84%] sm:mt-[4%] sm:w-[74%]"
              }`}
              style={{ aspectRatio: `${screenshot.width} / ${screenshot.height}` }}
            >
              <Image
                src={screenshot.src}
                alt={screenshot.alt}
                fill
                sizes={sizes}
                className="object-cover"
              />
            </span>
          ) : (
            <BrowserFrame
              src={screenshot.src}
              alt={screenshot.alt}
              url={url}
              sizes={sizes}
              className={
                compact
                  ? "mx-auto mt-[9%] w-[84%]"
                  : "mx-auto mt-[7%] w-[84%] sm:mt-[5.5%] sm:w-[76%]"
              }
            />
          )}
        </span>
      </a>
      <figcaption className="mt-3 max-w-[68ch] text-[14px] leading-[1.55] text-pretty text-muted-foreground">
        {screenshot.caption}
      </figcaption>
    </figure>
  );
}

/** "2026-12" becomes a month, "2026-12-09" a full date. */
function formatDate(value: string, locale: string, style: "long" | "short" = "long") {
  return new Intl.DateTimeFormat(locale === "tr" ? "tr-TR" : "en-GB", {
    day: value.length > 7 ? "numeric" : undefined,
    month: style,
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(value.length > 7 ? value : `${value}-01`));
}

export async function ProjectCaseStudyContent({ project }: { project: ProjectCaseStudy }) {
  const t = await getTranslations({
    locale: project.locale,
    namespace: "ProjectCaseStudy",
  });

  const { liveUrl } = project;
  const liveName = liveUrl?.includes("npmjs.com")
    ? "npm"
    : liveUrl?.includes("figma.com")
      ? "Figma"
      : null;
  const url = liveUrl && !liveName ? new URL(liveUrl).hostname.replace(/^www\./, "") : undefined;
  // Full studies: three screenshots break up the text and the rest stay in the
  // gallery. Their home page goes last because the cover above already shows it.
  const [home, ...inner] = project.screenshots;
  const [afterOverview, afterDecisions, ...others] = project.compact
    ? project.screenshots
    : [...inner, home];
  const [afterSolution, ...gallery] = project.compact ? [undefined, ...others] : others;
  const figure = (screenshot: Screenshot | undefined, compact = false) =>
    screenshot ? (
      <Figure
        key={screenshot.src}
        screenshot={screenshot}
        projectId={project.projectId}
        url={url}
        openLabel={t("openScreenshot")}
        compact={compact}
      />
    ) : null;

  const facts: { icon: string; label: string; value: ReactNode }[] = [
    { icon: "lucide:user-round", label: t("role"), value: project.role },
    {
      icon: "lucide:users-round",
      label: t("team"),
      value: project.teamUrl ? (
        <a href={project.teamUrl} target="_blank" rel="noopener noreferrer" className="link-text">
          {project.team}
        </a>
      ) : (
        project.team
      ),
    },
    ...(project.compact
      ? []
      : [{ icon: "lucide:compass", label: t("context"), value: project.context }]),
    ...(project.start
      ? [
          {
            icon: "lucide:calendar-days",
            label: t("period"),
            value:
              project.start === project.end
                ? formatDate(project.start, project.locale)
                : `${formatDate(project.start, project.locale)} – ${
                    project.end ? formatDate(project.end, project.locale) : t("ongoing")
                  }`,
          },
        ]
      : []),
    { icon: "lucide:layers", label: t("technologies"), value: project.technologies.join(", ") },
  ];

  const links = [
    { label: liveName ?? t("liveDemo"), href: liveUrl },
    { label: t("watchVideo"), href: project.videoUrl },
    { label: t("sourceCode"), href: project.sourceUrl },
  ].filter((link): link is { label: string; href: string } => Boolean(link.href));

  return (
    <article>
      <PageHeader
        title={project.title}
        description={project.summary}
        back={{ href: "/projects", label: t("back") }}
      >
        <p className="mt-3 text-[14px] text-muted-foreground">{project.eyebrow}</p>
        <div className="mt-5 flex flex-wrap gap-2">
          {links.map((link, index) => (
            <a
              key={link.href}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className={`btn btn-nudge ${index === 0 ? "btn-glow" : "btn-line"}`}
            >
              {link.label}
              <ArrowOut />
            </a>
          ))}
        </div>
      </PageHeader>

      <div data-project-cover className="enter" style={{ "--i": 4 } as CSSProperties}>
        <ProjectVisual projectId={project.projectId} fallback={project.image} wide priority />
      </div>

      <dl data-reveal-group className="mt-9 grid gap-x-10 gap-y-6 sm:grid-cols-2">
        {facts.map((fact) => (
          <div key={fact.label} className="flex gap-3.5">
            <IconTile icon={fact.icon} />
            <div className="min-w-0">
              <dt className="text-[13.5px] text-muted-foreground">{fact.label}</dt>
              <dd className="mt-0.5 text-[15px] leading-[1.55] font-medium text-pretty">
                {fact.value}
              </dd>
            </div>
          </div>
        ))}
      </dl>

      <div className="mt-14 flex flex-col gap-14">
        <Section icon="lucide:book-open" title={t("overview")}>
          <div className="space-y-4">
            {project.overview.map((paragraph) => (
              <p key={paragraph} className={BODY}>
                {paragraph}
              </p>
            ))}
          </div>
        </Section>

        {figure(afterOverview)}

        {project.problem && project.constraints ? (
          <Section icon="lucide:puzzle" title={t("problemConstraints")}>
            <p className={BODY}>{project.problem}</p>
            <h3 className="mt-7 text-[15px] font-semibold">{t("constraints")}</h3>
            <ul className="mt-3 grid gap-2.5">
              {project.constraints.map((item) => (
                <li
                  key={item}
                  className="flex gap-3 rounded-[12px] bg-panel px-4 py-3 text-[15px] leading-[1.6] text-foreground/85"
                >
                  <Icon
                    icon="lucide:lock-keyhole"
                    width={16}
                    height={16}
                    className="mt-1 shrink-0 text-primary"
                    aria-hidden="true"
                  />
                  {item}
                </li>
              ))}
            </ul>
          </Section>
        ) : null}

        <Section icon="lucide:network" title={t("architectureDecisions")}>
          <ul className="space-y-6">
            {project.decisions.map((decision) => (
              <li key={decision.title} className="flex gap-3.5">
                <span className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-full bg-tint text-tint-ink">
                  <Icon icon="lucide:check" width={14} height={14} aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <h3 className="text-[16px] font-semibold tracking-[-0.01em]">{decision.title}</h3>
                  <p className="mt-1 text-[15.5px] leading-[1.65] text-pretty text-muted-foreground">
                    {decision.description}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </Section>

        {figure(afterDecisions)}

        {project.designProcess && project.designSteps ? (
          <Section icon="lucide:pen-tool" title={t("designProcess")}>
            <p className={BODY}>{project.designProcess}</p>
            <ol className="mt-6">
              {project.designSteps.map((step, index) => (
                <li
                  key={step}
                  className="relative flex gap-3.5 pb-5 text-[15.5px] leading-[1.65] text-foreground/85 before:absolute before:top-7 before:bottom-1 before:left-3 before:w-px before:bg-line last:pb-0 last:before:hidden"
                >
                  <span
                    className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-full bg-panel font-mono text-[12px] text-foreground"
                    aria-hidden="true"
                  >
                    {index + 1}
                  </span>
                  {step}
                </li>
              ))}
            </ol>
          </Section>
        ) : null}

        {project.challenge ? (
          <Section icon="lucide:mountain" title={t("challenge")}>
            <p className={BODY}>{project.challenge}</p>
          </Section>
        ) : null}

        {project.solution ? (
          <Section icon="lucide:lightbulb" title={t("solution")}>
            <p className={BODY}>{project.solution}</p>
          </Section>
        ) : null}

        {figure(afterSolution)}

        {project.results ? (
          <Section icon="lucide:chart-no-axes-column-increasing" title={t("results")}>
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
        ) : null}

        {project.timeline.length ? (
          <Section icon="lucide:calendar-clock" title={t("timeline")}>
            <ol>
              {project.timeline.map((entry) => (
                <li
                  key={entry.date + entry.text}
                  className="grid gap-x-6 gap-y-0.5 border-b border-line py-3 first:pt-0 last:border-b-0 sm:grid-cols-[130px_minmax(0,1fr)]"
                >
                  <time
                    dateTime={entry.date}
                    className="text-[14px] leading-[1.7] text-muted-foreground tabular-nums"
                  >
                    {formatDate(entry.date, project.locale, "short")}
                  </time>
                  <span className="text-[15.5px] leading-[1.6] text-pretty text-foreground/85">
                    {entry.text}
                  </span>
                </li>
              ))}
            </ol>
          </Section>
        ) : null}

        {project.limits.length ? (
          <Section icon="lucide:circle-slash" title={t("limits")}>
            <ul className="space-y-2.5">
              {project.limits.map((limit) => (
                <li
                  key={limit}
                  className="flex gap-3 text-[15.5px] leading-[1.6] text-foreground/85"
                >
                  <Icon
                    icon="lucide:minus"
                    width={16}
                    height={16}
                    className="mt-[5px] shrink-0 text-muted-foreground"
                    aria-hidden="true"
                  />
                  {limit}
                </li>
              ))}
            </ul>
          </Section>
        ) : null}

        {gallery.length ? (
          <section className="border-t border-line pt-7">
            <div data-reveal className="flex items-center gap-3">
              <IconTile icon="lucide:images" />
              <h2 className="font-display text-[19px] font-bold tracking-[-0.025em]">
                {t("screenshots")}
              </h2>
            </div>
            <div className="mt-6 grid gap-x-6 gap-y-9 sm:grid-cols-2">
              {gallery.map((screenshot) => figure(screenshot, true))}
            </div>
          </section>
        ) : null}

        <Section icon="lucide:git-branch" title={t("repository")}>
          <p className="text-[15.5px] leading-[1.65] text-muted-foreground">{project.sourceNote}</p>
        </Section>
      </div>
    </article>
  );
}
