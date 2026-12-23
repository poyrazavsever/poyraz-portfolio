import { PROJECT_FOLDERS, getProjectFolderPath } from "@/data/project-folders";
import type { ProjectFolderSlug } from "@/data/project-folders";
import { YOUTUBE_VIDEO_LINKS } from "@/data/youtube-videos";
import { getYoutubeVideoId } from "@/lib/youtube";
import type { ProjectItem } from "@/data/projects";
import { SOCIAL_LINKS, TRACKED_EXTERNAL_HREFS, TRACKED_SOCIAL_HREFS, getResumeHref } from "@/lib/links";
import { getLocalizedValue } from "@/lib/locale";

export type MenuLink = { label: string; href: string };

export type MenuCard =
  | { kind: "project"; projectId: string }
  | { kind: "photo"; image: string; play?: boolean };

/** Covers of the newest post and animation source, resolved on the server. */
export type MenuCovers = { post?: string; resource?: string };

export type MenuColumn = {
  id: string;
  title: string;
  href: string;
  card: MenuCard;
  links: MenuLink[];
};

export type MenuGroup = {
  id: string;
  label: string;
  /** Where the bar item itself goes. */
  href: string;
  /** Paths that light this item up in the bar. */
  match: string[];
  columns: MenuColumn[];
};

type Translate = (key: string) => string;

function projectLink(project: ProjectItem, locale: string, fallback: string): MenuLink {
  return {
    label: getLocalizedValue(project.title, locale),
    href: project.caseStudySlug ? `/projects/${project.caseStudySlug}` : (project.href ?? fallback),
  };
}

const photo = (image: string, play = false): MenuCard => ({ kind: "photo", image, play });

const LATEST_VIDEO = getYoutubeVideoId(YOUTUBE_VIDEO_LINKS[0]);

export function getMenuGroups(
  locale: string,
  t: Translate,
  nav: Translate,
  covers: MenuCovers = {},
): MenuGroup[] {
  const folder = (slug: ProjectFolderSlug) =>
    PROJECT_FOLDERS.find((item) => item.slug === slug)!;
  const folderLink = (slug: ProjectFolderSlug): MenuLink => ({
    label: getLocalizedValue(folder(slug).title, locale),
    href: getProjectFolderPath(slug),
  });
  const folderColumn = (
    slug: ProjectFolderSlug,
    projectId: string,
    extra: MenuLink[] = [],
  ): MenuColumn => ({
    id: slug,
    title: getLocalizedValue(folder(slug).title, locale),
    href: getProjectFolderPath(slug),
    card: { kind: "project", projectId },
    links: [
      ...folder(slug).items.map((item) => projectLink(item, locale, getProjectFolderPath(slug))),
      ...extra,
    ],
  });
  const socials = (...ids: string[]): MenuLink[] =>
    ids.map((id) => {
      const item = SOCIAL_LINKS.find((link) => link.id === id)!;
      const translated = { email: "email", "buy-me-a-coffee": "coffee" }[id];
      return { label: translated ? t(translated) : item.label, href: item.href };
    });

  return [
    {
      id: "projects",
      label: nav("projects"),
      href: "/projects",
      match: ["/projects"],
      columns: [
        folderColumn("products", "commit-kingdom"),
        folderColumn("work", "ostim-foreign-trade"),
        folderColumn("freelance", "bowl-bar", [folderLink("my-akademi")]),
        folderColumn("extensions", "shortcut-injector", [
          folderLink("designs"),
          { label: t("allProjects"), href: "/projects" },
        ]),
      ],
    },
    {
      id: "writing",
      label: nav("content"),
      href: "/content",
      match: ["/blog", "/agenda", "/content", "/animation-sources"],
      columns: [
        {
          id: "blog",
          title: "Blog",
          href: "/blog",
          card: photo(covers.post ?? "/menu/code.webp"),
          links: [
            { label: t("allPosts"), href: "/blog" },
            { label: nav("agenda"), href: "/agenda" },
            { label: "RSS", href: "/rss.xml" },
          ],
        },
        {
          id: "video",
          title: t("video"),
          href: "/content",
          card: photo(`https://i.ytimg.com/vi/${LATEST_VIDEO}/maxresdefault.jpg`, true),
          links: [
            { label: t("videosAndNotes"), href: "/content" },
            { label: "YouTube", href: TRACKED_SOCIAL_HREFS.youtube },
            { label: "TikTok", href: TRACKED_SOCIAL_HREFS.tiktok },
          ],
        },
        {
          id: "resources",
          title: t("resources"),
          href: "/animation-sources",
          card: photo(covers.resource ?? "/menu/code.webp"),
          links: [
            { label: nav("animationResources"), href: "/animation-sources" },
            { label: "52 Weeks of JS", href: TRACKED_EXTERNAL_HREFS.weeksJs },
            { label: "Poyraz UI", href: TRACKED_EXTERNAL_HREFS.uiKit },
          ],
        },
      ],
    },
    {
      id: "about",
      label: nav("about"),
      href: "/about",
      match: ["/about", "/gallery", "/technologies", "/media-kit", "/links"],
      columns: [
        {
          id: "me",
          title: nav("about"),
          href: "/about",
          card: photo("/menu/about.webp"),
          links: [
            { label: t("experience"), href: "/about#experience" },
            { label: t("education"), href: "/about#education" },
            { label: t("certificates"), href: "/about#certificates" },
            { label: nav("resume"), href: getResumeHref(locale) },
          ],
        },
        {
          id: "people",
          title: t("people"),
          href: "/about/volunteer-community",
          card: photo("/menu/community.webp"),
          links: [
            { label: nav("references"), href: "/about/references" },
            { label: nav("volunteerCommunity"), href: "/about/volunteer-community" },
            { label: nav("mediaKit"), href: "/media-kit" },
          ],
        },
        {
          id: "more",
          title: nav("gallery"),
          href: "/gallery",
          card: photo("/menu/gallery.webp"),
          links: [
            { label: nav("gallery"), href: "/gallery" },
            { label: nav("technologies"), href: "/technologies" },
            { label: nav("links"), href: "/links" },
          ],
        },
      ],
    },
    {
      id: "accounts",
      label: t("accounts"),
      href: "/links",
      match: [],
      columns: [
        {
          id: "follow",
          title: t("follow"),
          href: TRACKED_SOCIAL_HREFS.youtube,
          card: photo("/menu/follow.webp"),
          links: socials("youtube", "instagram", "tiktok", "x", "linkedin"),
        },
        {
          id: "code",
          title: t("codeAndWriting"),
          href: TRACKED_SOCIAL_HREFS.github,
          card: photo("/menu/code.webp"),
          links: socials("github", "newsletter", "medium", "behance", "buy-me-a-coffee", "email"),
        },
      ],
    },
  ];
}
