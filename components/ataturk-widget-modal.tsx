"use client";

import { useState } from "react";
import Script from "next/script";
import { Modal, ModalContent, ModalTitle } from "@drapeui/core/molecules";
import { Skeleton } from "@drapeui/core/atoms";
import { useLocale, useTranslations } from "next-intl";
import type { ThemeMode } from "@/components/app-shell";

type AtaturkWidgetModalProps = {
  theme: ThemeMode;
  onOpenChange: (open: boolean) => void;
};

export function AtaturkWidgetModal({ theme, onOpenChange }: AtaturkWidgetModalProps) {
  const [isLoading, setIsLoading] = useState(true);
  const t = useTranslations("AtaturkWidget");
  const locale = useLocale();

  return (
    <Modal open onOpenChange={onOpenChange}>
      <ModalContent className="flex flex-col justify-center p-6 sm:max-w-[425px] min-h-[160px] transition-all duration-300">
        <ModalTitle className="sr-only">{t("title")}</ModalTitle>

        {isLoading && (
          <div className="flex w-full flex-col space-y-3">
            <Skeleton className="h-4 w-3/4 rounded-sm" />
            <Skeleton className="h-4 w-full rounded-sm" />
            <Skeleton className="h-4 w-5/6 rounded-sm" />
            <div className="pt-2">
              <Skeleton className="h-3 w-1/4 rounded-sm" />
            </div>
          </div>
        )}

        <div className={`w-full ${isLoading ? "hidden" : "block"}`}>
          <div data-ataturk-quote-widget data-language={locale} data-theme={theme}></div>
          <Script
            src="https://ataturk-kronolojisi.org/widget/quote.js"
            strategy="lazyOnload"
            data-language={locale}
            data-theme={theme}
            onReady={() => setIsLoading(false)}
          />
        </div>
      </ModalContent>
    </Modal>
  );
}
