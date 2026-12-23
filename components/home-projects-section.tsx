import { useTranslations } from "next-intl";
import { ProjectCard } from "@/components/project-card";
import { SectionHeader } from "@/components/ui/primitives";
import { ALL_PROJECTS } from "@/data/project-folders";

const FEATURED = ["commit-kingdom", "tudi-daily", "ostim-employment", "bowl-bar", "targiz-app"];

export function HomeProjectsSection() {
  const t = useTranslations("Landing");
  const projects = FEATURED.flatMap((id) => ALL_PROJECTS.find((item) => item.id === id) ?? []);

  return (
    <section>
      <SectionHeader title={t("work")} href="/projects" linkLabel={t("workAll")} />
      <div data-reveal-group className="grid gap-x-6 gap-y-12 sm:grid-cols-2">
        {projects.map((project, index) => (
          <div key={project.id} className={index === 0 ? "sm:col-span-2" : ""}>
            <ProjectCard project={project} wide={index === 0} />
          </div>
        ))}
      </div>
    </section>
  );
}
