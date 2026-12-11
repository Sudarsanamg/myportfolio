import type { ReactNode } from "react";
import { Reveal } from "./Reveal";
import { cn } from "@/lib/utils";

type SectionHeadingProps = {
  index: string;
  eyebrow: string;
  title: ReactNode;
  description?: ReactNode;
  className?: string;
};

export function SectionHeading({
  index,
  eyebrow,
  title,
  description,
  className,
}: SectionHeadingProps) {
  return (
    <Reveal className={cn("max-w-3xl", className)}>
      <div className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.28em] text-white/40">
        <span className="text-accent">{index}</span>
        <span className="h-px w-8 bg-white/15" />
        <span>{eyebrow}</span>
      </div>
      <h2 className="mt-5 text-balance text-4xl font-medium tracking-[-0.035em] text-white sm:text-5xl lg:text-[3.65rem] lg:leading-[1.02]">
        {title}
      </h2>
      {description ? (
        <p className="mt-5 max-w-2xl text-base leading-relaxed text-white/55 sm:text-lg">
          {description}
        </p>
      ) : null}
    </Reveal>
  );
}
