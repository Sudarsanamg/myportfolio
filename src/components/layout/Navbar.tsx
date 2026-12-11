"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { navItems, siteConfig } from "@/data/site";
import { useActiveSection } from "@/hooks/useActiveSection";
import { cn } from "@/lib/utils";

const sectionIds = navItems.map((item) => item.href.replace("#", ""));

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const active = useActiveSection(sectionIds);
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 26,
    restDelta: 0.001,
  });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 28);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <motion.div
        aria-hidden
        style={{ scaleX: progress }}
        className="fixed left-0 top-0 z-[70] h-px w-full origin-left bg-gradient-to-r from-accent via-violet to-cyan"
      />
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-[60] transition-all duration-500",
          scrolled
            ? "border-b border-white/[0.06] bg-[#05060a]/70 backdrop-blur-xl"
            : "bg-transparent"
        )}
      >
        <nav
          aria-label="Primary"
          className="mx-auto flex h-[72px] w-full max-w-7xl items-center justify-between px-5 sm:px-8"
        >
          <a
            href="#home"
            className="group flex items-center gap-3 rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/70"
            aria-label="Sudarsanam Ganesan — back to top"
          >
            <span className="relative grid h-9 w-9 place-items-center rounded-xl border border-white/12 bg-white/[0.04] font-mono text-[11px] font-semibold tracking-tight text-white transition-colors group-hover:border-white/25">
              {siteConfig.monogram}
              <span className="absolute -right-0.5 -top-0.5 h-1.5 w-1.5 rounded-full bg-accent" />
            </span>
            <span className="hidden text-[13px] font-medium tracking-tight text-white/85 sm:block">
              {siteConfig.shortName}
            </span>
          </a>

          <div className="hidden items-center gap-1 rounded-full border border-white/[0.06] bg-white/[0.025] px-1.5 py-1.5 backdrop-blur-md lg:flex">
            {navItems.map((item) => {
              const isActive = active === item.href.replace("#", "");
              return (
                <a
                  key={item.href}
                  href={item.href}
                  aria-current={isActive ? "page" : undefined}
                  className={cn(
                    "relative rounded-full px-3.5 py-1.5 text-[13px] transition-colors duration-300",
                    isActive ? "text-white" : "text-white/50 hover:text-white/85"
                  )}
                >
                  {isActive ? (
                    <motion.span
                      layoutId="nav-active"
                      className="absolute inset-0 rounded-full bg-white/[0.07] ring-1 ring-white/[0.08]"
                      transition={{ type: "spring", stiffness: 320, damping: 30 }}
                    />
                  ) : null}
                  <span className="relative">{item.label}</span>
                </a>
              );
            })}
          </div>

          <div className="flex items-center gap-2">
            <a
              href="#contact"
              className="group hidden items-center gap-2 rounded-full border border-white/15 bg-white/[0.05] px-4 py-2 text-[13px] font-medium text-white backdrop-blur-md transition-colors hover:border-white/30 hover:bg-white/[0.08] sm:inline-flex"
            >
              Let&rsquo;s talk
              <ArrowUpRight
                size={14}
                className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
            </a>
            <button
              type="button"
              onClick={() => setOpen((value) => !value)}
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              className="grid h-10 w-10 place-items-center rounded-full border border-white/12 bg-white/[0.04] text-white/80 transition-colors hover:border-white/25 hover:text-white lg:hidden"
            >
              {open ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </nav>
      </header>

      <AnimatePresence>
        {open ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-50 bg-[#05060a]/95 backdrop-blur-2xl lg:hidden"
          >
            <div className="flex h-full flex-col justify-between px-6 pb-10 pt-28">
              <div className="flex flex-col">
                {navItems.map((item, index) => (
                  <motion.a
                    key={item.href}
                    href={item.href}
                    onClick={() => setOpen(false)}
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.05 + index * 0.055, duration: 0.4 }}
                    className="group flex items-baseline justify-between border-b border-white/[0.07] py-4"
                  >
                    <span className="text-[clamp(1.9rem,7vw,3rem)] font-medium tracking-tight text-white/85 transition-colors group-hover:text-white">
                      {item.label}
                    </span>
                    <span className="font-mono text-[11px] text-white/30">
                      {item.index}
                    </span>
                  </motion.a>
                ))}
              </div>
              <div className="flex flex-col gap-5">
                <div className="flex flex-wrap gap-4 text-sm">
                  <a
                    href={siteConfig.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="text-white/60 hover:text-white"
                  >
                    GitHub
                  </a>
                  <a
                    href={siteConfig.linkedinUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="text-white/60 hover:text-white"
                  >
                    LinkedIn
                  </a>
                  <a
                    href={siteConfig.resumeUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="text-white/60 hover:text-white"
                  >
                    Resume
                  </a>
                </div>
                <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-white/30">
                  {siteConfig.availability}
                </p>
              </div>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
