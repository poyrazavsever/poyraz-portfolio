import type { AnchorHTMLAttributes, CSSProperties, ReactNode } from "react";
import { Icon } from "@iconify/react";
import { Link } from "@/i18n/routing";

type SmartLinkProps = Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href"> & {
  href: string;
};

/** Locale-aware for pages, plain anchor for files, mail and other sites. */
export function SmartLink({ href, children, ...props }: SmartLinkProps) {
  const isPage = href.startsWith("/") && !/\.(pdf|xml|txt)$/.test(href);

  if (isPage) {
    return (
      <Link href={href} {...props}>
        {children}
      </Link>
    );
  }

  const opensNewTab = !href.startsWith("mailto:");

  return (
    <a
      href={href}
      target={opensNewTab ? "_blank" : undefined}
      rel={opensNewTab ? "noreferrer" : undefined}
      {...props}
    >
      {children}
    </a>
  );
}

export function ArrowRight({ size = 15 }: { size?: number }) {
  return <Icon icon="lucide:arrow-right" width={size} height={size} aria-hidden="true" />;
}

export function ArrowOut({ size = 14 }: { size?: number }) {
  return <Icon icon="lucide:arrow-up-right" width={size} height={size} aria-hidden="true" />;
}

export function SectionHeader({
  reveal = true,
  title,
  href,
  linkLabel,
  action,
  id,
}: {
  title: string;
  href?: string;
  linkLabel?: string;
  action?: ReactNode;
  reveal?: boolean;
  id?: string;
}) {
  return (
    <div data-reveal={reveal ? "" : undefined} className="mb-5 flex items-baseline justify-between gap-4">
      <h2
        id={id}
        className="font-display text-[19px] font-bold tracking-[-0.025em] text-foreground"
      >
        {title}
      </h2>
      {href && linkLabel ? (
        <SmartLink href={href} className="link-arrow shrink-0">
          {linkLabel}
          {href.startsWith("/") ? <ArrowRight /> : <ArrowOut />}
        </SmartLink>
      ) : null}
      {action}
    </div>
  );
}

export function PageHeader({
  title,
  description,
  back,
  inlineBack,
  children,
}: {
  title: string;
  description?: ReactNode;
  back?: { href: string; label: string };
  /** Puts the back button next to the title instead of above it. */
  inlineBack?: boolean;
  children?: ReactNode;
}) {
  return (
    <header className="pt-4 pb-9 sm:pt-8 sm:pb-11">
      {back && !inlineBack ? (
        <Link href={back.href} className="enter btn btn-sm btn-line btn-back mb-6">
          <Icon icon="lucide:arrow-left" width={15} height={15} aria-hidden="true" />
          {back.label}
        </Link>
      ) : null}
      <div className="enter flex items-center gap-3.5" style={{ "--i": 1 } as CSSProperties}>
        {back && inlineBack ? (
          <Link
            href={back.href}
            aria-label={back.label}
            title={back.label}
            className="btn btn-icon btn-line btn-back"
          >
            <Icon icon="lucide:arrow-left" width={17} height={17} aria-hidden="true" />
          </Link>
        ) : null}
        <h1 className="font-display text-[30px] leading-[1.12] font-extrabold tracking-[-0.035em] text-balance sm:text-[38px]">
          {title}
        </h1>
      </div>
      {description ? (
        <p
          className="enter mt-3 max-w-[60ch] text-[16px] leading-[1.6] text-pretty text-muted-foreground"
          style={{ "--i": 2 } as CSSProperties}
        >
          {description}
        </p>
      ) : null}
      {children ? (
        <div className="enter" style={{ "--i": 3 } as CSSProperties}>
          {children}
        </div>
      ) : null}
    </header>
  );
}

/** Text tabs; TabBar draws the sliding underline. */
export function tabClass(active: boolean) {
  return `inline-flex h-10 shrink-0 cursor-pointer items-center gap-1.5 text-[14px] no-underline transition-colors duration-200 ${
    active ? "text-foreground" : "text-muted-foreground hover:text-foreground"
  }`;
}
