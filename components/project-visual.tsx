import Image from "next/image";
import { BrowserFrame, PhoneFrame } from "@/components/device-frame";
import { ALL_PROJECTS } from "@/data/project-folders";
import { getPixelBackground, PROJECT_VISUALS } from "@/data/project-visuals";

type ProjectVisualProps = {
  projectId: string;
  /** Used only when a project has no staged visual yet. */
  fallback: string;
  wide?: boolean;
  priority?: boolean;
  className?: string;
};

/** Address shown in the browser frame; repositories, packages, videos and design files get none. */
function getHost(projectId: string) {
  const href = ALL_PROJECTS.find((item) => item.id === projectId)?.href;
  if (!href?.startsWith("http") || /github\.com|figma\.com|npmjs\.com|youtu\.be/.test(href))
    return undefined;
  return new URL(href).hostname.replace(/^www\./, "");
}

export function ProjectVisual({
  projectId,
  fallback,
  wide = false,
  priority = false,
  className = "",
}: ProjectVisualProps) {
  const visual = PROJECT_VISUALS[projectId];
  const sizes = wide ? "(max-width: 880px) 90vw, 660px" : "(max-width: 640px) 84vw, 350px";
  const url = getHost(projectId);
  const browser = (src: string, position: string) => (
    <BrowserFrame
      key={src}
      src={src}
      url={url}
      sizes={sizes}
      priority={priority}
      className={`absolute! ${position}`}
    />
  );
  const phone = (src: string, position: string) => (
    <PhoneFrame
      key={src}
      src={src}
      sizes="220px"
      priority={priority}
      className={`absolute! transition-[translate] delay-75 duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-2.5 motion-reduce:transition-none ${position}`}
    />
  );

  return (
    <div
      aria-hidden="true"
      className={`relative w-full overflow-hidden rounded-[14px] bg-panel ${
        wide ? "aspect-[4/3] sm:aspect-[2/1]" : "aspect-[4/3]"
      } ${className}`}
    >
      {visual ? (
        <>
          <div
            className="pixels absolute inset-0"
            style={{ backgroundImage: `url(${getPixelBackground(projectId)})` }}
          />
          <div className="absolute inset-0 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-1.5 motion-reduce:transition-none">
            {visual.layout === "window" &&
              browser(
                visual.shots[0],
                wide
                  ? "top-[13%] left-[8%] w-[84%] sm:left-[13%] sm:w-[74%]"
                  : "top-[14%] left-[8%] w-[84%]",
              )}
            {visual.layout === "window-phone" && (
              <>
                {browser(
                  visual.shots[0],
                  wide
                    ? "top-[13%] left-[6%] w-[82%] sm:left-[8%] sm:w-[72%]"
                    : "top-[14%] left-[6%] w-[80%]",
                )}
                {phone(
                  visual.shots[1],
                  wide
                    ? "top-[30%] right-[6%] w-[24%] sm:top-[23%] sm:right-[8%] sm:w-[18%]"
                    : "top-[30%] right-[6%] w-[25%]",
                )}
              </>
            )}
            {visual.layout === "windows" && (
              <>
                {browser(
                  visual.shots[0],
                  wide
                    ? "top-[9%] left-[6%] w-[72%] sm:top-[10%] sm:w-[56%]"
                    : "top-[9%] left-[6%] w-[72%]",
                )}
                {browser(
                  visual.shots[1],
                  wide
                    ? "top-[40%] right-[6%] w-[60%] sm:top-[26%] sm:w-[50%]"
                    : "top-[40%] right-[6%] w-[60%]",
                )}
              </>
            )}
            {visual.layout === "phones" &&
              visual.shots.map((src, index) =>
                phone(
                  src,
                  `w-[25%] ${["top-[24%] left-[8%]", "top-[11%] left-[37.5%]", "top-[24%] left-[67%]"][index]}`,
                ),
              )}
            {(visual.layout === "picture" || visual.layout === "video") && (
              <span
                className={`absolute left-1/2 block -translate-x-1/2 overflow-hidden rounded-[10px] bg-panel shadow-[0_0_0_1px_rgb(12_12_16/0.12),0_18px_30px_-14px_rgb(12_12_16/0.55)] ${
                  wide ? "top-[14%] w-[84%] sm:top-[9%] sm:w-[70%]" : "top-[14%] w-[84%]"
                }`}
                style={{ aspectRatio: visual.ratio ?? "16 / 9" }}
              >
                <Image
                  src={visual.shots[0]}
                  alt=""
                  fill
                  sizes={sizes}
                  preload={priority}
                  className="object-cover"
                />
                {visual.layout === "video" ? (
                  <span className="absolute right-2.5 bottom-2.5 grid h-8 w-11 place-items-center rounded-[9px] bg-black/75 text-white">
                    <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor">
                      <path d="M8 5.2v13.6L19 12z" />
                    </svg>
                  </span>
                ) : null}
              </span>
            )}
            {visual.layout === "extension" && (
              <div className="absolute inset-0 flex items-center justify-center gap-[7%] px-[6%]">
                {visual.logo ? (
                  <Image
                    src={visual.logo}
                    alt=""
                    width={256}
                    height={256}
                    sizes="140px"
                    className="h-auto w-[27%] drop-shadow-[0_14px_16px_rgb(12_12_16/0.3)]"
                  />
                ) : null}
                {/* The whole popup is visible: height leads, width follows the shot. */}
                <span
                  className="relative block h-[84%] overflow-hidden rounded-[10px] bg-white shadow-[0_0_0_1px_rgb(12_12_16/0.12),0_18px_30px_-14px_rgb(12_12_16/0.55)]"
                  style={{ aspectRatio: visual.ratio }}
                >
                  <Image
                    src={visual.shots[0]}
                    alt=""
                    fill
                    sizes="300px"
                    className="object-contain"
                  />
                </span>
              </div>
            )}
          </div>
        </>
      ) : (
        <Image src={fallback} alt="" fill sizes={sizes} className="object-cover" />
      )}
    </div>
  );
}
