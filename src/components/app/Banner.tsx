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
}: BannerProps) => (
  <Link
    href={href}
    className={clsx(
      "group bg-banner grid w-full text-white outline-offset-[-4px] md:min-h-[min(32rem,70vh)] md:grid-cols-[2fr_3fr]",
      className,
    )}
  >
    {/* Left edge lines up with the centred content column */}
    <div className="flex flex-col justify-end px-4 py-8 md:py-12 md:pr-10 md:pl-[max(1rem,calc(50vw-39rem))]">
      <span className="font-display block text-4xl leading-none font-semibold tracking-[-0.03em] text-balance md:text-5xl xl:text-7xl">
        {title}
      </span>
      {text && (
        <span className="mt-4 block text-base leading-relaxed max-md:line-clamp-3 md:mt-5 md:text-lg">
          {text}
        </span>
      )}
      <span className="mt-6 inline-flex h-12 items-center gap-2 self-start rounded-xl bg-white px-6 text-[0.9375rem] font-semibold text-[#8f2d16] transition-colors group-hover:bg-white/90 md:mt-8">
        Start cooking
        <ArrowRight className="size-4" aria-hidden />
      </span>
    </div>
    <div className="relative aspect-3/2 max-md:order-first md:aspect-auto">
      <RetryImage
        src={image}
        alt={title}
        width={1200}
        height={800}
        sizes="(min-width: 768px) 60vw, 100vw"
        preload={priority}
        fetchPriority={priority ? "high" : undefined}
        className="absolute inset-0 size-full object-cover"
      />
    </div>
  </Link>
);
