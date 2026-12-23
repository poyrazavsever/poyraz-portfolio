import Image from "next/image";
import { useLocale } from "next-intl";
import { EXPERIENCE } from "@/data/experience";
import { getLocalizedValue } from "@/lib/locale";

/** Matched on the start of the experience id. */
const COMPANY_LOGOS: [string, string][] = [
  ["hosting-dunyam", "hosting-dunyam"],
  ["omedya", "omedya"],
  ["arc", "arc"],
  ["tarvina", "tarvina"],
];

export function ExperienceList() {
  const locale = useLocale();

  return (
    <ul>
      {EXPERIENCE.map((item) => {
        const logo = COMPANY_LOGOS.find(([prefix]) => item.id.startsWith(prefix))?.[1];

        return (
          <li key={item.id} className="flex items-center gap-4 py-2.5">
            <span className="relative h-9 w-[76px] shrink-0">
              {logo
                ? (["", "-dark"] as const).map((suffix) => (
                    <Image
                      key={suffix}
                      src={`/companies/${logo}${suffix}.png`}
                      alt=""
                      fill
                      sizes="76px"
                      className={`object-contain object-left ${suffix ? "logo-on-dark" : "logo-on-light"}`}
                    />
                  ))
                : null}
            </span>
            <div className="flex min-w-0 flex-1 flex-col sm:flex-row sm:items-center sm:gap-3">
              <p className="min-w-0 text-[15px] leading-snug">
                <span className="font-semibold">{item.company}</span>
                <span className="text-muted-foreground max-sm:block sm:before:mx-2 sm:before:content-['·']">
                  {getLocalizedValue(item.role, locale)}
                </span>
              </p>
              <span className="leader max-sm:hidden" aria-hidden="true" />
              <p className="shrink-0 text-[13.5px] text-muted-foreground tabular-nums max-sm:mt-0.5">
                {getLocalizedValue(item.period, locale)}
              </p>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
