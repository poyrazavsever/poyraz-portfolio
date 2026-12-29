export const NAV_ICONS: Record<string, string> = {
  about: "lucide:user-round",
  blog: "lucide:pen-line",
  projects: "lucide:layers",
  gallery: "lucide:images",
  contact: "lucide:mail",
};

export const NAV_LINKS = [
  { id: "about", label: "Hakkımda", href: "/about" },
  { id: "blog", label: "Blog", href: "/blog" },
  { id: "projects", label: "Projeler", href: "/projects" },
  { id: "gallery", label: "Galeri", href: "/gallery" },
  { id: "contact", label: "İletişim", href: "/contact" },
] as const;

export const TRACKED_SOCIAL_HREFS = {
  linkedin: "https://www.linkedin.com/in/poyrazavsever/",
  github: "https://github.com/poyrazavsever",
  instagram: "https://instagram.com/poyraz_avsever",
  youtube: "https://youtube.com/@poyrazavsever",
  newsletter: "https://yazilimadair.substack.com",
  tiktok: "https://www.tiktok.com/@poyrazavsever",
  medium: "https://medium.com/@poyrazavsever",
  x: "https://x.com/poyrazavsever",
  behance: "https://behance.net/poyrazavsever",
  buyMeACoffee: "https://buymeacoffee.com/poyrazavsever",
} as const;

export const TRACKED_EXTERNAL_HREFS = {
  uiKit: "https://drapeui.com",
  drapeSwitcher: "https://switcher.drapeui.com",
  drapeImage: "https://image.drapeui.com",
  copyAnyUi: "https://www.npmjs.com/package/copy-any-ui",
  betterPayment: "https://better-payment.czaylabs.com",
  weeksJs: "https://js.poyrazavsever.com",
  cvTr: "/tr/resume.pdf",
  cvEn: "/en/resume.pdf",
  npmProfile: "https://www.npmjs.com/~poyrazavsever",
  targiz: "https://targiz.com",
  ostim: "https://ostim.org.tr",
  ostimEmployment: "https://ostimistihdam.com",
  ostimForeignTrade: "https://ostimdisticaret.net",
  arcForeignTrade: "https://arcforeigntrade.com",
  mockupFactory: "https://mockup-factory-mu.vercel.app/",
  ohhike: "https://www.ohhike.com",
  neta: "https://www.takeneta.com",
  commitKingdom: "https://commitkingdom.com",
  shortcutInjector: "https://github.com/poyrazavsever/shortcut-injector",
  tabAudioRelay: "https://github.com/poyrazavsever/tab-audio-relay",
  hsdFigma: "https://www.figma.com/community/file/1613511833232376739",
  restaurantMenuFigma:
    "https://www.figma.com/community/file/1613577450975840169/restaurant-menu-ui-design",
} as const;

export function getTrackedNpmPackageHref(_name: string, fallback: string) {
  return fallback;
}

export const SOCIAL_LINKS = [
  {
    id: "email",
    label: "E-posta",
    href: "mailto:poyrazavsever@gmail.com",
    icon: "mdi:email",
  },
  {
    id: "linkedin",
    label: "LinkedIn",
    href: TRACKED_SOCIAL_HREFS.linkedin,
    icon: "mdi:linkedin",
  },
  {
    id: "github",
    label: "GitHub",
    href: TRACKED_SOCIAL_HREFS.github,
    icon: "mdi:github",
  },
  {
    id: "instagram",
    label: "Instagram",
    href: TRACKED_SOCIAL_HREFS.instagram,
    icon: "mdi:instagram",
  },
  {
    id: "youtube",
    label: "YouTube",
    href: TRACKED_SOCIAL_HREFS.youtube,
    icon: "mdi:youtube",
  },
  {
    id: "newsletter",
    label: "Yazılıma Dair",
    href: TRACKED_SOCIAL_HREFS.newsletter,
    icon: "simple-icons:substack",
  },
  {
    id: "tiktok",
    label: "TikTok",
    href: TRACKED_SOCIAL_HREFS.tiktok,
    icon: "ri:tiktok-fill",
  },
  {
    id: "medium",
    label: "Medium",
    href: TRACKED_SOCIAL_HREFS.medium,
    icon: "mdi:medium",
  },
  {
    id: "x",
    label: "X",
    href: TRACKED_SOCIAL_HREFS.x,
    icon: "ri:twitter-x-fill",
  },
  {
    id: "behance",
    label: "Behance",
    href: TRACKED_SOCIAL_HREFS.behance,
    icon: "mdi:behance",
  },
  {
    id: "buy-me-a-coffee",
    label: "Bana kahve ısmarla",
    href: TRACKED_SOCIAL_HREFS.buyMeACoffee,
    icon: "mdi:coffee",
  },
] as const;

