/**
 * How each project is staged on its dithered background. Every shot is a real
 * screenshot; backgrounds come from scripts/build-pixel-art.py.
 */
export type ProjectVisual = {
  /**
   * window: one browser shot. phones: app screens. extension: logo and popup.
   * picture: an image that is not a page. video: a YouTube cover.
   */
  layout: "window" | "window-phone" | "windows" | "phones" | "extension" | "picture" | "video";
  shots: string[];
  /** Extension only: logo from its repository. */
  logo?: string;
  /** Extension and picture: the image's own ratio. */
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
  "copy-any-ui": {
    layout: "windows",
    shots: [shot("copy-any-ui-restaurant"), shot("copy-any-ui-law")],
  },
  "life-mentor-agent": { layout: "window", shots: [shot("life-mentor-agent")] },
  "brand-anything": { layout: "picture", shots: [shot("brand-anything")], ratio: "1598 / 1026" },
  "landing-kit": {
    layout: "window-phone",
    shots: [shot("landing-kit"), shot("landing-kit-admin")],
  },
  yayvio: { layout: "window", shots: [shot("yayvio")] },
  "commit-kingdom-tracker": {
    layout: "picture",
    shots: [shot("commit-kingdom-tracker")],
    ratio: "16 / 9",
  },
  "better-payment": { layout: "window", shots: [shot("better-payment")] },
  "drape-ui": { layout: "window", shots: [shot("drape-ui")] },
  "drape-switcher": { layout: "window", shots: [shot("drape-switcher")] },
  "drape-image": { layout: "window", shots: [shot("drape-image")] },
  "opus-vs-astra": { layout: "video", shots: [shot("video-opus-vs-astra")] },
  "what-is-an-api": { layout: "video", shots: [shot("video-what-is-an-api")] },
  "supabase-youtube": { layout: "video", shots: [shot("video-supabase-youtube")] },
  "cloudflare-video-demo": { layout: "video", shots: [shot("video-cloudflare-video-demo")] },
  "sunucu-nedir": { layout: "video", shots: [shot("video-sunucu-nedir")] },
  "tek-sunucuda-kac-proje": { layout: "video", shots: [shot("video-tek-sunucuda-kac-proje")] },
  "cicd-video-demo": { layout: "video", shots: [shot("video-cicd-video-demo")] },
  "supabase-notlar": { layout: "video", shots: [shot("video-supabase-notlar")] },
  "frontend-testing": { layout: "video", shots: [shot("video-frontend-testing")] },
  "edit-flow": { layout: "video", shots: [shot("video-edit-flow")] },
};

export function getPixelBackground(name: string) {
  return `/projects/pixels/${name}.png`;
}
