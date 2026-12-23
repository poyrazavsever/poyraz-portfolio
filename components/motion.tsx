"use client";

import {
  type ComponentPropsWithoutRef,
  type ElementType,
  type ReactNode,
  useEffect,
  useLayoutEffect,
  useRef,
} from "react";

const useIsoLayoutEffect = typeof window === "undefined" ? useEffect : useLayoutEffect;

const REVEAL = "[data-reveal], [data-reveal-group] > *";
const STEP_MS = 60;

/**
 * Drives every scroll entrance on the site. Anything marked `data-reveal`, and
 * every child of a `data-reveal-group`, fades up the first time it is on screen;
 * things that arrive together are staggered in document order. The hidden state
 * only exists while `html[data-motion]` is set (see MOTION_SCRIPT), so the page
 * stays readable without JavaScript and with reduced motion.
 */
export function MotionRoot() {
  useEffect(() => {
    const root = document.documentElement;
    (window as Window & { __motionReady?: boolean }).__motionReady = true;
    if (!root.hasAttribute("data-motion")) return;

    const seen = new WeakSet<Element>();
    // Later batches wait for the previous one, so fast scrolling stays in order.
    let freeAt = 0;
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((entry) => entry.isIntersecting);
        // Already scrolled past (End key, anchor, fast fling): show without a wait.
        for (const { target, boundingClientRect } of visible) {
          if (boundingClientRect.bottom >= 0) continue;
          target.setAttribute("data-shown", "");
          observer.unobserve(target);
        }
        const arriving = visible
          .filter((entry) => entry.boundingClientRect.bottom >= 0)
          .map((entry) => entry.target as HTMLElement)
          .sort((a, b) =>
            a.compareDocumentPosition(b) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1,
          );
        const now = performance.now();
        const start = Math.min(Math.max(0, freeAt - now), 180);
        arriving.forEach((element, index) => {
          element.style.setProperty("--reveal-delay", `${start + Math.min(index, 9) * STEP_MS}ms`);
          element.setAttribute("data-shown", "");
          observer.unobserve(element);
        });
        if (arriving.length) freeAt = now + start + Math.min(arriving.length, 10) * STEP_MS;
      },
      { rootMargin: "100000px 0px -7% 0px" },
    );

    const scan = () => {
      for (const element of document.querySelectorAll(REVEAL)) {
        if (seen.has(element)) continue;
        seen.add(element);
        observer.observe(element);
      }
    };
    let frame = 0;
    const mutations = new MutationObserver(() => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(scan);
    });
    scan();
    mutations.observe(document.body, { childList: true, subtree: true });
    return () => {
      cancelAnimationFrame(frame);
      mutations.disconnect();
      observer.disconnect();
    };
  }, []);

  return null;
}

/** Last underline position per bar, so it can glide across page navigations. */
const lastPosition = new Map<string, { x: number; width: number }>();

type TabBarProps<T extends ElementType> = {
  as?: T;
  /** Bars with the same key continue from each other's underline position. */
  memoryKey?: string;
  className?: string;
  children: ReactNode;
} & Omit<ComponentPropsWithoutRef<T>, "as" | "className" | "children">;

/**
 * A row of text tabs whose underline slides to the current one. It follows
 * whichever child is `aria-selected`, `aria-current="page"` or `aria-pressed`.
 */
export function TabBar<T extends ElementType = "div">({
  as,
  memoryKey,
  className = "",
  children,
  ...props
}: TabBarProps<T>) {
  const Tag: ElementType = as ?? "div";
  const row = useRef<HTMLElement>(null);
  const line = useRef<HTMLSpanElement>(null);

  const place = () => {
    const bar = line.current;
    const current = row.current?.querySelector<HTMLElement>(
      '[aria-selected="true"], [aria-current="page"], [aria-pressed="true"]',
    );
    if (!bar || !row.current) return;
    if (!current) {
      bar.style.opacity = "0";
      return;
    }
    const draw = (x: number, width: number) => {
      bar.style.width = `${width}px`;
      bar.style.transform = `translateX(${x}px)`;
    };
    if (!bar.dataset.placed) {
      const from = memoryKey ? lastPosition.get(memoryKey) : undefined;
      if (from) draw(from.x, from.width);
      else draw(current.offsetLeft, current.offsetWidth);
      bar.style.opacity = "1";
      // Commit the starting point before transitions switch on.
      void bar.offsetWidth;
      bar.dataset.placed = "true";
    }
    bar.style.opacity = "1";
    draw(current.offsetLeft, current.offsetWidth);
    if (memoryKey) {
      lastPosition.set(memoryKey, { x: current.offsetLeft, width: current.offsetWidth });
    }
    const { scrollLeft, clientWidth } = row.current;
    const end = current.offsetLeft + current.offsetWidth;
    if (current.offsetLeft < scrollLeft || end > scrollLeft + clientWidth) {
      row.current.scrollTo({ left: current.offsetLeft - 24, behavior: "smooth" });
    }
  };

  useIsoLayoutEffect(place);

  useEffect(() => {
    if (!row.current) return;
    const observer = new ResizeObserver(place);
    for (const child of row.current.children) {
      if (child !== line.current) observer.observe(child);
    }
    return () => observer.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <Tag
      ref={row}
      className={`tab-bar no-scrollbar relative flex gap-5 overflow-x-auto ${className}`}
      {...props}
    >
      {children}
      <span ref={line} className="tab-bar-line" aria-hidden="true" />
    </Tag>
  );
}
