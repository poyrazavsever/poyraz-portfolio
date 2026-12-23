"use client";

import { Icon } from "@iconify/react";
import { useTranslations } from "next-intl";
import { useState } from "react";
import type { BlogDetail } from "@/data/blog-detail";
import {
  getArticlePath,
  getShareCardPath,
  type ArticleSection,
} from "@/lib/article-share";

type ArticleShareProps = Pick<
  BlogDetail,
  "slug" | "title" | "excerpt" | "author" | "lang"
> & {
  section: ArticleSection;
  placement?: "header" | "footer";
};

type ShareStatus = "idle" | "preparing" | "downloaded" | "failed";

function downloadBlob(blob: Blob, fileName: string) {
  const objectUrl = URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  anchor.href = objectUrl;
  anchor.download = fileName;
  document.body.appendChild(anchor);
  anchor.click();
  anchor.remove();
  window.setTimeout(() => URL.revokeObjectURL(objectUrl), 1_000);
}

export function ArticleShare({
  slug,
  title,
  excerpt,
  author,
  lang,
  section,
  placement = "footer",
}: ArticleShareProps) {
  const t = useTranslations("Blog");
  const [storyStatus, setStoryStatus] = useState<ShareStatus>("idle");
  const isHeader = placement === "header";

  const articlePath = getArticlePath({ locale: lang, section, slug });

  const getArticleUrl = () => new URL(articlePath, window.location.origin).toString();

  const shareToStory = async () => {
    setStoryStatus("preparing");

    try {
      const imageUrl = getShareCardPath({
        locale: lang,
        section,
        slug,
        variant: "story",
      });
      const response = await fetch(imageUrl);
      if (!response.ok) throw new Error("Share image could not be generated");

      const blob = await response.blob();
      const file = new File([blob], `${slug}-instagram-story.png`, {
        type: "image/png",
      });
      const shareData = {
        title,
        text: excerpt,
        url: getArticleUrl(),
        files: [file],
      };

      if (navigator.share && navigator.canShare?.({ files: [file] })) {
        await navigator.share(shareData);
        setStoryStatus("idle");
        return;
      }

      downloadBlob(blob, file.name);
      if (navigator.clipboard) {
        await navigator.clipboard.writeText(getArticleUrl()).catch(() => undefined);
      }
      setStoryStatus("downloaded");
      window.setTimeout(() => setStoryStatus("idle"), 3_000);
    } catch (error) {
      if (error instanceof DOMException && error.name === "AbortError") {
        setStoryStatus("idle");
        return;
      }

      setStoryStatus("failed");
      window.setTimeout(() => setStoryStatus("idle"), 3_000);
    }
  };

  const shareToX = () => {
    const shareText = lang === "tr" ? `${title}\n\n${author}` : `${title}\n\nBy ${author}`;
    const intentUrl = new URL("https://x.com/intent/tweet");
    intentUrl.searchParams.set("text", shareText);
    intentUrl.searchParams.set("url", getArticleUrl());
    window.open(intentUrl.toString(), "_blank", "noopener,noreferrer");
  };

  const statusLabel =
    storyStatus === "preparing"
      ? t("sharePreparing")
      : storyStatus === "downloaded"
        ? t("shareDownloaded")
        : storyStatus === "failed"
          ? t("shareFailed")
          : null;

  const storyLoading = storyStatus === "preparing";

  return (
    <section
      aria-label={t("shareTitle")}
      className={isHeader ? "" : "sm:flex sm:items-center sm:justify-between sm:gap-8"}
    >
      {isHeader ? null : (
        <div className="mb-4 sm:mb-0">
          <p className="text-[15px] font-semibold">{t("shareTitle")}</p>
          <p className="mt-0.5 text-[14px] text-muted-foreground">{t("shareDescription")}</p>
        </div>
      )}

      <div className="flex shrink-0 items-center gap-2">
        <button
          type="button"
          onClick={() => void shareToStory()}
          disabled={storyLoading}
          className={`btn btn-sm btn-line disabled:cursor-wait disabled:opacity-60 ${isHeader ? "btn-icon" : ""}`}
          aria-label={t("shareStoryAria")}
        >
          <Icon
            icon={storyLoading ? "lucide:loader-circle" : "mdi:instagram"}
            width={16}
            height={16}
            className={storyLoading ? "animate-spin" : undefined}
          />
          {isHeader ? null : "Instagram"}
        </button>
        <button
          type="button"
          onClick={shareToX}
          className={`btn btn-sm btn-line ${isHeader ? "btn-icon" : ""}`}
          aria-label={t("shareXAria")}
        >
          <Icon icon="fa6-brands:x-twitter" width={14} height={14} />
          {isHeader ? null : t("shareX")}
        </button>
      </div>

      <p
        aria-live="polite"
        className={`text-[13px] ${statusLabel ? "mt-2" : ""} ${
          storyStatus === "failed" ? "text-primary" : "text-muted-foreground"
        }`}
      >
        {statusLabel}
      </p>
    </section>
  );
}
