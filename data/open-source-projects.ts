import { TRACKED_EXTERNAL_HREFS } from "@/lib/links";
import type { ProjectItem } from "@/data/projects";

const shot = (name: string) => `/projects/shots/${name}.webp`;
const github = (name: string) =>
  `https://github.com/${name.includes("/") ? name : `poyrazavsever/${name}`}`;
const video = (id: string) => `https://youtu.be/${id}`;

export const OPEN_SOURCE_PROJECTS: ProjectItem[] = [
  {
    id: "copy-any-ui",
    title: "Copy Any UI",
    badge: "Rust",
    image: shot("copy-any-ui-law"),
    technologies: ["Rust", "npm", "React", "Next.js", "Tailwind CSS", "shadcn/ui"],
    description: {
      tr: "Beğendiğin tasarımı tek komutla projene kopyalar. 400'den fazla hazır blok ve 90 tema var. Blok Next.js'e doğrudan giriyor, diğer framework'lerde kodlama ajanın yeniden yazıyor.",
      en: "Copies a design you like into your project with one command. It has over 400 ready blocks and 90 themes. Blocks drop straight into Next.js; in other frameworks your coding agent rebuilds them.",
    },
    architecture: {
      tr: "Rust ile yazılmış tek bir komut satırı programı. Projedeki UI kitini kendisi buluyor, temayı o kitin kendi değişkenlerine yazıyor, kontrastı kontrol ediyor ve yaptığı değişikliği geri alabiliyor.",
      en: "A single command-line program written in Rust. It finds the UI kit in the project, writes the theme into that kit's own variables, checks contrast and can undo what it changed.",
    },
    href: TRACKED_EXTERNAL_HREFS.copyAnyUi,
    repo: github("copy-any-ui"),
    caseStudySlug: "copy-any-ui",
  },
  {
    id: "life-mentor-agent",
    caseStudySlug: "mentor-agent",
    shortPage: true,
    title: "Mentor Agent",
    badge: { tr: "Eski adı Life Mentor Agent", en: "Formerly Life Mentor Agent" },
    image: shot("life-mentor-agent"),
    technologies: ["TypeScript", "Node.js", "MCP", "Markdown", "Docker"],
    description: {
      tr: "Hayatını hatırlayan, kendi bilgisayarında çalışan bir yapay zekâ mentoru. Notların düz Markdown dosyaları olarak sende kalıyor. Claude ve Codex gibi araçlar aynı hafızaya MCP ile bağlanıyor.",
      en: "A self-hosted AI mentor that remembers your life. Your notes stay with you as plain Markdown files, and tools such as Claude and Codex reach the same memory over MCP.",
    },
    architecture: {
      tr: "Ortak çekirdek arama, yazma, izin ve kayıt işlerini yürütüyor. MCP sunucusu, REST API, komut satırı ve piksel kütüphane arayüzü bu çekirdeği kullanıyor. Her yazma işlemi önizlenebiliyor ve kayda geçiyor.",
      en: "A shared core handles search, writes, permissions and the audit log. The MCP server, REST API, CLI and pixel library interface all use it. Every write can be previewed and is logged.",
    },
    href: "https://poyrazavsever.github.io/mentor-agent/",
    repo: github("mentor-agent"),
  },
  {
    id: "brand-anything",
    caseStudySlug: "brand-anything",
    shortPage: true,
    title: "Brand Anything",
    badge: "Alpha",
    image: shot("brand-anything"),
    technologies: ["Next.js", "TypeScript", "Higgsfield", "Claude Code"],
    description: {
      tr: "Kısa bir brief'ten marka kiti çıkarır: logo, renkler, yazı tipi, baskı dosyaları, ürün görselleri ve marka kitabı. Brief'i sen de doldurabilirsin, kodlama ajanın da.",
      en: "Turns a short brief into a brand kit: logo, colours, type, print files, product mockups and a brand book. You can answer the brief yourself or let your coding agent do it.",
    },
    architecture: {
      tr: "Baskı dosyaları, dijital dosyalar ve marka kitabı kodla çiziliyor, ücretsiz. Logo ve ürün görselleri ücretli görsel modeliyle üretiliyor. Fiyat önce gösteriliyor, onay gelmeden harcama yapılmıyor.",
      en: "Print files, digital files and the brand book are drawn by code and cost nothing. Logos and mockups use a paid image model: the price is shown first and nothing is spent without approval.",
    },
    href: github("brand-anything"),
  },
  {
    id: "landing-kit",
    caseStudySlug: "landing-kit",
    shortPage: true,
    title: "Landing Kit",
    image: shot("landing-kit"),
    technologies: ["Express.js", "SQLite", "React", "Vite", "Docker"],
    description: {
      tr: "Statik bir landing sayfasını, işletme sahibinin telefonundan güncelleyebildiği bir siteye çevirir. Menü, fiyat, kampanya ve çalışma saatleri panelden değişiyor, iletişim formu da çalışıyor.",
      en: "Turns a static landing page into a site the business owner can update from a phone. Menu, prices, campaigns and opening hours change from a panel, and the contact form works too.",
    },
    architecture: {
      tr: "Tek sunucu birden fazla müşteriye hizmet veriyor. Sayfaya eklenen yaklaşık 5 KB'lık script içeriği API'den çekiyor. API'ye ulaşılamazsa sayfadaki statik içerik olduğu gibi kalıyor.",
      en: "One server hosts several clients. A script of about 5 KB on the page loads content from the API, and the static content stays in place if the API can't be reached.",
    },
    href: github("landing-kit"),
  },
  {
    id: "yayvio",
    caseStudySlug: "yayvio",
    shortPage: true,
    title: "Yayvio",
    image: shot("yayvio"),
    technologies: ["React", "TypeScript", "Hono", "SQLite", "Docker"],
    description: {
      tr: "İçerik üreticileri için kendi sunucunda çalışan bir takip uygulaması. İçerik takvimi, sponsor anlaşmaları ve ödemeler tek yerde duruyor.",
      en: "A self-hosted workspace for content creators that keeps the content calendar, sponsorship deals and payments in one place.",
    },
    architecture: {
      tr: "React arayüzü ve Hono API'si tek Docker imajında çalışıyor. Veriler imajdan ayrı bir volume'daki SQLite dosyasında tutuluyor.",
      en: "The React interface and Hono API run in a single Docker image. Data lives in an SQLite file on a volume separate from the image.",
    },
    href: github("ccreator-space/Yayvio"),
  },
  {
    id: "commit-kingdom-tracker",
    caseStudySlug: "commit-kingdom-tracker",
    shortPage: true,
    title: "Commit Kingdom Tracker",
    image: shot("commit-kingdom-tracker"),
    technologies: ["Go", "Electron", "VS Code", "JetBrains"],
    description: {
      tr: "Commit Kingdom'ın açık kaynak kod takipçisi. Ne zaman, hangi dilde ve kaç satır yazdığını sayar. Kodun, dosya adların ve proje adların bilgisayarından çıkmaz.",
      en: "The open source coding tracker behind Commit Kingdom. It counts when you code, in which language and how many lines. Your code, file names and project names never leave your computer.",
    },
    architecture: {
      tr: "Editör eklentileri ve masaüstü uygulaması ortak bir komut satırı aracını kullanıyor. Projeler sunucuya yalnızca geri çevrilemeyen bir özet olarak gidiyor.",
      en: "Editor plugins and the desktop app share one command-line tool. Projects reach the server only as a one-way hash.",
    },
    href: github("commit-kingdom-tracker"),
  },
  {
    id: "better-payment",
    caseStudySlug: "better-payment",
    shortPage: true,
    title: "Better Payment",
    badge: { tr: "Katkıcı", en: "Contributor" },
    image: shot("better-payment"),
    technologies: ["TypeScript", "Node.js"],
    description: {
      tr: "Türkiye'deki ödeme sağlayıcıları ve bankalar için tek bir API. iyzico, PayTR, Parampos ve Sipay gibi servislerle aynı kodla çalışıyor. Projeye katkı veriyorum.",
      en: "One API for Turkish payment providers and banks. The same code works with iyzico, PayTR, Parampos, Sipay and others. I'm a contributor.",
    },
    architecture: {
      tr: "Her sağlayıcı aynı tip güvenli arayüzü uyguluyor. Çalışma zamanında başka bir pakete bağımlı değil.",
      en: "Every provider implements the same type-safe interface, with no runtime dependencies.",
    },
    href: TRACKED_EXTERNAL_HREFS.betterPayment,
    repo: github("czaydev/better-payment"),
  },
];

