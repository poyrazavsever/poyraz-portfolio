"use client";

import Image from "next/image";
import { useTranslations } from "next-intl";
import { useEffect, useRef, useState } from "react";
import { RevealPanel, RevealText, useRevealSwitch } from "@/components/text-reveal";
import { SectionHeader, SmartLink } from "@/components/ui/primitives";
import s from "./home-posts-section.module.css";

type Post = {
  id: string;
  category: string;
  title: string;
  date: string;
  image: string;
  href: string;
};

/** Short rest before a hovered row takes over, so passing by changes nothing. */
const INTENT_MS = 90;

/** The list drives the large cover: the row under the pointer moves to the left. */
export function HomePostsSection({ posts }: { posts: Post[] }) {
  const t = useTranslations("Landing");
  const { active, choose, stateOf } = useRevealSwitch();
  const [previous, setPrevious] = useState(-1);
  /** Covers the image optimizer could not fetch load straight from their source. */
  const [direct, setDirect] = useState<string[]>([]);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  useEffect(() => () => clearTimeout(timer.current), []);
  if (!posts.length) return null;

  const show = (index: number) => {
    if (index === active) return;
    setPrevious(active);
    choose(index);
  };

  return (
    <section>
      <SectionHeader reveal={false} title={t("writing")} href="/blog" linkLabel={t("writingAll")} />
      <div className="grid gap-x-10 gap-y-5 md:grid-cols-2 md:items-start">
        <SmartLink
          href={posts[active].href}
          className="group block text-foreground no-underline"
        >
          <span className="relative block aspect-[16/9] overflow-hidden rounded-[14px] bg-panel">
            {posts.map((post, index) => (
              <span
                key={post.id}
                data-state={
                  index === active
                    ? previous < 0
                      ? "still"
                      : "in"
                    : index === previous
                      ? "under"
                      : "off"
                }
                className={s.cover}
              >
                <Image
                  loading={index === 0 ? "eager" : "lazy"}
                  fetchPriority={index === 0 ? "high" : index === active ? "auto" : "low"}
                  src={post.image}
                  alt=""
                  unoptimized={direct.includes(post.id)}
                  onError={() =>
                    setDirect((ids) => (ids.includes(post.id) ? ids : [...ids, post.id]))
                  }
                  fill
                  sizes="(max-width: 768px) 92vw, 400px"
                  className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
                />
              </span>
            ))}
          </span>
          <span className="mt-3.5 grid">
            {posts.map((post, index) => (
              <RevealPanel
                key={post.id}
                state={stateOf(index)}
                text={post.title}
                className="col-start-1 row-start-1"
              >
                <span className="block text-[17px] leading-snug font-semibold tracking-[-0.015em] text-pretty">
                  <RevealText text={post.title} />
                </span>
                <span className="mt-1.5 block text-[13.5px] text-muted-foreground">
                  <RevealText text={post.date} />
                </span>
              </RevealPanel>
            ))}
          </span>
        </SmartLink>

        <ul data-reveal-group className="md:-mt-3.5">
          {posts.map((post, index) => (
            <li key={post.id} className="border-b border-line last:border-0">
              <SmartLink
                href={post.href}
                data-active={index === active}
                onPointerEnter={(event) => {
                  if (event.pointerType === "touch") return;
                  clearTimeout(timer.current);
                  timer.current = setTimeout(() => show(index), INTENT_MS);
                }}
                onPointerLeave={() => clearTimeout(timer.current)}
                onFocus={() => show(index)}
                className={`${s.row} block py-3.5 text-foreground no-underline`}
              >
                <span className="line-clamp-2 text-[15px] leading-snug font-medium">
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
