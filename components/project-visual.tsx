import Image from "next/image";
import { getPixelBackground, PROJECT_VISUALS } from "@/data/project-visuals";

const FRAME = "absolute overflow-hidden border border-black/10 bg-white";

type ProjectVisualProps = {
  projectId: string;
  /** Used only when a project has no staged visual yet. */
  fallback: string;
  wide?: boolean;
  priority?: boolean;
  className?: string;
};

export function ProjectVisual({
  projectId,
  fallback,
  wide = false,
  priority = false,
  className = "",
}: ProjectVisualProps) {
  const visual = PROJECT_VISUALS[projectId];
  const sizes = wide ? "(max-width: 880px) 90vw, 760px" : "(max-width: 640px) 90vw, 400px";
  const ratio = wide ? "aspect-[4/3] sm:aspect-[2/1]" : "aspect-[4/3]";
  const shot = (src: string, frame: string, imageSizes = sizes) => (
    <div key={src} className={`${FRAME} ${frame}`}>
      <Image
        src={src}
        alt=""
        fill
        sizes={imageSizes}
        preload={priority}
        className="object-cover object-top"
      />
    </div>
  );

  return (
    <div
      aria-hidden="true"
      className={`relative w-full overflow-hidden rounded-[14px] bg-panel ${ratio} ${className}`}
    >
      {visual ? (
        <>
          <div
            className="pixels absolute inset-0"
            style={{ backgroundImage: `url(${getPixelBackground(projectId)})` }}
          />
          <div className="absolute inset-0 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-1.5 motion-reduce:transition-none">
            {visual.layout === "window" &&
              shot(
                visual.shots[0],
                wide
                  ? "top-[13%] left-[8%] aspect-[16/10] w-[84%] rounded-[10px] sm:left-[13%] sm:w-[74%]"
                  : "top-[14%] left-[8%] aspect-[16/10] w-[84%] rounded-[9px]",
              )}
            {visual.layout === "window-phone" && (
              <>
                {shot(
                  visual.shots[0],
                  wide
                    ? "top-[13%] left-[6%] aspect-[16/10] w-[82%] rounded-[10px] sm:left-[8%] sm:w-[72%]"
                    : "top-[14%] left-[6%] aspect-[16/10] w-[80%] rounded-[9px]",
                )}
                {shot(
                  visual.shots[1],
                  wide
                    ? "top-[30%] right-[6%] aspect-[390/844] w-[25%] rounded-[16px] sm:top-[24%] sm:right-[8%] sm:w-[19%] sm:rounded-[20px]"
                    : "top-[30%] right-[6%] aspect-[390/844] w-[25%] rounded-[14px]",
                  "220px",
                )}
              </>
            )}
            {visual.layout === "windows" && (
              <>
                {shot(visual.shots[0], "top-[10%] left-[6%] aspect-[16/10] w-[72%] rounded-[9px]")}
                {shot(visual.shots[1], "top-[42%] right-[6%] aspect-[16/10] w-[56%] rounded-[9px]")}
              </>
            )}
            {visual.layout === "phones" &&
              visual.shots.map((src, index) =>
                shot(
                  src,
                  `aspect-[390/780] w-[26%] rounded-[14px] ${
                    ["top-[24%] left-[8%]", "top-[11%] left-[37%]", "top-[24%] left-[66%]"][index]
                  }`,
                  "200px",
                ),
              )}
            {visual.layout === "panel" &&
              shot(visual.shots[0], "top-[12%] left-[27%] aspect-[4/5] w-[46%] rounded-[12px]", "240px")}
          </div>
        </>
      ) : (
        <Image src={fallback} alt="" fill sizes={sizes} className="object-cover" />
      )}
    </div>
  );
}
