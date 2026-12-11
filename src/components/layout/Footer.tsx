import { ArrowUpRight } from "lucide-react";
import { siteConfig } from "@/data/site";

export function Footer() {
  return (
    <footer className="relative border-t border-white/[0.06] px-5 py-12 sm:px-8">
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-8 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-sm font-medium text-white/80">{siteConfig.name}</p>
          <p className="mt-1 font-mono text-[11px] uppercase tracking-[0.18em] text-white/30">
            {siteConfig.role}
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-x-6 gap-y-3 text-[13px] text-white/45">
          <a
            href={siteConfig.githubUrl}
            target="_blank"
            rel="noreferrer"
            className="transition-colors hover:text-white"
          >
            GitHub
          </a>
          <a
            href={siteConfig.linkedinUrl}
            target="_blank"
            rel="noreferrer"
            className="transition-colors hover:text-white"
          >
            LinkedIn
          </a>
          <a
            href={`mailto:${siteConfig.email}`}
            className="transition-colors hover:text-white"
          >
            Email
          </a>
          <a
            href={siteConfig.resumeUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1 transition-colors hover:text-white"
          >
            Resume
            <ArrowUpRight size={13} />
          </a>
        </div>
      </div>
      <div className="mx-auto mt-10 flex w-full max-w-7xl flex-col gap-2 border-t border-white/[0.05] pt-6 text-[11px] text-white/25 sm:flex-row sm:items-center sm:justify-between">
        <span>© {new Date().getFullYear()} {siteConfig.name}. All rights reserved.</span>
        <span className="font-mono uppercase tracking-[0.16em]">
          Next.js · React Three Fiber · TypeScript
        </span>
      </div>
    </footer>
  );
}
