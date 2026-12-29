import { getLocale, getTranslations } from "next-intl/server";
import type { ReactNode } from "react";
import { GithubContributionGraph } from "@/components/github-contribution-graph";
import { ProjectCard } from "@/components/project-card";
import { ProjectFolderTabs } from "@/components/project-folder-tabs";
import { ArrowOut, PageHeader, SectionHeader } from "@/components/ui/primitives";
import { getProjectFolderPath, PROJECT_FOLDERS } from "@/data/project-folders";
import { TRACKED_EXTERNAL_HREFS, TRACKED_SOCIAL_HREFS } from "@/lib/links";
import { getLocalizedValue } from "@/lib/locale";
import { getGithubContributions, getGithubRepos, getNpmPackages } from "@/lib/project-feeds";

/** Products lead the page; the rest keeps its own order. */
const FOLDERS = [
  ...PROJECT_FOLDERS.filter((folder) => folder.slug === "products"),
  ...PROJECT_FOLDERS.filter((folder) => folder.slug !== "products"),
];

/** Longer folders show their first projects here and the rest on their own page. */
const FOLDER_PREVIEW = 5;

function RepoRow({
  href,
  name,
  description,
  meta,
}: {
  href: string;
  name: string;
  description: string;
  meta: ReactNode;
}) {
  return (
    <li className="border-t border-line last:border-b">
      <a
        href={href}
        target="_blank"
        rel="noreferrer"
        className="group grid gap-x-6 gap-y-1 py-3.5 text-foreground no-underline sm:grid-cols-[210px_minmax(0,1fr)_auto] sm:items-baseline"
      >
        <span className="flex min-w-0 items-center gap-1.5 text-[15px] font-semibold transition-colors group-hover:text-primary">
          <span className="truncate">{name}</span>
          <ArrowOut size={13} />
        </span>
        <span className="line-clamp-2 text-[14px] leading-snug text-muted-foreground">
          {description}
        </span>
        <span className="font-mono text-[12.5px] whitespace-nowrap text-muted-foreground">
          {meta}
        </span>
      </a>
    </li>
  );
}

export async function ProjectsContent() {
  const [t, locale, repos, npmPackages, contributions] = await Promise.all([
    getTranslations("Projects"),
    getLocale(),
    getGithubRepos(),
    getNpmPackages(),
    getGithubContributions(),
  ]);

  return (
    <div>
      <PageHeader title={t("title")} description={t("description")} />
      <ProjectFolderTabs active="all" />

      <div className="mt-10 flex flex-col gap-20 sm:gap-24">
        {FOLDERS.map((folder, folderIndex) => {
          const items = folder.items.slice(0, FOLDER_PREVIEW);
          return (
            <section key={folder.slug} id={folder.slug}>
              <SectionHeader
                title={getLocalizedValue(folder.title, locale)}
                href={getProjectFolderPath(folder.slug)}
                linkLabel={t("openFolder")}
              />
              <div data-reveal-group className="grid gap-x-6 gap-y-12 sm:grid-cols-2">
                {items.map((project, index) => {
                  // An odd list starts with a full-width project so no row is left half empty.
                  const wide = index === 0 && items.length % 2 === 1;
                  return (
                    <div key={project.id} className={wide ? "sm:col-span-2" : ""}>
                      <ProjectCard
                        project={project}
                        wide={wide}
                        priority={folderIndex === 0 && index === 0}
                      />
                    </div>
                  );
                })}
              </div>
            </section>
          );
        })}

        <section id="github">
          <SectionHeader
            title={t("contributions")}
            href={TRACKED_SOCIAL_HREFS.github}
            linkLabel="GitHub"
          />
          <div data-reveal>
            <GithubContributionGraph
              days={contributions}
              locale={locale}
              labels={{
                calendar: t("contributionCalendar"),
                unavailable: t("contributionUnavailable"),
                none: t("noContributions"),
                singular: t("contributionSingular"),
                plural: t("contributionPlural"),
              }}
            />
          </div>
        </section>

        <section>
          <SectionHeader
            title={t("sections.npmPackages")}
            href={TRACKED_EXTERNAL_HREFS.npmProfile}
            linkLabel="npm"
          />
          {npmPackages.length === 0 ? (
            <p className="text-[15px] text-muted-foreground">{t("emptyNpm")}</p>
          ) : (
            <ul data-reveal-group>
              {npmPackages.map((pkg) => (
                <RepoRow
                  key={pkg.name}
                  href={pkg.npmUrl}
                  name={pkg.name}
                  description={pkg.description}
                  meta={`v${pkg.version}`}
                />
              ))}
            </ul>
          )}
        </section>

        <section>
          <SectionHeader
            title={t("sections.githubRepos")}
            href={TRACKED_SOCIAL_HREFS.github}
            linkLabel="GitHub"
          />
          {repos.length === 0 ? (
            <p className="text-[15px] text-muted-foreground">{t("emptyGithub")}</p>
          ) : (
            <ul data-reveal-group>
              {repos.map((repo) => (
                <RepoRow
                  key={repo.id}
                  href={repo.htmlUrl}
                  name={repo.name}
                  description={repo.description}
                  meta={repo.stars > 0 ? `${repo.language}  ★ ${repo.stars}` : repo.language}
                />
              ))}
            </ul>
          )}
        </section>
      </div>
    </div>
  );
}
