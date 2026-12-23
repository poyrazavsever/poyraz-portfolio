import { useTranslations } from "next-intl";
import { ReferenceCards } from "@/components/reference-cards";
import { PageHeader } from "@/components/ui/primitives";

export function ReferencesDetailContent() {
  const t = useTranslations("About");
  const landingT = useTranslations("Landing");

  return (
    <div>
      <PageHeader
        title={t("referencesTitle")}
        description={landingT("references")}
        back={{ href: "/about", label: t("title") }}
      />
      <ReferenceCards />
    </div>
  );
}
