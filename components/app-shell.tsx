"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";
import { Announcement } from "@/components/announcement";
import { MotionRoot } from "@/components/motion";
import { NekoFollower } from "@/components/neko-follower";
import { SiteFooter } from "@/components/site-footer";
import { SiteNavbar } from "@/components/site-navbar";
import { SiteThemeContext } from "@/components/site-theme-context";
import { ENABLE_NEKO_FOLLOWER } from "@/data/site-settings";
import type { AnimationSourceSearchItem } from "@/lib/command-palette-links";
import type { MenuCovers } from "@/lib/navigation";

const AtaturkWidgetModal = dynamic(
  () => import("@/components/ataturk-widget-modal").then((mod) => mod.AtaturkWidgetModal),
  { ssr: false },
);

type AppShellProps = {
  children: React.ReactNode;
  animationSources: AnimationSourceSearchItem[];
  menuCovers: MenuCovers;
};

export type ThemeMode = "light" | "dark";

function getInitialTheme(): ThemeMode {
  if (typeof window === "undefined") return "light";

  const storedTheme = localStorage.getItem("poyraz-theme");
  if (storedTheme === "dark" || storedTheme === "light") return storedTheme;

  return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

export function AppShell({ children, animationSources, menuCovers }: AppShellProps) {
  // The server always renders light; the stored theme is picked up after
  // hydration. The inline script in the layout prevents a flash meanwhile.
  const [theme, setTheme] = useState<ThemeMode | null>(null);
  const activeTheme = theme ?? "light";

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setTheme(getInitialTheme());
  }, []);

  useEffect(() => {
    if (!theme) return;
    document.documentElement.dataset.poyrazTheme = theme;
    document.documentElement.style.colorScheme = theme;
    localStorage.setItem("poyraz-theme", theme);
  }, [theme]);

  return (
    <SiteThemeContext.Provider value={activeTheme}>
      <AtaturkWidgetModal theme={activeTheme} />
      {ENABLE_NEKO_FOLLOWER ? <NekoFollower /> : null}
      <MotionRoot />
      <SiteNavbar
        theme={activeTheme}
        onThemeChange={setTheme}
        animationSources={animationSources}
        menuCovers={menuCovers}
      />
      <div className="page-column">
        <Announcement />
        <main className="min-w-0 pt-6">{children}</main>
      </div>
      <SiteFooter />
    </SiteThemeContext.Provider>
  );
}
