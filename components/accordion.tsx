"use client";

import { type ReactNode, useId, useState } from "react";
import { Icon } from "@iconify/react";
import s from "./accordion.module.css";

/** A row that unfolds downwards while its content comes out of a blur. */
export function Accordion({
  summary,
  children,
  className = "",
  summaryClassName = "",
}: {
  summary: ReactNode;
  /** A function receives `close`, for content that folds the row itself. */
  children: ReactNode | ((close: () => void) => ReactNode);
  className?: string;
  summaryClassName?: string;
}) {
  const [open, setOpen] = useState(false);
  const id = useId();

  return (
    <div className={`${s.root} ${className}`} data-open={open}>
      <button
        type="button"
        aria-expanded={open}
        aria-controls={id}
        onClick={() => setOpen(!open)}
        className={`group flex w-full cursor-pointer items-center gap-3 text-left ${summaryClassName}`}
      >
        {summary}
        <Icon
          icon="lucide:chevron-down"
          width={16}
          height={16}
          aria-hidden="true"
          className={`${s.chevron} shrink-0 text-muted-foreground`}
        />
      </button>
      <div id={id} className={s.fold} inert={!open}>
        <div className={s.clip}>
          <div className={s.content}>
            {typeof children === "function" ? children(() => setOpen(false)) : children}
          </div>
        </div>
      </div>
    </div>
  );
}
