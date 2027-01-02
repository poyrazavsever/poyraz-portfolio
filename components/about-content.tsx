"use client";

import { Icon } from "@iconify/react";
import Image from "next/image";
import { useLocale, useTranslations } from "next-intl";
import { useState } from "react";
import { ReferenceCards } from "@/components/reference-cards";
import { VolunteerCommunityContent } from "@/components/volunteer-community-content";
import { Accordion } from "@/components/accordion";
import { ExperienceList } from "@/components/experience-list";
import {
  ArrowOut,
  ArrowRight,
  PageHeader,
  SectionHeader,
  SmartLink,
} from "@/components/ui/primitives";
import { ABOUT_FAQ } from "@/data/about-faq";
import { BOOKMARKS } from "@/data/bookmarks";
import { certificates } from "@/data/certificates";
import { EDUCATION } from "@/data/education";
import { getLocalizedValue } from "@/lib/locale";

const VISIBLE_CERTIFICATES = 8;

export function AboutContent() {
  const t = useTranslations("About");
  const locale = useLocale();
  const [showAll, setShowAll] = useState(false);

  return (
    <div>
      <PageHeader title={t("title")} description={t("aboutText")}>
        <SmartLink href="/contact" className="btn btn-solid btn-nudge mt-6">
          {t("contactCta")}
          <ArrowRight />
        </SmartLink>
      </PageHeader>

      <div className="flex flex-col gap-16 sm:gap-20">
        <section id="experience">
          <SectionHeader title={t("experienceTitle")} />
          <ExperienceList />
        </section>

        <VolunteerCommunityContent />

        <section id="education">
          <SectionHeader title={t("educationTitle")} />
          <ul data-reveal-group>
            {EDUCATION.map((item) => (
              <li key={item.id} className="border-t border-line py-4 last:border-b">
                <div className="flex flex-col sm:flex-row sm:items-center sm:gap-3">
                  <p className="text-[15px] leading-snug">
                    <span className="font-semibold">{item.institution}</span>
                    <span className="text-muted-foreground max-sm:block sm:before:mx-2 sm:before:content-['·']">
                      {getLocalizedValue(item.title, locale)}
                    </span>
                  </p>
                  <span className="leader max-sm:hidden" aria-hidden="true" />
                  <p className="shrink-0 text-[13.5px] text-muted-foreground tabular-nums max-sm:mt-0.5">
                    {getLocalizedValue(item.period, locale)}
                  </p>
                </div>
                <p className="mt-2 max-w-[66ch] text-[14.5px] leading-[1.6] text-pretty text-muted-foreground">
                  {getLocalizedValue(item.description, locale)}
                </p>
              </li>
            ))}
          </ul>
        </section>

        <section id="faq">
          <SectionHeader title={t("faqTitle")} />
          <dl data-reveal-group>
            {ABOUT_FAQ.map((item) => (
              <div
                key={item.question.en}
                className="grid gap-x-10 gap-y-1.5 border-t border-line py-4 last:border-b md:grid-cols-[230px_minmax(0,1fr)]"
              >
                <dt className="text-[15px] leading-snug font-semibold text-balance">
                  {getLocalizedValue(item.question, locale)}
                </dt>
                <dd className="text-[15px] leading-[1.6] text-pretty text-muted-foreground">
                  {getLocalizedValue(item.answer, locale)}
                </dd>
              </div>
            ))}
          </dl>
        </section>

        <section id="certificates">
          <SectionHeader
            title={t("certificatesTitle")}
            action={
              <span className="text-[14px] text-muted-foreground tabular-nums">
                {certificates.length}
              </span>
            }
          />
          <ul data-reveal-group id="certificate-list">
            {certificates.map((item, index) => {
              const name = getLocalizedValue(item.name, locale);
              return (
                <li
                  key={`${item.image}-${name}`}
                  hidden={!showAll && index >= VISIBLE_CERTIFICATES}
                  className="border-t border-line last:border-b"
                >
                  <Accordion
                    summaryClassName="py-3"
                    summary={
                      <>
                        <span className="relative h-[50px] w-[74px] shrink-0 overflow-hidden rounded-[8px] bg-panel ring-1 ring-line">
                          <Image
                            src={item.image}
                            alt=""
                            fill
                            sizes="74px"
                            className="object-cover transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-110"
                          />
                        </span>
                        <span className="min-w-0 flex-1 text-[15px] leading-snug transition-[translate] duration-300 group-hover:translate-x-1">
                          <span className="font-medium transition-colors group-hover:text-primary">
                            {name}
                          </span>
                          <span className="block text-[13.5px] text-muted-foreground">
                            {item.organization}
                            <span className="sm:hidden">
                              {" · "}
                              {getLocalizedValue(item.date, locale)}
                            </span>
                          </span>
                        </span>
                        <span className="shrink-0 text-[13.5px] text-muted-foreground tabular-nums max-sm:hidden">
                          {getLocalizedValue(item.date, locale)}
                        </span>
                      </>
                    }
                  >
                    <div className="grid gap-4 pt-1 pb-6 sm:grid-cols-[minmax(0,400px)_minmax(0,1fr)] sm:gap-7">
                      <a href={item.image} target="_blank" rel="noreferrer" aria-label={name}>
                        <Image
                          src={item.image}
                          alt={name}
                          width={800}
                          height={560}
                          sizes="(max-width: 640px) 92vw, 400px"
                          className="h-auto w-full rounded-[12px] border border-line"
                        />
                      </a>
                      <p className="max-w-[56ch] text-[14.5px] leading-[1.6] text-pretty text-muted-foreground">
                        {getLocalizedValue(item.description, locale)}
                      </p>
                    </div>
                  </Accordion>
                </li>
              );
            })}
          </ul>
          {!showAll && certificates.length > VISIBLE_CERTIFICATES ? (
            <button
              data-reveal
              type="button"
              aria-controls="certificate-list"
              onClick={() => setShowAll(true)}
              className="btn btn-sm btn-line mt-5"
            >
              {t("allCertificates")}
              <Icon icon="lucide:chevron-down" width={14} height={14} aria-hidden="true" />
            </button>
          ) : null}
        </section>

        <section id="bookmarks">
          <SectionHeader title={t("bookmarksTitle")} />
          <ul data-reveal-group>
            {BOOKMARKS.map((item) => (
              <li key={item.id} className="border-t border-line last:border-b">
                <SmartLink
                  href={item.href}
                  className="hover-row grid gap-x-6 gap-y-1 py-3.5 text-foreground no-underline sm:grid-cols-[210px_minmax(0,1fr)_auto] sm:items-baseline"
                >
                  <span className="flex items-center gap-1.5 text-[15px] font-semibold">
                    {item.title}
                    <ArrowOut size={13} />
                  </span>
                  <span className="text-[14px] leading-snug text-muted-foreground">
                    {getLocalizedValue(item.description, locale)}
                    <span className="block text-[13px]">{item.href.replace("https://", "")}</span>
                  </span>
                  <span className="text-[13px] text-muted-foreground">{item.tag}</span>
                </SmartLink>
              </li>
            ))}
          </ul>
        </section>

        <section id="references">
          <SectionHeader title={t("referencesTitle")} />
          <ReferenceCards />
        </section>
      </div>
    </div>
  );
}
