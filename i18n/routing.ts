import {defineRouting} from "next-intl/routing";
import {createNavigation} from "next-intl/navigation";

export const routing = defineRouting({
  locales: ["tr", "en"],
  defaultLocale: "tr",
  // Pages list their own translations; the header would also name missing ones.
  alternateLinks: false,
});

export const {Link, redirect, usePathname, useRouter, getPathname} =
  createNavigation(routing);
