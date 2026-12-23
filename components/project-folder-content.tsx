import { getLocale, getTranslations } from "next-intl/server";
import { ProjectCard } from "@/components/project-card";
import { ProjectFolderTabs } from "@/components/project-folder-tabs";
import { PageHeader } from "@/components/ui/primitives";
import type { ProjectFolder } from "@/data/project-folders";
import { getLocalizedValue } from "@/lib/locale";

export async function ProjectFolderContent({ folder }: { folder: ProjectFolder }) {
  const [t, locale] = await Promise.all([getTranslations("Projects"), getLocale()]);

  return (
    <div>
      <PageHeader
        title={getLocalizedValue(folder.title, locale)}
        description={getLocalizedValue(folder.description, locale)}
        back={{ href: "/projects", label: t("backToAll") }}
        inlineBack
      />
      <ProjectFolderTabs active={folder.slug} />
      <div data-reveal-group className="mt-10 grid gap-x-6 gap-y-14 sm:grid-cols-2">
        {folder.items.map((project, index) => {
          const wide = index === 0 && folder.items.length % 2 === 1;
          return (
            <div key={project.id} className={wide ? "sm:col-span-2" : ""}>
              <ProjectCard project={project} wide={wide} priority={index === 0} detailed />
            </div>
          );
        })}
      </div>
    </div>
  );
}
