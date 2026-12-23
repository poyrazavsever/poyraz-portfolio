import { Icon } from "@iconify/react";
import Image from "next/image";
import { useLocale } from "next-intl";
import { ArrowOut } from "@/components/ui/primitives";
import { REFERENCES } from "@/data/references";
import { getLocalizedValue } from "@/lib/locale";

export function ReferenceCards() {
  const locale = useLocale();

  return (
    <ul data-reveal-group>
      {REFERENCES.map((item) => {
        const href = item.documentHref || item.profileHref;

        return (
          <li
            key={item.id}
            id={item.id}
            className="grid gap-x-10 gap-y-5 border-t border-line py-8 last:border-b md:grid-cols-[230px_minmax(0,1fr)]"
          >
            <div className="flex items-start gap-3">
              <Image
                src={item.avatar}
                alt=""
                width={88}
                height={88}
                className="size-11 shrink-0 rounded-full object-cover"
              />
              <div className="min-w-0 text-[14px] leading-snug">
                {href ? (
                  <a
                    href={href}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 text-[15px] font-semibold text-foreground no-underline transition-colors hover:text-primary"
                  >
                    {item.author}
                    <ArrowOut size={13} />
                  </a>
                ) : (
                  <p className="text-[15px] font-semibold">{item.author}</p>
                )}
                <p className="mt-0.5 text-[13.5px] text-muted-foreground">
                  {getLocalizedValue(item.role, locale)}
                </p>
                {item.rating != null ? (
                  <p
                    role="img"
                    aria-label={`${item.rating} / 5`}
                    className="mt-2 flex gap-0.5 text-foreground"
                  >
                    {Array.from({ length: item.rating }, (_, index) => (
                      <Icon key={index} icon="mdi:star" width={14} height={14} aria-hidden="true" />
                    ))}
                  </p>
                ) : null}
              </div>
            </div>
            <blockquote className="max-w-[62ch] text-[16px] leading-[1.65] text-pretty">
              {getLocalizedValue(item.quote, locale)}
            </blockquote>
          </li>
        );
      })}
    </ul>
  );
}
