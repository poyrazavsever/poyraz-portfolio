import { TRACKED_EXTERNAL_HREFS } from "@/lib/links";

export type AnnouncementItem = {
  id: string;
  text: {
    tr: string;
    en: string;
  };
  /** Second half of the line, hidden on phones. */
  detail?: {
    tr: string;
    en: string;
  };
  icon?: string;
  actionLabel: {
    tr: string;
    en: string;
  };
  actionHref: string;
};

export const ENABLE_NEKO_FOLLOWER = true;

export const ANNOUNCEMENT_ITEMS: AnnouncementItem[] = [
  {
    id: "main-announcement",
    text: {
      tr: "Yeni projem Commit Kingdom yayında.",
      en: "My new project Commit Kingdom is live.",
    },
    detail: {
      tr: "Yazdığın kod krallığını büyütüyor.",
      en: "The code you write grows your kingdom.",
    },
    icon: "/projects/shots/commit-kingdom-icon.webp",
    actionLabel: {
      tr: "İncele",
      en: "Explore",
    },
    actionHref: TRACKED_EXTERNAL_HREFS.commitKingdom,
  },
];
