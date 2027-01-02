import type { Metadata } from "next";
import { Geist, Geist_Mono, Plus_Jakarta_Sans } from "next/font/google";
import { notFound } from "next/navigation";
import { NextIntlClientProvider } from "next-intl";
import { getMessages, getTranslations, setRequestLocale } from "next-intl/server";
import { routing } from "@/i18n/routing";
import "../globals.css";

import { AppShell } from "@/components/app-shell";
import { GoogleAnalytics } from "@/components/google-analytics";
import { listAnimationSources } from "@/data/animation-sources";
import { getHomeBlogNews } from "@/data/blog";
import { WebMcp } from "@/components/web-mcp";
import { AGENT_META } from "@/lib/agent/markdown";
import { SITE_URL } from "@/lib/seo";

const geist = Geist({
  subsets: ["latin", "latin-ext"],
  variable: "--font-geist",
});
const geistMono = Geist_Mono({
  subsets: ["latin", "latin-ext"],
  variable: "--font-geist-mono",
  preload: false,
});
const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  display: "optional",
});

/** Applies the stored theme before first paint. */
const THEME_SCRIPT = `try{var t=localStorage.getItem("poyraz-theme");if(t!=="dark"&&t!=="light")t=matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light";document.documentElement.dataset.poyrazTheme=t;document.documentElement.style.colorScheme=t}catch(e){}`;

/** Turns entrances on, and back off if the app never starts. */
const MOTION_SCRIPT = `try{if(!matchMedia("(prefers-reduced-motion: reduce)").matches){document.documentElement.dataset.motion="";setTimeout(function(){if(!window.__motionReady)delete document.documentElement.dataset.motion},4000)}}catch(e){}`;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "Metadata" });

  const title = t("title");
  const titleTemplate = t("titleTemplate");
  const description = t("description");

  return {
    metadataBase: new URL(SITE_URL),
    title: {
      default: title,
      template: titleTemplate,
    },
    description: description,
    applicationName: "Poyraz Avsever Portfolyo",
    icons: {
      icon: [
        { url: "/favicon.ico", sizes: "any" },
        { url: "/logo/head-96.png", type: "image/png", sizes: "96x96" },
      ],
      shortcut: "/favicon.ico",
      apple: "/logo/head-180.png",
    },
    authors: [{ name: "Poyraz Avsever" }],
    creator: "Poyraz Avsever",
    publisher: "Poyraz Avsever",
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-image-preview": "large",
        "max-snippet": -1,
        "max-video-preview": -1,
      },
    },
    openGraph: {
      type: "website",
      locale: locale === "tr" ? "tr_TR" : "en_US",
      siteName: title,
      title: title,
      description: description,
      images: [
        {
          url: "/og.png",
          width: 1200,
          height: 630,
          alt: t("socialImageAlt"),
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: title,
      description: description,
      images: ["/og.png"],
      creator: "@poyrazavsever",
    },
    other: AGENT_META,
    keywords: [
      "Poyraz Avsever",
      "Portfolio",
      "Freelancer",
      "Fullstack Developer",
      "Web Developer",
      "Projects",
      "Skills",
      "Services",
      "Coding",
      "Technology",
      "Personal Website",
      "Software Engineer",
      "Frontend Developer",
      "Backend Developer",
      "JavaScript",
      "React",
      "Node.js",
      "Next.js",
      "Web Development",
      "Programming",
      "Tech Enthusiast",
      "Developer Portfolio",
    ],
  };
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  // Validate that the incoming `locale` parameter is valid
  if (!routing.locales.includes(locale as "tr" | "en")) {
    notFound();
  }

  setRequestLocale(locale);

  // Provide messages for NextIntlClientProvider
  const [messages, animationSources, [latestPost]] = await Promise.all([
    getMessages(),
    listAnimationSources(locale),
    getHomeBlogNews(locale, 1),
  ]);
  const menuCovers = {
    post: latestPost?.image,
    resource: animationSources[0]?.coverImage,
  };
  const animationSourceSearchItems = animationSources.map((source) => ({
    slug: source.slug,
    title: source.title,
    excerpt: source.excerpt,
    platform: source.platform,
    tools: source.tools,
  }));

  return (
    <html
      lang={locale}
      suppressHydrationWarning
      className={`${geist.variable} ${geistMono.variable} ${jakarta.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_SCRIPT + MOTION_SCRIPT }} />
      </head>
      <body className="min-h-dvh bg-background text-foreground antialiased">
        <NextIntlClientProvider messages={messages}>
          <GoogleAnalytics />
          <WebMcp />
          <AppShell animationSources={animationSourceSearchItems} menuCovers={menuCovers}>
            {children}
          </AppShell>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
