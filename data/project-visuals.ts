/**
 * How each project is staged on its dithered background. Every shot is a real
 * screenshot; backgrounds come from scripts/build-pixel-art.py.
 */
export type ProjectVisual = {
  /** window: one browser shot. phones: app screens. extension: logo and popup. */
  layout: "window" | "window-phone" | "windows" | "phones" | "extension";
  shots: string[];
  /** Extension only: logo from its repository and the popup's own ratio. */
  logo?: string;
  ratio?: string;
};

const shot = (name: string) => `/projects/shots/${name}.webp`;

export const PROJECT_VISUALS: Record<string, ProjectVisual> = {
  "commit-kingdom": {
    layout: "window-phone",
    shots: [shot("commit-kingdom"), shot("commit-kingdom-app")],
  },
  "tudi-daily": { layout: "window", shots: [shot("tudi-daily")] },
  neta: { layout: "window", shots: [shot("neta")] },
  ohhike: { layout: "window", shots: [shot("ohhike")] },
  "ataturk-chronology": { layout: "window", shots: [shot("ataturk-chronology")] },
  "targiz-app": {
    layout: "phones",
    shots: [shot("targiz-app-2"), shot("targiz-app-1"), shot("targiz-app-3")],
  },
  "ostim-web-portal": { layout: "window", shots: [shot("ostim-web-portal")] },
  "ostim-employment": { layout: "window", shots: [shot("ostim-employment")] },
  "ostim-foreign-trade": { layout: "window", shots: [shot("ostim-foreign-trade")] },
  "bowl-bar": { layout: "windows", shots: [shot("bowl-bar-admin"), shot("bowl-bar")] },
  "arc-foreign-trade": { layout: "window", shots: [shot("arc-foreign-trade")] },
  "shortcut-injector": {
    layout: "extension",
    shots: [shot("shortcut-injector")],
    logo: "/projects/shots/shortcut-injector-logo.png",
    ratio: "1058 / 1188",
  },
  "tab-audio-relay": {
    layout: "extension",
    shots: [shot("tab-audio-relay")],
    logo: "/projects/shots/tab-audio-relay-logo.png",
    ratio: "640 / 980",
  },
  "mockup-factory": { layout: "window", shots: [shot("mockup-factory")] },
  "hsd-website": { layout: "window", shots: [shot("hsd-website")] },
  "restaurant-menu": {
    layout: "phones",
    shots: [shot("restaurant-menu-1"), shot("restaurant-menu-2"), shot("restaurant-menu-3")],
  },
  "my-akademi-portfolio": { layout: "window", shots: [shot("my-akademi-portfolio")] },
};

export function getPixelBackground(name: string) {
  return `/projects/pixels/${name}.png`;
}
