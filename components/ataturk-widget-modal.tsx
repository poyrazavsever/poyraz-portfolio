"use client";

import { useState } from "react";
import Script from "next/script";
import Image from "next/image";
import { Modal, ModalContent, ModalTrigger, ModalTitle } from "@drapeui/core/molecules";
import { Skeleton } from "@drapeui/core/atoms";
import { useLocale, useTranslations } from "next-intl";
import type { ThemeMode } from "@/components/app-shell";

type AtaturkWidgetModalProps = {
  theme: ThemeMode;
};

export function AtaturkWidgetModal({ theme }: AtaturkWidgetModalProps) {
  const [isLoading, setIsLoading] = useState(true);
  const [isOpen, setIsOpen] = useState(false);
  const t = useTranslations("AtaturkWidget");
  const locale = useLocale();

  return (
    <Modal open={isOpen} onOpenChange={setIsOpen}>
      <ModalTrigger asChild>
        <button
          type="button"
          title={t("title")}
          className={`flex size-8 cursor-pointer items-center justify-center overflow-hidden rounded-full border border-line bg-background transition-transform hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 lg:fixed lg:bottom-4 lg:left-4 lg:size-11 ${isOpen ? "lg:z-40" : "lg:z-[80]"}`}
          aria-label={t("title")}
        >
          <div className="relative h-full w-full">
            <Image
              src="/ataturk.webp"
              alt={t("alt")}
              fill
              sizes="44px"
              className="object-cover"
            />
          </div>
        </button>
      </ModalTrigger>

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
