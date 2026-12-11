import clsx from "clsx";
import { ArrowRight } from "lucide-react";
import Link from "next/link";

import { RetryImage } from "./RetryImage";

interface BannerProps {
  className?: string;
  title: string;
  text?: string;
  image: string;
  href: string;
  priority?: boolean;
}

export const Banner = ({
  className,
  title,
  text,
  image,
  href,
  priority,
}: BannerProps) => {
  return (
    <div className={clsx("w-full", className)}>
      <Link
        href={href}
        className="group relative block h-[28rem] overflow-hidden outline-offset-[-4px] md:h-[min(40rem,78vh)]"
      >
        <RetryImage
          src={image}
          alt={title}
          width={2000}
          height={700}
          sizes="100vw"
          preload={priority}
          fetchPriority={priority ? "high" : undefined}
          className="absolute inset-0 size-full object-cover"
        />
        {/* Banner photos are uploaded from the dashboard and have no reserved
            calm area, so a neutral shade keeps white text readable on any of them */}
        <div
          aria-hidden
          className="absolute inset-0 bg-linear-to-t from-black/70 via-black/30 to-black/0 md:bg-linear-to-r md:from-black/65 md:via-black/30"
        />
        <div className="width-content relative mx-auto flex h-full items-end px-4 pb-10 md:items-center md:pb-0">
          <div className="max-w-xl text-white">
            <span className="font-display block text-4xl leading-[1.04] font-medium tracking-[-0.02em] md:text-7xl md:tracking-[-0.03em]">
              {title}
            </span>
            {text && (
              <span className="mt-4 block max-w-[36rem] text-base leading-relaxed text-white/85 max-md:line-clamp-3 md:mt-5 md:text-lg">
                {text}
              </span>
            )}
            <span className="bg-primary text-primary-foreground group-hover:bg-primary/90 mt-6 inline-flex h-12 items-center gap-2 rounded-full px-6 text-[0.9375rem] font-medium transition-colors md:mt-8">
              Start cooking
              <ArrowRight className="size-4" aria-hidden />
            </span>
          </div>
        </div>
      </Link>
    </div>
  );
};
