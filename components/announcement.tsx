import Image from "next/image";
import { useLocale } from "next-intl";
import { ArrowOut } from "@/components/ui/primitives";
import { ANNOUNCEMENT_ITEMS } from "@/data/site-settings";
import { getLocalizedValue } from "@/lib/locale";

export function Announcement() {
  const locale = useLocale();
  const item = ANNOUNCEMENT_ITEMS[0];
  if (!item) return null;

  return (
    <a
      href={item.actionHref}
      target="_blank"
      rel="noopener noreferrer"
      className="group mt-3 flex min-h-12 items-center gap-3 rounded-[14px] bg-panel py-2 pr-2.5 pl-3 text-[14px] text-foreground no-underline"
    >
      {item.icon ? (
        <Image src={item.icon} alt="" width={28} height={28} className="size-7 shrink-0 rounded-[7px]" />
      ) : null}
      <span className="min-w-0 flex-1 leading-snug">
        <span className="font-semibold">{getLocalizedValue(item.text, locale)}</span>
        {item.detail ? (
          <span className="text-muted-foreground max-sm:hidden"> {getLocalizedValue(item.detail, locale)}</span>
        ) : null}
      </span>
      <span className="btn btn-sm btn-line btn-nudge shrink-0">
        {getLocalizedValue(item.actionLabel, locale)}
        <ArrowOut />
      </span>
    </a>
  );
}
