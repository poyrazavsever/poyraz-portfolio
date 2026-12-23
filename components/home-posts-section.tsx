import Image from "next/image";
import { useTranslations } from "next-intl";
import { SectionHeader, SmartLink } from "@/components/ui/primitives";

type Post = {
  id: string;
  category: string;
  title: string;
  date: string;
  image: string;
  href: string;
};

export function HomePostsSection({ posts }: { posts: Post[] }) {
  const t = useTranslations("Landing");
  const [latest, ...rest] = posts;
  if (!latest) return null;

  return (
    <section>
      <SectionHeader title={t("writing")} href="/blog" linkLabel={t("writingAll")} />
      <div className="grid gap-x-10 gap-y-6 md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
        <SmartLink data-reveal href={latest.href} className="group block text-foreground no-underline">
          <span className="relative block aspect-[16/9] overflow-hidden rounded-[14px] bg-panel">
            <Image
              src={latest.image}
              alt=""
              fill
              sizes="(max-width: 768px) 92vw, 400px"
              className="object-cover transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.02]"
            />
          </span>
          <span className="mt-3.5 block text-[17px] leading-snug font-semibold tracking-[-0.015em] text-balance">
            {latest.title}
          </span>
          <span className="mt-1.5 block text-[13.5px] text-muted-foreground">{latest.date}</span>
        </SmartLink>
        <ul data-reveal-group className="md:-mt-4">
          {rest.map((post) => (
            <li key={post.id} className="border-b border-line last:border-0">
              <SmartLink href={post.href} className="group block py-4 text-foreground no-underline">
                <span className="line-clamp-2 text-[15px] leading-snug font-medium transition-colors group-hover:text-primary">
                  {post.title}
                </span>
                <span className="mt-1 block text-[13.5px] text-muted-foreground">{post.date}</span>
              </SmartLink>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