export const NAV_DROPDOWN_GROUPS = [
  {
    id: "others",
    label: "Diğerleri",
    icon: "mdi:dots-horizontal",
    insertAfter: "gallery",
    items: [
      {
        id: "agenda",
        label: "Haftalık Gündem",
        href: "/agenda",
        icon: "mdi:newspaper-variant-outline",
        external: false,
        keywords: ["gündem", "agenda", "newsletter", "haftalık", "weekly", "haber"],
      },
      {
        id: "animationResources",
        label: "Animasyon Kaynakları",
        href: "/animation-sources",
        icon: "mdi:motion-play-outline",
        external: false,
        keywords: ["animasyon", "animation", "kaynak", "resource", "motion"],
      },
      {
        id: "technologies",
        label: "Teknolojiler",
        href: "/technologies",
        icon: "mdi:layers-triple-outline",
        external: false,
        keywords: [
          "teknolojiler",
          "technologies",
          "tech stack",
          "araçlar",
          "tools",
          "skills",
        ],
      },
    ],
  },
] as const;

/** Opens the channel with the subscribe prompt. */
export const YOUTUBE_SUBSCRIBE_HREF =
  "https://www.youtube.com/@poyrazavsever?sub_confirmation=1";

export const TOP_ICON_LINKS = [
  {
    id: "ui-kit",
    label: "Drape UI",
    href: TRACKED_EXTERNAL_HREFS.uiKit,
    icon: "mdi:palette-swatch-outline",
    external: true,
  },
  {
    id: "52-weeks-js",
    label: "52 Weeks of JS",
    href: TRACKED_EXTERNAL_HREFS.weeksJs,
    icon: "mdi:code-json",
    external: true,
  },
  {
    id: "rss",
    label: "RSS",
    href: "/rss.xml",
    icon: "mdi:rss",
    external: false,
  },
  {
    id: "cv",
    label: "Özgeçmiş",
    href: "/resume.pdf",
    icon: "mdi:file-account-outline",
    external: false,
  },
] as const;

export function getResumeHref(locale: string) {
  return locale === "en"
    ? TRACKED_EXTERNAL_HREFS.cvEn
    : TRACKED_EXTERNAL_HREFS.cvTr;
}

export type LinkDirectoryCategory = "navigation" | "social" | "resources";

export type LinkDirectoryItem = {
  id: string;
  label: string;
  href: string;
  icon: string;
  external: boolean;
  category: LinkDirectoryCategory;
  keywords: string[];
};

export const LINK_DIRECTORY_CATEGORIES: ReadonlyArray<{
  id: LinkDirectoryCategory;
  label: string;
}> = [
  { id: "navigation", label: "Sayfalar" },
  { id: "social", label: "Sosyal" },
  { id: "resources", label: "Kaynaklar" },
];

const STATIC_PAGE_LINKS = [
  {
    id: "home",
    label: "Ana Sayfa",
    href: "/",
    icon: "lucide:house",
    keywords: ["ana sayfa", "home", "portfolio"],
  },
  ...NAV_LINKS.map((item) => ({
    ...item,
    icon: NAV_ICONS[item.id],
    keywords: [item.label, item.href, "sayfa", "navigasyon", "internal"],
  })),
  ...NAV_DROPDOWN_GROUPS.flatMap((group) =>
    group.items.map((item) => ({
      id: item.id,
      label: item.label,
      href: item.href,
      icon: item.icon,
      keywords: [...item.keywords],
    })),
  ),
  {
    id: "references",
    label: "Referanslar",
    href: "/about#references",
    icon: "mdi:comment-quote-outline",
    keywords: ["referans", "references", "testimonial", "yorum"],
  },
  {
    id: "volunteerCommunity",
    label: "Gönüllülük ve Topluluk",
    href: "/about#volunteer-community",
    icon: "mdi:account-group-outline",
    keywords: ["gönüllülük", "topluluk", "volunteer", "community"],
  },
  {
    id: "mediaKit",
    label: "Medya Kiti",
    href: "/media-kit",
    icon: "mdi:chart-box-outline",
    keywords: ["medya kiti", "media kit", "sponsor", "iş birliği"],
  },
  {
    id: "links",
    label: "Bağlantılar",
    href: "/links",
    icon: "mdi:link-variant",
    keywords: ["bağlantılar", "links", "link in bio"],
  },
] as const;

export const LINK_DIRECTORY: LinkDirectoryItem[] = [
  ...STATIC_PAGE_LINKS.map((item) => ({
    id: item.id,
    label: item.label,
    href: item.href,
    icon: item.icon,
    external: false,
    category: "navigation" as const,
    keywords: [...item.keywords],
  })),
  ...SOCIAL_LINKS.map((item) => ({
    id: item.id,
    label: item.label,
    href: item.href,
    icon: item.icon,
    external: true,
    category: "social" as const,
    keywords: [item.label, item.href, "sosyal", "profile", "platform"],
  })),
  ...TOP_ICON_LINKS.map((item) => ({
    id: item.id,
    label: item.label,
    href: item.href,
    icon: item.icon,
    external: item.external,
    category: "resources" as const,
    keywords: [item.label, item.href, "kaynak", "resource", "quick"],
  })),
  {
    id: "llms",
    label: "llms.txt",
    href: "/llms.txt",
    icon: "mdi:robot-outline",
    external: true,
    category: "resources" as const,
    keywords: ["llms.txt", "llm", "ai", "yapay zekâ", "kaynak"],
  },
];
