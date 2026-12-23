"use client";

import { useTranslations } from "next-intl";
import { NewsletterSubscribeForm } from "@/components/newsletter-subscribe-form";

type NewsletterSubscriptionOptionsProps = {
  className?: string;
};

export function NewsletterSubscriptionOptions({
  className = "",
}: NewsletterSubscriptionOptionsProps) {
  const t = useTranslations("Home");

  return (
    <div
      data-reveal-group
      className={`grid w-full grid-cols-1 divide-y divide-line sm:grid-cols-2 sm:divide-x sm:divide-y-0 ${className}`}
    >
      <div className="min-w-0 pb-5 sm:pr-6 sm:pb-0">
        <p className="mb-2.5 text-[14px] font-medium text-foreground">
          {t("blogNewsletter")}
        </p>
        <NewsletterSubscribeForm publication="blog" />
      </div>

      <div className="min-w-0 pt-5 sm:pt-0 sm:pl-6">
        <p className="mb-2.5 text-[14px] font-medium text-foreground">
          {t("agendaNewsletter")}
        </p>
        <NewsletterSubscribeForm publication="agenda" />
      </div>
    </div>
  );
}