export const DRAPE_PROJECTS: ProjectItem[] = [
  {
    id: "drape-ui",
    caseStudySlug: "drape-ui",
    shortPage: true,
    title: "Drape UI",
    badge: { tr: "Eski adı Poyraz UI", en: "Formerly Poyraz UI" },
    image: shot("drape-ui"),
    technologies: ["React", "TypeScript", "Tailwind CSS", "shadcn/ui"],
    description: {
      tr: "Tailwind CSS v4 için React bileşenleri. Paketi npm'den kurabilir ya da bileşenlerin kaynağını kendi projene alabilirsin. Bu site de Drape UI kullanıyor.",
      en: "React components for Tailwind CSS v4. Install the package from npm or bring the component source into your own project. This site uses Drape UI too.",
    },
    architecture: {
      tr: "Bileşenler atom, molekül ve organizma olarak ayrı import yollarından geliyor. Renkler ve temalar tek bir CSS ön ayarında duruyor. Kaynak kod shadcn uyumlu registry ile dağıtılıyor.",
      en: "Components come from separate import paths for atoms, molecules and organisms. Colours and themes live in one CSS preset, and the source ships through a shadcn-compatible registry.",
    },
    href: TRACKED_EXTERNAL_HREFS.uiKit,
    repo: github("drape-ui"),
  },
  {
    id: "drape-switcher",
    caseStudySlug: "drape-switcher",
    shortPage: true,
    title: "Drape Switcher",
    badge: { tr: "Eski adı Reactive Switcher", en: "Formerly Reactive Switcher" },
    image: shot("drape-switcher"),
    technologies: ["React", "TypeScript", "CSS"],
    description: {
      tr: "React uygulamaları için tema değiştirici. Açık, koyu ve kendi tanımladığın temalarla çalışıyor, seçimi hatırlıyor ve sistem ayarını takip edebiliyor.",
      en: "A theme switcher for React apps. It works with light, dark and custom themes, remembers the choice and can follow the system setting.",
    },
    architecture: {
      tr: "Provider seçilen temanın renklerini CSS değişkenlerine yazıyor. Hazır düğmeler yerine useTheme ile kendi kontrolünü de yapabiliyorsun.",
      en: "The provider writes the active theme's colours to CSS variables. You can use the ready controls or build your own with useTheme.",
    },
    href: TRACKED_EXTERNAL_HREFS.drapeSwitcher,
    repo: github("drape-switcher"),
  },
  {
    id: "drape-image",
    caseStudySlug: "drape-image",
    shortPage: true,
    title: "Drape Image",
    badge: { tr: "Eski adı Reactive Image", en: "Formerly Reactive Image" },
    image: shot("drape-image"),
    technologies: ["React", "TypeScript", "CSS"],
    description: {
      tr: "React için etkileşimli görsel bileşeni. Yakınlaştırma, eğilme, büyütme ve kaydırmaya bağlı hareket gibi on farklı davranışı var.",
      en: "An interactive image component for React with ten variants, including zoom, tilt, lightbox and scroll-driven motion.",
    },
    architecture: {
      tr: "Tek bir bileşen var, davranışı variant özelliği seçiyor. Her variant'ın ayarları TypeScript tipleriyle geliyor.",
      en: "There is one component, and the variant prop picks its behaviour. Each variant's options are typed.",
    },
    href: TRACKED_EXTERNAL_HREFS.drapeImage,
    repo: github("drape-image"),
  },
];

