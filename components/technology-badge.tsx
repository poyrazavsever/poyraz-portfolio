import { Icon } from "@iconify/react";
import { useLocale } from "next-intl";
import type { TechnologyStackItem } from "@/data/technology-stack";
import { getLocalizedValue } from "@/lib/locale";

export function TechnologyBadge({ technology }: { technology: TechnologyStackItem }) {
  const locale = useLocale();

  return (
    <span className="flex min-h-7 items-center gap-2.5 text-[15px] leading-snug">
      <Icon
        icon={technology.icon}
        width={18}
        height={18}
        aria-hidden="true"
        className="shrink-0"
      />
      {getLocalizedValue(technology.label, locale)}
    </span>
  );
}
