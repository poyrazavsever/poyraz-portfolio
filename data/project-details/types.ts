/** Turkish text first, English second. */
export type Text = readonly [tr: string, en: string];

export type ProjectTimelineEntry = { date: string; text: Text };

/** Commit dates and known gaps, shared by short detail pages and full case studies. */
export type ProjectHistory = {
  /** First and last commit, as YYYY-MM-DD. `end` is left out while work goes on. */
  start?: string;
  end?: string;
  timeline?: ProjectTimelineEntry[];
  /** What the project does not do today. */
  limits?: Text[];
};

/**
 * A detail page for a project without a full case study. Title, links, image,
 * summary and stack come from the project list, so they are written only once.
 */
export type ProjectDetail = ProjectHistory & {
  /** Id in the project lists. */
  id: string;
  slug?: string;
  category: string;
  /** Platform for structured data. */
  platform?: string;
  languages?: string[];
  license?: string;
  technologies?: string[];
  role: Text;
  team: Text;
  context: Text;
  overview: Text[];
  decisions: Array<{ title: Text; text: Text }>;
  /** File name in public/projects/case-studies/<slug>, size and caption. */
  shots?: Array<{
    file: string;
    size: readonly [number, number];
    caption: Text;
    frame?: "browser" | "phone" | "plain";
  }>;
  source: Text;
};

export const WIDE = [1440, 900] as const;
export const PHONE = [780, 1688] as const;

export const SOLO: Text = ["Tek başıma", "Solo project"];
export const MIT: Text = [
  "Kodun tamamı GitHub'da, MIT lisansıyla açık.",
  "All of the code is on GitHub under the MIT licence.",
];
export const OPEN: Text = [
  "Kodun tamamı GitHub'da herkese açık.",
  "All of the code is public on GitHub.",
];
export const VIDEO_TEAM: Text = ["Tek başıma, YouTube videosu için", "Solo, for a YouTube video"];
