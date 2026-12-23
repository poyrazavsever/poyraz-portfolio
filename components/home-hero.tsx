import Image from "next/image";
import { useTranslations } from "next-intl";
import type { CSSProperties } from "react";
import { RevealAction, RevealPanel, RevealText } from "@/components/text-reveal";
import { ArrowRight, SmartLink } from "@/components/ui/primitives";

export function HomeHero() {
  const t = useTranslations("Landing");
  const text = t.raw("intro") as string;

  return (
    <section className="pt-3 sm:pt-7">
      <div className="flex items-center gap-3 sm:gap-3.5">
        <picture className="enter -ml-1 shrink-0">
          <source media="(prefers-reduced-motion: reduce)" srcSet="/hero/avatar-still.webp" />
          <Image
            src="/hero/avatar.webp"
            alt="Poyraz Avsever"
            width={256}
            height={281}
            preload
            unoptimized
            className="h-[58px] w-auto sm:h-[66px]"
          />
        </picture>
        <h1
          className="enter min-w-0 font-display text-[20px] leading-[1.2] font-bold tracking-[-0.035em] text-balance text-foreground/60 sm:text-[clamp(20px,3.1vw,27px)] md:whitespace-nowrap"
          style={{ "--i": 1 } as CSSProperties}
        >
          {t("headline")}
        </h1>
      </div>

      <RevealPanel state="in" text={text} className="mt-5">
        <p className="max-w-[60ch] text-[17px] leading-[1.6] text-pretty text-foreground/85 sm:text-[18px]">
          <RevealText text={text} />
        </p>
        <RevealAction className="mt-6 flex flex-wrap gap-2.5">
          <SmartLink href="/about" className="btn btn-glow btn-nudge">
            {t("aboutCta")}
            <ArrowRight />
          </SmartLink>
          <SmartLink href="/projects" className="btn btn-line btn-nudge">
            {t("projectsCta")}
            <ArrowRight />
          </SmartLink>
        </RevealAction>
      </RevealPanel>
    </section>
  );
}
