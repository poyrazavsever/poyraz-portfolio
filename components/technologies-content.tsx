import { useTranslations } from "next-intl";
import { TechnologyBadge } from "@/components/technology-badge";
import { PageHeader } from "@/components/ui/primitives";
import { TECHNOLOGY_STACK } from "@/data/technology-stack";

export function TechnologiesContent() {
  const t = useTranslations("Technologies");

  return (
    <div>
      <PageHeader title={t("title")} description={t("description")} />
      {TECHNOLOGY_STACK.map((group) => (
        <section
          key={group.id}
          aria-labelledby={`technology-group-${group.id}`}
          className="grid gap-x-10 gap-y-4 border-t border-line py-6 last:border-b sm:grid-cols-[190px_minmax(0,1fr)]"
        >
          <h2
            data-reveal
            id={`technology-group-${group.id}`}
            className="text-[15px] leading-7 font-semibold tracking-[-0.01em]"
          >
            {t(`categories.${group.id}`)}
          </h2>
          <ul data-reveal-group className="grid grid-cols-2 gap-x-6 gap-y-2.5 md:grid-cols-3">
            {group.items.map((technology) => (
              <li key={technology.id}>
                <TechnologyBadge technology={technology} />
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}
