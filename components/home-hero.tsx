import { Icon } from "@iconify/react";
import { useTranslations } from "next-intl";
import { ArrowRight, SmartLink } from "@/components/ui/primitives";

/**
 * Each link opens the assistant with the question already asked. The Gemini app
 * has no prompt parameter, so that one goes to Google's AI Mode, which runs on Gemini.
 */
const ASSISTANTS = [
  { id: "askChatgpt", icon: "simple-icons:openai", base: "https://chatgpt.com/?q=" },
  {
    id: "askGemini",
    icon: "material-icon-theme:gemini-ai",
    base: "https://www.google.com/search?udm=50&q=",
  },
  { id: "askClaude", icon: "logos:claude-icon", base: "https://claude.ai/new?q=" },
] as const;

export function HomeHero() {
  const t = useTranslations("Landing");
  const prompt = encodeURIComponent(t("askPrompt"));

  return (
    <section className="pt-3 sm:pt-7">
      <h1 className="font-display text-[20px] leading-[1.2] font-bold tracking-[-0.035em] text-balance text-foreground/60 sm:text-[clamp(20px,3.1vw,27px)]">
        {t("headline")}
      </h1>

      <div className="mt-5">
        <p className="max-w-[60ch] text-[17px] leading-[1.6] text-pretty text-foreground/85 sm:text-[18px]">
          {t.rich("intro", {
            b: (words) => <span className="mark bg-[var(--tint)] font-medium">{words}</span>,
          })}
        </p>
        <div className="mt-6 flex flex-wrap gap-2.5">
          {ASSISTANTS.map((assistant) => (
            <a
              key={assistant.id}
              href={assistant.base + prompt}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-line"
            >
              <span className="size-[17px] shrink-0" aria-hidden="true">
                <Icon icon={assistant.icon} width={17} height={17} />
              </span>
              {t(assistant.id)}
            </a>
          ))}
          <SmartLink href="/projects" className="btn btn-quiet btn-nudge">
            {t("projectsCta")}
            <ArrowRight />
          </SmartLink>
        </div>
      </div>
    </section>
  );
}
