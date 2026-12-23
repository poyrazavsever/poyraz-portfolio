import { useLocale, useTranslations } from "next-intl";
import { TabBar } from "@/components/motion";
import { tabClass } from "@/components/ui/primitives";
import {
  getProjectFolderPath,
  PROJECT_FOLDERS,
  type ProjectFolderSlug,
} from "@/data/project-folders";
import { Link } from "@/i18n/routing";
import { getLocalizedValue } from "@/lib/locale";

export function ProjectFolderTabs({ active }: { active: ProjectFolderSlug | "all" }) {
  const t = useTranslations("Projects");
  const locale = useLocale();
  const tabs = [
    { slug: "all", href: "/projects", label: t("all"), count: null },
    ...PROJECT_FOLDERS.map((folder) => ({
      slug: folder.slug,
      href: getProjectFolderPath(folder.slug),
      label: getLocalizedValue(folder.title, locale),
      count: folder.items.length,
    })),
  ];

  return (
    <TabBar as="nav" memoryKey="project-folders" aria-label={t("sections.folders")}>
      {tabs.map((tab) => (
        <Link
          key={tab.slug}
          href={tab.href}
          scroll={false}
          aria-current={tab.slug === active ? "page" : undefined}
          className={tabClass(tab.slug === active)}
        >
          {tab.label}
          {tab.count ? (
            <span className="text-[12.5px] text-muted-foreground tabular-nums">{tab.count}</span>
          ) : null}
        </Link>
      ))}
    </TabBar>
  );
}
