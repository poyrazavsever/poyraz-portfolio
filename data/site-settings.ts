import { TRACKED_EXTERNAL_HREFS } from "@/lib/links";

export type AnnouncementItem = {
  id: string;
  text: {
    tr: string;
    en: string;
  };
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
      tr: 'Yeni Projem "Commit Kingdom" Yayında!',
      en: 'My New Project "Commit Kingdom" is Live!',
    },
    actionLabel: {
      tr: "İncele ->",
      en: "Explore ->",
    },
    actionHref: TRACKED_EXTERNAL_HREFS.commitKingdom,
  },
];
