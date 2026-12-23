import Image from "next/image";
import { Badge, Card } from "poyraz-ui/atoms";
import { Link } from "@/i18n/routing";

type HomeNewsCardProps = {
  category: string;
  title: string;
  date: string;
  image: string;
  href: string;
  external?: boolean;
  priority?: boolean;
};

export function HomeNewsCard({
  category,
  title,
  date,
  image,
  href,
  external = false,
  priority = false,
}: HomeNewsCardProps) {
  const card = (
    <Card
      variant="interactive"
      className="group h-fit self-start overflow-hidden rounded-sm border-border"
    >
      <div className="flex min-h-28">
        <div className="relative w-28 shrink-0 overflow-hidden border-r border-border">
          {/* 16:9 covers are cropped to fill the box height, so they render about
              twice as wide as the 112px column; size the source for that. */}
          <Image
            src={image}
            alt=""
            fill
            sizes="256px"
            preload={priority}
            className="object-cover transition-transform duration-300 group-hover:scale-105"
          />
        </div>
        <div className="flex min-w-0 flex-col justify-center gap-2 p-4">
          <Badge size="sm" variant="outline">
            {category}
          </Badge>
          <h3 className="line-clamp-2 text-sm font-semibold leading-snug">
            {title}
          </h3>
          <span className="text-xs text-muted-foreground">{date}</span>
        </div>
      </div>
    </Card>
  );

  return external ? (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className="block w-72 shrink-0 text-inherit no-underline"
    >
      {card}
    </a>
  ) : (
    <Link href={href} className="block w-72 shrink-0 text-inherit no-underline">
      {card}
    </Link>
  );
}
