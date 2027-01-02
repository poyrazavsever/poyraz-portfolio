import {
  DESIGNS,
  EXTENSIONS,
  FREELANCE_PROJECTS,
  MY_AKADEMI_PROJECTS,
  PRODUCTS,
  WORK_PROJECTS,
  type ProjectItem,
} from "@/data/projects";
import { DRAPE_PROJECTS, OPEN_SOURCE_PROJECTS, VIDEO_PROJECTS } from "@/data/open-source-projects";

export type ProjectFolderSlug =
  | "work"
  | "products"
  | "open-source"
  | "drape"
  | "freelance"
  | "extensions"
  | "youtube"
  | "designs"
  | "my-akademi";

export type ProjectFolder = {
  slug: ProjectFolderSlug;
  icon: string;
  title: {
    tr: string;
    en: string;
  };
  description: {
    tr: string;
    en: string;
  };
  items: ProjectItem[];
};

export const PROJECT_FOLDERS: ProjectFolder[] = [
  {
    slug: "work",
    icon: "mdi:briefcase-outline",
    title: {
      tr: "İş Projeleri",
      en: "Work Projects",
    },
    description: {
      tr: "Omedya'da ekiple birlikte geliştirdiğimiz OSTİM portalları.",
      en: "OSTİM portals we built as a team at Omedya.",
    },
    items: WORK_PROJECTS,
  },
  {
    slug: "products",
    icon: "mdi:rocket-launch-outline",
    title: {
      tr: "Ürünler",
      en: "Products",
    },
    description: {
      tr: "Tek başıma ve ekiplerle geliştirdiğim ürünler. Bazıları açık kaynak, bazılarını kendi sunucuna kurabiliyorsun.",
      en: "Products I built alone and with teams. Some are open source, some you can host yourself.",
    },
    items: PRODUCTS,
  },
  {
    slug: "open-source",
    icon: "mdi:source-branch",
    title: {
      tr: "Açık Kaynak",
      en: "Open Source",
    },
    description: {
      tr: "Kodunu herkese açtığım araçlar ve katkı verdiğim projeler.",
      en: "Tools whose code I share openly, and projects I contribute to.",
    },
    items: OPEN_SOURCE_PROJECTS,
  },
  {
    slug: "drape",
    icon: "mdi:palette-swatch-outline",
    title: {
      tr: "Drape",
      en: "Drape",
    },
    description: {
      tr: "React için hazırladığım arayüz paketleri. Poyraz UI, Reactive Switcher ve Reactive Image artık Drape adıyla devam ediyor.",
      en: "My interface packages for React. Poyraz UI, Reactive Switcher and Reactive Image now continue under the Drape name.",
    },
    items: DRAPE_PROJECTS,
  },
  {
    slug: "freelance",
    icon: "mdi:handshake-outline",
    title: {
      tr: "Freelance",
      en: "Freelance",
    },
    description: {
      tr: "İşletmeler için tasarlayıp geliştirdiğim, içeriğini kendilerinin güncelleyebildiği web siteleri.",
      en: "Websites I designed and built for businesses, with content they can update themselves.",
    },
    items: FREELANCE_PROJECTS,
  },
  {
    slug: "extensions",
    icon: "mdi:puzzle-outline",
    title: {
      tr: "Extension'lar",
      en: "Extensions",
    },
    description: {
      tr: "Tarayıcı eklentileri ve tarayıcıda çalışan küçük araçlar.",
      en: "Browser extensions and small tools that run in the browser.",
    },
    items: EXTENSIONS,
  },
  {
    slug: "youtube",
    icon: "mdi:youtube",
    title: {
      tr: "YouTube Projeleri",
      en: "YouTube Projects",
    },
    description: {
      tr: "YouTube videolarım için hazırladığım demo ve test projeleri. Videoyu izleyip kodu kendin deneyebilirsin.",
      en: "Demo and test projects I built for my YouTube videos. Watch the video, then try the code yourself.",
    },
    items: VIDEO_PROJECTS,
  },
  {
    slug: "designs",
    icon: "mdi:palette-outline",
    title: {
      tr: "Tasarımlar",
      en: "Designs",
    },
    description: {
      tr: "Figma üzerinde hazırladığım arayüz tasarımları ve topluluk şablonları.",
      en: "Interface designs and community templates I created in Figma.",
    },
    items: DESIGNS,
  },
  {
    slug: "my-akademi",
    icon: "mdi:school-outline",
    title: {
      tr: "M&Y Akademi",
      en: "M&Y Academy",
    },
    description: {
      tr: "Dahil olduğum M&Y Yazılım Eğitim Akademi bootcamp'inde geliştirdiğim projeler.",
      en: "Projects I built during the M&Y Software Academy bootcamp I'm part of.",
    },
    items: MY_AKADEMI_PROJECTS,
  },
];

export const PROJECT_FOLDER_SLUGS = PROJECT_FOLDERS.map(
  (folder) => folder.slug,
);

export const ALL_PROJECTS: ProjectItem[] = PROJECT_FOLDERS.flatMap(
  (folder) => folder.items,
);

export function getProjectFolder(slug: string) {
  return PROJECT_FOLDERS.find((folder) => folder.slug === slug);
}

export function getProjectFolderPath(slug: ProjectFolderSlug) {
  return `/projects/folders/${slug}`;
}
