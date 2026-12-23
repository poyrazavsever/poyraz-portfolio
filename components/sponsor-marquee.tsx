import Image from "next/image";
import { SPONSORS } from "@/data/sponsors";

/** Rendered logo size in px (height 26 unless the mark needs more room). */
const LOGOS: Record<string, { file: string; width: number; height: number; name?: boolean }> = {
  hostinger: { file: "hostinger", width: 130, height: 26 },
  testsprite: { file: "testsprite", width: 136, height: 25 },
  minimax: { file: "minimax", width: 109, height: 32 },
  higgsfield: { file: "higgsfield", width: 30, height: 30, name: true },
  "hosting-dunyam": { file: "hosting-dunyam", width: 74, height: 36 },
  veriteknik: { file: "veriteknik", width: 130, height: 28 },
  "watchman-tower": { file: "watchmantower", width: 34, height: 32, name: true },
  "aisa-one": { file: "aisa-one", width: 88, height: 30 },
  atoms: { file: "atoms", width: 101, height: 28 },
  stellar: { file: "stellar", width: 87, height: 30 },
};

function Row({ hidden = false }: { hidden?: boolean }) {
  return (
    <ul aria-hidden={hidden || undefined} className="flex shrink-0 items-center gap-14 pr-14">
      {SPONSORS.map((sponsor) => {
        const logo = LOGOS[sponsor.id];
        const mark = logo ? (
          <span className="flex items-center gap-2.5">
            {(["", "-dark"] as const).map((suffix) => (
              <Image
                key={suffix}
                src={`/sponsors/color/${logo.file}${suffix}.png`}
                alt={suffix ? "" : sponsor.name}
                width={logo.width * 2}
                height={logo.height * 2}
                style={{ width: logo.width, height: logo.height }}
                className={`max-w-none object-contain ${suffix ? "logo-on-dark" : "logo-on-light"}`}
              />
            ))}
            {logo.name ? (
              <span className="text-[17px] font-semibold tracking-[-0.02em] whitespace-nowrap">
                {sponsor.name}
              </span>
            ) : null}
          </span>
        ) : (
          <span className="text-[17px] font-semibold whitespace-nowrap">{sponsor.name}</span>
        );

        return (
          <li key={sponsor.id}>
            {sponsor.websiteUrl ? (
              <a
                href={sponsor.websiteUrl}
                target="_blank"
                rel="noopener noreferrer"
                tabIndex={hidden ? -1 : undefined}
                aria-label={sponsor.name}
                className="block text-foreground no-underline"
              >
                {mark}
              </a>
            ) : (
              mark
            )}
          </li>
        );
      })}
    </ul>
  );
}

export function SponsorMarquee() {
  return (
    <div className="edge-fade overflow-hidden py-2">
      <div className="animate-marquee pause-on-hover flex w-max">
        <Row />
        <Row hidden />
      </div>
    </div>
  );
}
