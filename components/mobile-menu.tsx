"use client";

import { Icon } from "@iconify/react";
import { useTranslations } from "next-intl";
import { type CSSProperties, type KeyboardEvent, useEffect, useRef, useState } from "react";
import { CardArt } from "@/components/mega-menu";
import { ArrowOut, ArrowRight, SmartLink } from "@/components/ui/primitives";
import type { MenuGroup } from "@/lib/navigation";
import s from "./mobile-menu.module.css";

type MobileMenuProps = {
  open: boolean;
  onClose: () => void;
  groups: MenuGroup[];
  pathname: string;
  topLinks: { id: string; href: string; label: string; icon: string }[];
};

/** Full-screen menu for phones: a tile per section, then that section's own screen. */
export function MobileMenu({ open, onClose, groups, pathname, topLinks }: MobileMenuProps) {
  const t = useTranslations("Menu");
  const nav = useTranslations("Nav");
  const dialogRef = useRef<HTMLDialogElement>(null);
  const backRef = useRef<HTMLButtonElement>(null);
  const tiles = useRef<(HTMLButtonElement | null)[]>([]);
  const [inDetail, setInDetail] = useState(false);
  // Kept after going back, so the screen does not empty while it slides away.
  const [groupIndex, setGroupIndex] = useState(0);
  const [columnIndex, setColumnIndex] = useState(0);

  const group = groups[groupIndex];
  const column = group.columns[columnIndex] ?? group.columns[0];
  const listed = column.links.some((link) => link.href === column.href);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog || !open) return;
    dialog.showModal();
    document.body.style.overflow = "hidden";
    const wide = window.matchMedia("(min-width: 768px)");
    const onWide = () => wide.matches && onClose();
    wide.addEventListener("change", onWide);
    return () => {
      wide.removeEventListener("change", onWide);
      document.body.style.overflow = "";
      dialog.close();
    };
  }, [open, onClose]);

  // Keep the aria-controls target in the DOM without mounting hidden tiles.
  if (!open) return <dialog id="mobile-menu" ref={dialogRef} />;

  const openGroup = (index: number) => {
    setGroupIndex(index);
    setColumnIndex(0);
    setInDetail(true);
    // The screen stops being inert on the next render.
    requestAnimationFrame(() => backRef.current?.focus({ preventScroll: true }));
  };
  const goBack = () => {
    setInDetail(false);
    requestAnimationFrame(() => tiles.current[groupIndex]?.focus({ preventScroll: true }));
  };
  const close = () => {
    onClose();
    setInDetail(false);
  };

  const stepBack = () => (inDetail ? goBack() : close());

  const onTabKey = (event: KeyboardEvent<HTMLDivElement>) => {
    const step = { ArrowRight: 1, ArrowLeft: -1 }[event.key];
    if (!step) return;
    event.preventDefault();
    const next = (columnIndex + step + group.columns.length) % group.columns.length;
    setColumnIndex(next);
    event.currentTarget.querySelectorAll<HTMLElement>("[role=tab]")[next]?.focus();
  };

  const closeButton = (
    <button
      type="button"
      onClick={close}
      aria-label={t("close")}
      className="btn btn-icon btn-quiet -mr-2"
    >
      <Icon icon="lucide:x" width={20} height={20} />
    </button>
  );

  return (
    <dialog
      ref={dialogRef}
      id="mobile-menu"
      aria-label={t("mainNavigation")}
      className={s.dialog}
      onCancel={(event) => {
        event.preventDefault();
        stepBack();
      }}
      // Browsers let a page cancel Escape only once in a row, so catch the key itself.
      onKeyDown={(event) => {
        if (event.key !== "Escape") return;
        event.preventDefault();
        stepBack();
      }}
      // The browser may close it on its own (a second back gesture).
      onClose={() => open && close()}
    >
      <div className={`${s.view} ${s.root}`} inert={inDetail}>
        <div className="flex h-16 shrink-0 items-center justify-between">
          <h2 className="font-display text-[22px] font-bold tracking-[-0.03em]">{nav("menu")}</h2>
          {closeButton}
        </div>
        <div className="grid min-h-[260px] flex-1 grid-cols-2 grid-rows-2 gap-3">
          {groups.map((item, index) => {
            const current = item.match.some(
              (path) => pathname === path || pathname.startsWith(`${path}/`),
            );
            return (
              <button
                key={item.id}
                type="button"
                ref={(element) => {
                  tiles.current[index] = element;
                }}
                onClick={() => openGroup(index)}
                className="flex min-h-0 cursor-pointer flex-col overflow-hidden rounded-[14px] border border-line bg-panel text-left transition-transform active:scale-[0.98]"
              >
                <span className="relative block min-h-0 w-full flex-1 overflow-hidden">
                  <CardArt card={item.tile ?? item.columns[0].card} />
                </span>
                <span
                  className={`flex h-12 w-full shrink-0 items-center justify-between px-3.5 text-[16px] font-semibold ${
                    current ? "text-primary" : ""
                  }`}
                >
                  {item.label}
                  <Icon
                    icon="lucide:chevron-right"
                    width={17}
                    height={17}
                    className="text-muted-foreground"
                  />
                </span>
              </button>
            );
          })}
        </div>
        <SmartLink
          href="/contact"
          onClick={close}
          className={`mt-3 flex h-13 shrink-0 items-center justify-between rounded-[14px] border border-line bg-panel px-3.5 text-[16px] font-semibold no-underline ${
            pathname === "/contact" ? "text-primary" : "text-foreground"
          }`}
        >
          {nav("contact")}
          <ArrowRight size={16} />
        </SmartLink>
        <div className="mt-3 flex shrink-0 gap-2">
          {topLinks.map((item) => (
            <SmartLink
              key={item.id}
              href={item.href}
              onClick={close}
              className="btn btn-line flex-1 justify-center"
            >
              <Icon
                icon={item.icon}
                width={15}
                height={15}
                className="text-primary"
                aria-hidden="true"
              />
              {item.label}
            </SmartLink>
          ))}
        </div>
      </div>

      <div className={`${s.view} ${s.detail}`} inert={!inDetail}>
        <div className="flex h-16 shrink-0 items-center gap-2">
          <button
            ref={backRef}
            type="button"
            onClick={goBack}
            aria-label={t("back")}
            className="btn btn-icon btn-quiet -ml-2"
          >
            <Icon icon="lucide:arrow-left" width={20} height={20} />
          </button>
          <h2 className="mr-auto font-display text-[22px] font-bold tracking-[-0.03em]">
            {group.label}
          </h2>
          {closeButton}
        </div>

        <div
          role="tablist"
          aria-label={group.label}
          onKeyDown={onTabKey}
          className="grid shrink-0 gap-2.5 pt-1"
          style={{ gridTemplateColumns: `repeat(${group.columns.length}, minmax(0, 1fr))` }}
        >
          {group.columns.map((item, index) => (
            <button
              key={item.id}
              type="button"
              role="tab"
              id={`mobile-tab-${item.id}`}
              aria-selected={index === columnIndex}
              aria-controls="mobile-menu-links"
              tabIndex={index === columnIndex ? 0 : -1}
              onClick={() => setColumnIndex(index)}
              className={`${s.tab} flex min-w-0 cursor-pointer flex-col self-start text-center`}
            >
              <span className={`${s.thumb} relative block w-full overflow-hidden rounded-[10px]`}>
                <CardArt card={item.card} />
              </span>
              <span className="mt-2 block text-[12.5px] leading-tight font-semibold max-[380px]:text-[11.5px] max-[380px]:tracking-[-0.03em] max-[340px]:text-[10.5px]">
                {item.title}
              </span>
            </button>
          ))}
        </div>

        <ul
          key={`${group.id}-${column.id}`}
          id="mobile-menu-links"
          role="tabpanel"
          aria-labelledby={`mobile-tab-${column.id}`}
          className="mt-3 flex min-h-0 flex-1 flex-col"
        >
          {[...(listed ? [] : [{ label: t("seeAll"), href: column.href }]), ...column.links].map(
            (link, index) => (
              <li
                key={`${link.label}-${link.href}`}
                className={`${s.row} max-h-13 min-h-8 flex-1 border-b border-line last:border-0`}
                style={{ "--i": index } as CSSProperties}
              >
                <SmartLink
                  href={link.href}
                  onClick={close}
                  className="flex h-full items-center justify-between gap-3 text-[15.5px] font-medium text-foreground no-underline"
                >
                  <span className="truncate">{link.label}</span>
                  <span className="shrink-0 text-muted-foreground">
                    {link.href.startsWith("http") ? <ArrowOut /> : <ArrowRight size={14} />}
                  </span>
                </SmartLink>
              </li>
            ),
          )}
        </ul>
      </div>
    </dialog>
  );
}
