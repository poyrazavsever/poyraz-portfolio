import { useLocale, useTranslations } from "next-intl";
import { SmartLink, tabClass } from "@/components/ui/primitives";
import {
  getProjectFolderPath,
  PROJECT_FOLDERS,
  type ProjectFolderSlug,
} from "@/data/project-folders";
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
    <nav
      aria-label={t("sections.folders")}
      className="no-scrollbar flex gap-5 overflow-x-auto border-b border-line"
    >
      {tabs.map((tab) => (
        <SmartLink
          key={tab.slug}
          href={tab.href}
          aria-current={tab.slug === active ? "page" : undefined}
          className={tabClass(tab.slug === active)}
        >
          {tab.label}
          {tab.count ? (
            <span className="text-[12.5px] text-muted-foreground tabular-nums">{tab.count}</span>
          ) : null}
        </SmartLink>
      ))}
    </nav>
  );
}
