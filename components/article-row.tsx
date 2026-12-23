import Image from "next/image";
import { SmartLink } from "@/components/ui/primitives";

type ArticleRowProps = {
  href: string;
  title: string;
  excerpt?: string;
  meta: string[];
  image: string;
  /** Large cover beside the text, for the newest entry. */
  featured?: boolean;
};

export function ArticleRow({ href, title, excerpt, meta, image, featured }: ArticleRowProps) {
  const cover = (
    <span
      className={`relative block shrink-0 overflow-hidden bg-panel ${
        featured
          ? "aspect-[16/9] w-full rounded-[14px] md:w-1/2"
          : "mt-0.5 aspect-[16/10] w-[92px] rounded-[9px] sm:w-[136px]"
      }`}
    >
      <Image
        src={image}
        alt=""
        fill
        preload={featured}
        unoptimized={/\.(svg|gif)$/i.test(image)}
        sizes={featured ? "(max-width: 768px) 92vw, 420px" : "136px"}
        className="object-cover transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.05]"
      />
    </span>
  );

  return (
    <SmartLink
      href={href}
      className={`group flex text-foreground no-underline ${
        featured
          ? "flex-col gap-x-8 gap-y-4 md:flex-row md:items-center"
          : "flex-row-reverse items-start justify-between gap-5 py-5 sm:gap-10"
      }`}
    >
      {cover}
      <span className="block min-w-0 flex-1">
        <span
          className={`block leading-snug font-semibold text-balance transition-[translate,color] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-1.5 group-hover:text-primary ${
            featured ? "text-[21px] tracking-[-0.02em]" : "text-[16px] tracking-[-0.01em]"
          }`}
        >
          {title}
        </span>
        {excerpt ? (
          <span
            className={`mt-1.5 leading-[1.55] text-pretty text-muted-foreground ${
              featured ? "line-clamp-4 text-[15px]" : "line-clamp-2 text-[14.5px] max-sm:hidden"
            }`}
          >
            {excerpt}
          </span>
        ) : null}
        <span className="mt-2 block text-[13.5px] text-muted-foreground">
          {meta.filter(Boolean).join(" · ")}
        </span>
      </span>
    </SmartLink>
  );
}
