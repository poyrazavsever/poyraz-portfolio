"use client";

import { type CSSProperties, type ReactNode, useEffect, useRef, useState } from "react";
import s from "./text-reveal.module.css";

/** Time the leaving text needs before the next one starts (see the module CSS). */
const LEAVE_MS = 240;

export type RevealState = "still" | "in" | "out" | "off";

const wordCount = (value: string) => value.trim().split(/\s+/).filter(Boolean).length;

/** Splits "plain <b>marked</b> plain" into words that animate one by one. */
export function RevealText({ text }: { text: string }) {
  const parts = text.split(/(<b>.*?<\/b>)/).filter(Boolean);
  const words = (value: string, from: number) => {
    const offset = /^\s/.test(value) ? 1 : 0;
    return value.split(/(\s+)/).map((token, index) =>
      token.trim() ? (
        <span
          key={index}
          className={s.word}
          style={{ "--w": from + Math.floor(index / 2) - offset } as CSSProperties}
        >
          {token}
        </span>
      ) : (
        token
      ),
    );
  };

  return parts.map((part, index) => {
    const from = parts
      .slice(0, index)
      .reduce((total, item) => total + wordCount(item.replace(/<\/?b>/g, "")), 0);
    if (!part.startsWith("<b>")) return <span key={index}>{words(part, from)}</span>;
    const marked = part.slice(3, -4);
    return (
      <span
        key={index}
        className={`mark font-medium ${s.mark}`}
        style={{ "--w": from, "--n": wordCount(marked) } as CSSProperties}
      >
        {words(marked, from)}
      </span>
    );
  });
}

/** Holds a RevealText and an optional RevealAction that follows the last word. */
export function RevealPanel({
  state,
  text,
  className = "",
  children,
}: {
  state: RevealState;
  /** Used for timing only: long texts stream faster. */
  text: string;
  className?: string;
  children: ReactNode;
}) {
  const total = wordCount(text);
  return (
    <div
      data-state={state}
      className={`${s.panel} ${className}`}
      style={{ "--total": total, "--step": `${Math.min(18, 620 / total)}ms` } as CSSProperties}
    >
      {children}
    </div>
  );
}

export function RevealAction({
  className = "",
  children,
}: {
  className?: string;
  children: ReactNode;
}) {
  return <div className={`${s.action} ${className}`}>{children}</div>;
}

/**
 * Sequenced switching between stacked panels: the old one leaves first, then
 * the new one streams in. Nothing animates before the first switch.
 */
export function useRevealSwitch() {
  const [active, setActive] = useState(0);
  const [shown, setShown] = useState(0);
  const [touched, setTouched] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  useEffect(() => () => clearTimeout(timer.current), []);

  const choose = (index: number) => {
    if (index === active) return;
    setTouched(true);
    setActive(index);
    clearTimeout(timer.current);
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (still || index === shown) setShown(index);
    else timer.current = setTimeout(() => setShown(index), LEAVE_MS);
  };
  const stateOf = (index: number): RevealState => {
    if (index !== shown) return "off";
    if (!touched) return "still";
    return index === active ? "in" : "out";
  };

  return { active, choose, stateOf };
}
