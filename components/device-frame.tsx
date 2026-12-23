import Image from "next/image";
import s from "./device-frame.module.css";

type FrameProps = {
  src: string;
  alt?: string;
  sizes: string;
  /** Position and width; the frame works out its own height. */
  className?: string;
  priority?: boolean;
};

/** Browser window around a real desktop screenshot. */
export function BrowserFrame({
  src,
  alt = "",
  sizes,
  className = "",
  priority,
  url,
}: FrameProps & { url?: string }) {
  return (
    <span className={`${s.frame} ${className}`}>
      <span className={s.browser}>
        <span className={s.bar} aria-hidden="true">
          <i />
          <i />
          <i />
          <span className={s.address}>{url}</span>
        </span>
        <span className={s.page}>
          <Image
            src={src}
            alt={alt}
            fill
            sizes={sizes}
            preload={priority}
            className="object-cover object-top"
          />
        </span>
      </span>
    </span>
  );
}

/** Phone body around a real app screenshot. */
export function PhoneFrame({ src, alt = "", sizes, className = "", priority }: FrameProps) {
  return (
    <span className={`${s.frame} ${className}`}>
      <span className={s.phone}>
        <span className={s.screen}>
          <Image
            src={src}
            alt={alt}
            fill
            sizes={sizes}
            preload={priority}
            className="object-cover object-top"
          />
        </span>
      </span>
    </span>
  );
}
