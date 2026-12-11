import type { ComponentPropsWithoutRef, ReactNode } from "react";
import { ArrowUpRight, Download } from "lucide-react";
import { cn } from "@/lib/utils";

type ButtonLinkProps = ComponentPropsWithoutRef<"a"> & {
  children: ReactNode;
  variant?: "primary" | "secondary" | "ghost";
  icon?: "arrow" | "download" | "none";
};

export function ButtonLink({
  children,
  className,
  variant = "primary",
  icon = "arrow",
  ...props
}: ButtonLinkProps) {
  return (
    <a
      className={cn(
        "group inline-flex items-center justify-center gap-2.5 rounded-full px-6 py-3 text-sm font-medium transition duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/70 focus-visible:ring-offset-2 focus-visible:ring-offset-background",
        variant === "primary" &&
          "bg-white text-[#07080d] shadow-[0_0_0_1px_rgba(255,255,255,0.6),0_12px_40px_-12px_rgba(140,160,255,0.55)] hover:bg-accent-soft hover:shadow-[0_0_0_1px_rgba(199,210,255,0.9),0_18px_50px_-10px_rgba(140,160,255,0.7)]",
        variant === "secondary" &&
          "border border-white/15 bg-white/[0.04] text-white backdrop-blur-md hover:border-white/30 hover:bg-white/[0.07]",
        variant === "ghost" && "text-white/60 hover:text-white",
        className
      )}
      {...props}
    >
      {icon === "download" ? <Download size={15} /> : null}
      <span>{children}</span>
      {icon === "arrow" ? (
        <ArrowUpRight
          size={15}
          className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
        />
      ) : null}
    </a>
  );
}

type ArrowLinkProps = ComponentPropsWithoutRef<"a"> & {
  children: ReactNode;
};

export function ArrowLink({ children, className, ...props }: ArrowLinkProps) {
  return (
    <a
      className={cn(
        "group inline-flex items-center gap-1.5 text-sm font-medium text-white/70 transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/70",
        className
      )}
      {...props}
    >
      <span>{children}</span>
      <ArrowUpRight
        size={15}
        className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
      />
    </a>
  );
}
