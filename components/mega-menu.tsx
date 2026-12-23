"use client";

import Image from "next/image";
import {
  type CSSProperties,
  type KeyboardEvent,
  type PointerEvent,
  type ReactNode,
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from "react";
import { SmartLink } from "@/components/ui/primitives";
import { getPixelBackground, PROJECT_VISUALS } from "@/data/project-visuals";
import type { MenuCard, MenuGroup } from "@/lib/navigation";
import s from "./mega-menu.module.css";

const useIsoLayoutEffect = typeof window === "undefined" ? useEffect : useLayoutEffect;

/** Panel width as a share of the bar, and photo height, per column count. */
const PANE_SIZE: Record<number, { width: string; card: string }> = {
  2: { width: "56%", card: "148px" },
  3: { width: "80%", card: "136px" },
  4: { width: "100%", card: "112px" },
};

function CardArt({ card }: { card: MenuCard }) {
  if (card.kind === "photo") {
    return <Image src={card.image} alt="" fill sizes="260px" className="object-cover" />;
  }

  const background = card.kind === "project" ? card.projectId : card.background;
  const visual = card.kind === "project" ? PROJECT_VISUALS[card.projectId] : null;

  return (
    <>
      <span
        className="pixels absolute inset-0"
        style={{ backgroundImage: `url(${getPixelBackground(background)})` }}
      />
      {card.kind === "person" ? (
        <Image
          src={card.image}
          alt=""
          fill
          sizes="260px"
          className="origin-bottom object-contain object-bottom pt-3"
        />
      ) : visual ? (
        <span className="absolute inset-x-[12%] top-[18%] block aspect-[16/11] overflow-hidden rounded-[6px]">
          <Image src={visual.shots[0]} alt="" fill sizes="220px" className="object-cover object-top" />
        </span>
      ) : null}
    </>
  );
}

type MegaMenuProps = {
  groups: MenuGroup[];
  pathname: string;
  label: string;
  brand: ReactNode;
  /** Rendered right after the triggers (plain links). */
  links: ReactNode;
  /** Rendered at the end of the bar. */
  end: ReactNode;
};

export function MegaMenu({ groups, pathname, label, brand, links, end }: MegaMenuProps) {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  const headerRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const lineRef = useRef<HTMLSpanElement>(null);
  const triggers = useRef<(HTMLButtonElement | null)[]>([]);
  const panes = useRef<(HTMLDivElement | null)[]>([]);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  // Opened by click stays until dismissed; opened by hover closes on leave.
  const pinned = useRef(false);
  const hovered = useRef(-1);
  const quietFocus = useRef(false);

  const measure = useCallback(() => {
    const panel = panelRef.current;
    const header = headerRef.current;
    const line = lineRef.current;
    if (!panel || !header || !line) return;
    const origin = panel.getBoundingClientRect().left;
    for (const [index, pane] of panes.current.entries()) {
      const trigger = triggers.current[index];
      if (!pane || !trigger) continue;
      const wanted = trigger.getBoundingClientRect().left - origin - 24;
      pane.style.left = `${Math.min(Math.max(0, wanted), panel.offsetWidth - pane.offsetWidth)}px`;
    }
    const pane = panes.current[active];
    const trigger = triggers.current[active];
    if (!pane || !trigger) return;
    panel.style.setProperty("--l", `${pane.offsetLeft}px`);
    panel.style.setProperty("--r", `${panel.offsetWidth - pane.offsetLeft - pane.offsetWidth}px`);
    panel.style.setProperty("--b", `${panel.offsetHeight - pane.offsetHeight}px`);
    const box = trigger.getBoundingClientRect();
    line.style.transform = `translateX(${box.left - header.getBoundingClientRect().left}px) scaleX(${box.width / 100})`;
  }, [active]);

  useIsoLayoutEffect(measure, [measure, groups]);

  useEffect(() => {
    const panel = panelRef.current;
    if (!panel) return;
    const observer = new ResizeObserver(measure);
    observer.observe(panel);
    for (const pane of panes.current) if (pane) observer.observe(pane);
    document.fonts?.ready.then(measure);
    return () => observer.disconnect();
  }, [measure]);

  useEffect(() => () => clearTimeout(timer.current), []);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: globalThis.KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setOpen(false);
      if (panelRef.current?.contains(document.activeElement)) {
        quietFocus.current = true;
        triggers.current[active]?.focus();
        quietFocus.current = false;
      }
    };
    const onDown = (event: globalThis.PointerEvent) => {
      if (!headerRef.current?.contains(event.target as Node)) setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener("pointerdown", onDown);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("pointerdown", onDown);
    };
  }, [open, active]);

  const show = (index: number) => {
    setActive(index);
    setOpen(true);
  };

  const close = () => {
    clearTimeout(timer.current);
    pinned.current = false;
    setOpen(false);
  };

  const onEnter = (event: PointerEvent, index: number) => {
    if (event.pointerType !== "mouse") return;
    clearTimeout(timer.current);
    if (open && active === index) return;
    // Long enough that crossing a neighbour on the way down does nothing.
    timer.current = setTimeout(() => {
      if (!open) pinned.current = false;
      hovered.current = index;
      show(index);
    }, 70);
  };

  const onClick = (index: number) => {
    clearTimeout(timer.current);
    const fromHover = hovered.current === index;
    hovered.current = -1;
    if (open && active === index && !fromHover) return close();
    pinned.current = true;
    show(index);
  };

  const onLeave = (event: PointerEvent) => {
    if (event.pointerType !== "mouse" || pinned.current) return;
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setOpen(false), 240);
  };

  const onBarKey = (event: KeyboardEvent<HTMLElement>) => {
    const items = [...event.currentTarget.querySelectorAll<HTMLElement>("[data-top]")];
    const at = items.indexOf(document.activeElement as HTMLElement);
    if (at < 0) return;
    const to = {
      ArrowRight: (at + 1) % items.length,
      ArrowLeft: (at - 1 + items.length) % items.length,
    }[event.key];
    if (to !== undefined) {
      event.preventDefault();
      items[to].focus();
      return;
    }
    const menu = triggers.current.indexOf(items[at] as HTMLButtonElement);
    if (event.key === "ArrowDown" && menu >= 0) {
      event.preventDefault();
      show(menu);
      // The pane stops being inert on the next render.
      requestAnimationFrame(() =>
        requestAnimationFrame(() => panes.current[menu]?.querySelector("a")?.focus()),
      );
    }
  };

  return (
    <div
      ref={headerRef}
      className={s.header}
      data-open={open}
      onPointerEnter={() => clearTimeout(timer.current)}
      onPointerLeave={onLeave}
    >
      <div className="flex h-14 items-center gap-5 rounded-[14px] border border-line bg-background pr-2.5 pl-4">
        {brand}
        <nav
          aria-label={label}
          onKeyDown={onBarKey}
          className="hidden h-full flex-1 items-center gap-5 md:flex"
        >
          {groups.map((group, index) => {
            const current = group.match.some(
              (path) => pathname === path || pathname.startsWith(`${path}/`),
            );
            return (
              <button
                key={group.id}
                ref={(element) => {
                  triggers.current[index] = element;
                }}
                type="button"
                data-top
                aria-expanded={open && active === index}
                aria-controls={`menu-${group.id}`}
                onPointerEnter={(event) => onEnter(event, index)}
                onPointerLeave={() => clearTimeout(timer.current)}
                onClick={() => onClick(index)}
                onFocus={(event) => {
                  if (!quietFocus.current && event.currentTarget.matches(":focus-visible")) {
                    show(index);
                  }
                }}
                className={`h-full cursor-pointer text-[14px] font-medium transition-colors hover:text-foreground ${
                  current || (open && active === index) ? "text-foreground" : "text-muted-foreground"
                }`}
              >
                {group.label}
              </button>
            );
          })}
          {links}
        </nav>
        {end}
        <span ref={lineRef} className={`${s.line} hidden md:block`} aria-hidden="true" />
      </div>

      <div ref={panelRef} className={`${s.panel} max-md:hidden!`} data-open={open}>
        {groups.map((group, index) => (
          <div
            key={group.id}
            id={`menu-${group.id}`}
            ref={(element) => {
              panes.current[index] = element;
            }}
            className={s.pane}
            data-place={index === active ? "on" : index < active ? "before" : "after"}
            inert={!open || index !== active}
            style={
              {
                "--cols": group.columns.length,
                "--width": PANE_SIZE[group.columns.length].width,
                "--card": PANE_SIZE[group.columns.length].card,
              } as CSSProperties
            }
          >
            {group.columns.map((column, n) => (
              <div key={column.id} style={{ "--n": n } as CSSProperties}>
                <SmartLink href={column.href} onClick={close} className={s.card} tabIndex={-1} aria-hidden="true">
                  <span className={s.reveal}>
                    <CardArt card={column.card} />
                  </span>
                </SmartLink>
                <div className={`${s.links} px-2 pt-3.5`}>
                  <SmartLink
                    href={column.href}
                    onClick={close}
                    className="block pb-1.5 text-[14px] font-semibold text-foreground no-underline"
                  >
                    {column.title}
                  </SmartLink>
                  <ul>
                    {column.links.map((link) => (
                      <li key={`${link.label}-${link.href}`}>
                        <SmartLink
                          href={link.href}
                          onClick={close}
                          className="block py-1 text-[13.5px] leading-snug text-muted-foreground no-underline transition-colors hover:text-foreground"
                        >
                          {link.label}
                        </SmartLink>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
