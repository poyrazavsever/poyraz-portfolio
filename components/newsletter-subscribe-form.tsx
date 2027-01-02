"use client";

import { useEffect, useState } from "react";
import { useTranslations } from "next-intl";
import { useSiteTheme } from "@/components/site-theme-context";

type NewsletterSubscribeFormProps = {
  className?: string;
  publication?: "agenda" | "blog";
};

const SUBSTACK_EMBED_URLS = {
  agenda: "https://yazilimadair.substack.com/embed",
  blog: "https://poyrazavsever.substack.com/embed",
} as const;

export function NewsletterSubscribeForm({
  className = "",
  publication = "agenda",
}: NewsletterSubscribeFormProps) {
  const t = useTranslations("Home");
  const theme = useSiteTheme();
  // Substack shows its cover picture until its styles arrive, so wait for them.
  const [requested, setRequested] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (!requested) return;
    const fallback = setTimeout(() => setReady(true), 6000);
    return () => clearTimeout(fallback);
  }, [requested]);
  const baseUrl = SUBSTACK_EMBED_URLS[publication];
  const embedUrl = `${baseUrl}?transparent=1`;

  const title = publication === "blog" ? t("blogNewsletterEmbedTitle") : t("agendaNewsletterEmbedTitle");

  if (!requested) {
    return (
      <div className={`h-[4.25rem] w-full ${className}`}>
        <button
          type="button"
          className="btn btn-glow"
          aria-label={`${t("subscribe")} — ${title}`}
          onClick={() => setRequested(true)}
        >
          {t("subscribe")}
        </button>
      </div>
    );
  }

  return (
    <div
      className={`relative h-[4.25rem] w-full overflow-clip ${className}`}
    >
      {!ready && (
        <span role="status" className="text-sm text-muted-foreground">
          {t("newsletterLoading")}
        </span>
      )}
      <iframe
        src={embedUrl}
        title={title}
        width="480"
        height="132"
        frameBorder="0"
        scrolling="no"
        autoFocus
        onLoad={() => setReady(true)}
        style={{
          border: 0,
          opacity: ready ? 1 : 0,
          background: "transparent",
          filter:
            theme === "dark" ? "invert(1) hue-rotate(180deg)" : undefined,
          mixBlendMode: theme === "dark" ? "screen" : undefined,
        }}
        className="absolute inset-x-0 top-0 block h-[8.25rem] w-full bg-transparent transition-opacity duration-500"
      />
    </div>
  );
}