/** Demo projects built for videos: the main link is the video, the repo sits next to it. */
export const VIDEO_PROJECTS: ProjectItem[] = [
  {
    id: "opus-vs-astra",
    caseStudySlug: "opus-vs-astra",
    shortPage: true,
    title: "Opus 5.6 vs Astra 6.3",
    image: shot("video-opus-vs-astra"),
    technologies: ["Claude Opus 5.6", "Astra 6.3", "Higgsfield"],
    description: {
      tr: "İki modele aynı görseli ve aynı promptları verip aynı markayı kurdurdum: 3D otomat, tanıtım sitesi, tarayıcı oyunu, afiş ve reklam filmi. Kör puanlamada Opus 39, Astra 26 aldı.",
      en: "I gave two models the same image and prompts and had both build the same brand: a 3D vending machine, a website, a browser game, posters and an ad. In blind scoring Opus got 39 and Astra 26.",
    },
    architecture: {
      tr: "Promptların tamamı, iki modelin ilk ve düzeltilmiş işleri ve sonuç tabloları repoda.",
      en: "The repository holds every prompt, both models' first and revised work, and the result tables.",
    },
    href: video("xXm8-B_iJIo"),
    repo: github("opus-5-6-vs-astra-6-3"),
  },
  {
    id: "what-is-an-api",
    caseStudySlug: "what-is-an-api",
    shortPage: true,
    title: "What is an API?",
    image: shot("video-what-is-an-api"),
    technologies: ["React", "Node.js", "Express.js"],
    description: {
      tr: "API'nin ne olduğunu gösteren demo. Bir istek gönderiyorsun, tarayıcıda ve sunucuda ne olduğunu adım adım ekranda görüyorsun.",
      en: "A demo that shows what an API is. You send a request and watch, step by step, what happens in the browser and on the server.",
    },
    architecture: {
      tr: "React arayüzü Express sunucusuna istek atıyor. İki taraf da kendi kaydını tutuyor, veriler sahte veri dosyasından geliyor.",
      en: "A React interface calls an Express server. Both sides keep their own log, and the data comes from a mock file.",
    },
    href: video("b3SL2S1zYwU"),
    repo: github("what-is-an-api"),
  },
  {
    id: "supabase-youtube",
    caseStudySlug: "supabase-youtube",
    shortPage: true,
    title: "Supabase YouTube",
    image: shot("video-supabase-youtube"),
    technologies: ["Next.js", "Supabase", "TypeScript", "Tailwind CSS"],
    description: {
      tr: "Backend yazmadan yapılan bir görev uygulaması. Kayıt, giriş, görev ekleme ve görsel yükleme Supabase ile çalışıyor.",
      en: "A task app built without writing a backend. Sign-up, login, adding tasks and image uploads all run on Supabase.",
    },
    architecture: {
      tr: "Next.js doğrudan Supabase'e bağlanıyor. Satır bazlı güvenlik kuralları sayesinde herkes yalnızca kendi görevlerini görüyor.",
      en: "Next.js talks to Supabase directly, and row-level security lets each user see only their own tasks.",
    },
    href: video("6H2-TRgBuKo"),
    repo: github("supabase-youtube"),
  },
  {
    id: "cloudflare-video-demo",
    caseStudySlug: "cloudflare-video-demo",
    shortPage: true,
    title: "Cloudflare Video Demo",
    image: shot("video-cloudflare-video-demo"),
    technologies: ["Cloudflare Workers", "JavaScript"],
    description: {
      tr: "Cloudflare Workers'a giriş için küçük bir kaynak rehberi. Arayüzü de API'yi de tek bir Worker sunuyor.",
      en: "A small resource guide for getting started with Cloudflare Workers. One Worker serves both the interface and the API.",
    },
    architecture: {
      tr: "Framework, derleme adımı ve veritabanı yok. Kaynak listesi kodun içinde, arama ve filtreleme tarayıcıda yapılıyor.",
      en: "No framework, build step or database. The resource list is in the code, and search and filtering happen in the browser.",
    },
    href: video("3obHnu-AiNw"),
    repo: github("cloudflare-video-demo"),
  },
  {
    id: "sunucu-nedir",
    caseStudySlug: "sunucu-nedir",
    shortPage: true,
    title: { tr: "Sunucu Nedir?", en: "What Is a Server?" },
    image: shot("video-sunucu-nedir"),
    technologies: ["Python", "SQLite", "Docker", "Caddy"],
    description: {
      tr: "Sunucunun ne işe yaradığını gösteren ortak sayaç. Bir telefonda artırdığın sayıyı başka bir telefonda da görüyorsun.",
      en: "A shared counter that shows what a server does. Raise the number on one phone and it shows up on another.",
    },
    architecture: {
      tr: "Sayıyı Python uygulaması SQLite'ta saklıyor. Kendi sunucuna Docker Compose ile kuruluyor, HTTPS sertifikasını Caddy alıyor.",
      en: "A Python app keeps the number in SQLite. It deploys to your own server with Docker Compose, and Caddy gets the HTTPS certificate.",
    },
    href: video("6OG7UuBVTDg"),
    repo: github("sunucu-nedir"),
  },
  {
    id: "tek-sunucuda-kac-proje",
    caseStudySlug: "tek-sunucuda-kac-proje",
    shortPage: true,
    title: { tr: "Tek Sunucuda Kaç Proje?", en: "How Many Projects on One Server?" },
    image: shot("video-tek-sunucuda-kac-proje"),
    technologies: ["Python", "SQLite", "Linux"],
    description: {
      tr: "Bir sunucunun kaç projeyi kaldırdığını ölçen deney paneli. Beş uygulamayı sırayla açıyor, üzerine sekiz sayaç daha ekleyebiliyorsun.",
      en: "A test panel that measures how many projects one server can carry. It starts five apps one by one, and you can add up to eight more counters on top.",
    },
    architecture: {
      tr: "Her uygulama ayrı bir Python süreci. Panel istekleri bu süreçlere yönlendiriyor ve makinenin RAM, CPU ve disk kullanımını gösteriyor.",
      en: "Each app is its own Python process. The panel routes requests to them and shows the machine's RAM, CPU and disk use.",
    },
    href: video("oKA108DUvFo"),
    repo: github("tek-sunucuda-kac-proje"),
  },
  {
    id: "cicd-video-demo",
    caseStudySlug: "cicd-video-demo",
    shortPage: true,
    title: { tr: "CI/CD Nedir?", en: "What Is CI/CD?" },
    image: shot("video-cicd-video-demo"),
    technologies: ["GitHub Actions", "Vite", "Node.js", "Nginx"],
    description: {
      tr: "Küçük bir indirim hesaplayıcı. Kodu gönderdiğinde GitHub Actions test ediyor, derliyor ve sunucuya yayınlıyor.",
      en: "A small discount calculator. When you push code, GitHub Actions tests it, builds it and publishes it to a server.",
    },
    architecture: {
      tr: "Test ve derleme GitHub'ın makinesinde çalışıyor. Sunucuda yalnızca Nginx ve üretilen dosyalar var.",
      en: "Tests and the build run on GitHub's machine. The server holds only Nginx and the built files.",
    },
    href: video("-o5Ug5X2oT8"),
    repo: github("cicd-video-demo"),
  },
  {
    id: "supabase-notlar",
    caseStudySlug: "supabase-notlar",
    shortPage: true,
    title: { tr: "Supabase Notlar", en: "Supabase Notes" },
    image: shot("video-supabase-notlar"),
    technologies: ["Next.js", "Supabase", "Docker", "Caddy"],
    description: {
      tr: "Kendi sunucuna kurduğun Supabase'e bağlanan küçük bir not uygulaması.",
      en: "A small notes app that connects to a Supabase you host on your own server.",
    },
    architecture: {
      tr: "Uygulama ve Supabase aynı sunucuda Docker ile çalışıyor, dışarıya Caddy üzerinden açılıyor.",
      en: "The app and Supabase run on the same server with Docker, and Caddy exposes them to the internet.",
    },
    href: video("3AxnI6n2Nf0"),
    repo: github("supabase-notlar"),
  },
  {
    id: "frontend-testing",
    caseStudySlug: "frontend-testing",
    shortPage: true,
    title: "Frontend Testing",
    image: shot("video-frontend-testing"),
    technologies: ["Next.js", "Vitest", "React Testing Library", "Playwright"],
    description: {
      tr: "Frontend'de unit, integration ve E2E testlerinin nasıl yazıldığını gösteren örnek proje.",
      en: "A sample project showing how to write unit, integration and E2E tests for a frontend.",
    },
    architecture: {
      tr: "Fonksiyonlar Vitest, bileşenler React Testing Library, kullanıcı akışları Playwright ile test ediliyor.",
      en: "Functions are tested with Vitest, components with React Testing Library and user flows with Playwright.",
    },
    href: video("Uhg-9dFxrdM"),
    repo: github("frontend-testing"),
  },
  {
    id: "edit-flow",
    caseStudySlug: "edit-flow",
    shortPage: true,
    title: "Edit Flow",
    image: shot("video-edit-flow"),
    technologies: ["Claude Code", "HyperFrames", "GSAP", "FFmpeg"],
    description: {
      tr: "Videolarımı editlediğim çalışma alanı. Ham kaydı veriyorum; kesim, altyazı, görseller ve render Claude Code ile ilerliyor.",
      en: "The workspace I edit my videos in. I hand over the raw recording, and Claude Code works through cuts, captions, visuals and the render.",
    },
    architecture: {
      tr: "Sahneler HTML ve GSAP ile yazılıyor, HyperFrames bunları kare kare MP4'e çeviriyor.",
      en: "Scenes are written in HTML and GSAP, and HyperFrames renders them to MP4 frame by frame.",
    },
    href: video("S-p3fKXjobA"),
    repo: github("ccreator-space/edit-flow"),
  },
];
