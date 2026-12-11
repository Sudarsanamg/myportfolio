"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowDown, Github, Linkedin, Mail } from "lucide-react";
import { ButtonLink } from "@/components/ui/Buttons";
import { SceneFallback } from "@/components/three/SceneFallback";
import { siteConfig } from "@/data/site";
import { useMediaQuery } from "@/hooks/useMediaQuery";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

const HeroScene = dynamic(() => import("@/components/three/HeroScene"), {
  ssr: false,
  loading: () => <SceneFallback />,
});

const socialLinks = [
  { label: "GitHub", href: siteConfig.githubUrl, icon: Github },
  { label: "LinkedIn", href: siteConfig.linkedinUrl, icon: Linkedin },
  { label: "Email", href: `mailto:${siteConfig.email}`, icon: Mail },
];

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const reduce = usePrefersReducedMotion();
  const isDesktop = useMediaQuery("(min-width: 768px)");

  useEffect(() => {
    if (reduce) return;

    gsap.registerPlugin(ScrollTrigger);
    const context = gsap.context(() => {
      gsap.to(contentRef.current, {
        yPercent: -9,
        opacity: 0.2,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });

      gsap.to(stageRef.current, {
        yPercent: 8,
        scale: 0.96,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });
    }, sectionRef);

    return () => context.revert();
  }, [reduce]);

  return (
    <section
      ref={sectionRef}
      id="home"
      className="relative min-h-[100svh] overflow-hidden hero-aurora"
    >
      <div className="pointer-events-none absolute inset-0 bg-grid mask-radial opacity-[0.55]" />
      <div className="pointer-events-none absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-[#05060a] to-transparent" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-56 bg-gradient-to-t from-[#05060a] to-transparent" />

      <div className="relative mx-auto grid min-h-[100svh] w-full max-w-7xl items-center gap-10 px-5 pb-24 pt-32 sm:px-8 lg:grid-cols-[1.04fr_1fr] lg:gap-4 lg:pb-0 lg:pt-0">
        <div ref={contentRef} className="relative z-10">
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="inline-flex items-center gap-2.5 rounded-full border border-white/10 bg-white/[0.035] px-3.5 py-1.5 backdrop-blur-md"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse-dot" />
            <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-white/55">
              {siteConfig.availability}
            </span>
          </motion.div>

          <motion.p
            initial={reduce ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
            className="mt-8 font-mono text-[11px] uppercase tracking-[0.34em] text-white/40"
          >
            {siteConfig.greeting}
          </motion.p>

          <motion.h1
            initial={reduce ? false : { opacity: 0, y: 26 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
            className="mt-4 text-[clamp(3.3rem,9.6vw,6.6rem)] font-medium leading-[0.9] tracking-[-0.06em]"
          >
            <span className="block text-gradient">Sudarsanam</span>
            <span className="block">
              <span className="font-display italic tracking-[-0.03em] text-gradient-accent">
                Ganesan
              </span>
              <span className="text-accent">.</span>
            </span>
          </motion.h1>

          <motion.div
            initial={reduce ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="mt-7 flex items-center gap-4"
          >
            <span className="h-px w-10 bg-gradient-to-r from-accent to-transparent" />
            <span className="font-mono text-[11px] uppercase tracking-[0.26em] text-white/55">
              Full Stack Developer
            </span>
          </motion.div>

          <motion.p
            initial={reduce ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.27, ease: [0.22, 1, 0.36, 1] }}
            className="mt-6 max-w-xl text-pretty text-[15px] leading-relaxed text-white/55 sm:text-base"
          >
            {siteConfig.intro}
          </motion.p>

          <motion.div
            initial={reduce ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.34, ease: [0.22, 1, 0.36, 1] }}
            className="mt-9 flex flex-wrap items-center gap-3"
          >
            <ButtonLink href="#projects" variant="primary">
              View projects
            </ButtonLink>
            <ButtonLink
              href={siteConfig.resumeUrl}
              target="_blank"
              rel="noreferrer"
              variant="secondary"
              icon="download"
            >
              Download resume
            </ButtonLink>
          </motion.div>

          <motion.div
            initial={reduce ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.42, ease: [0.22, 1, 0.36, 1] }}
            className="mt-10 flex items-center gap-3"
          >
            {socialLinks.map(({ label, href, icon: Icon }) => (
              <a
                key={label}
                href={href}
                target={href.startsWith("http") ? "_blank" : undefined}
                rel={href.startsWith("http") ? "noreferrer" : undefined}
                aria-label={label}
                className="group grid h-10 w-10 place-items-center rounded-full border border-white/10 bg-white/[0.025] text-white/50 transition-all duration-300 hover:-translate-y-0.5 hover:border-white/25 hover:text-white"
              >
                <Icon size={16} />
              </a>
            ))}
            <span className="ml-2 hidden h-px w-12 bg-white/10 sm:block" />
            <span className="hidden font-mono text-[10px] uppercase tracking-[0.2em] text-white/25 sm:block">
              Next.js / Node / Postgres
            </span>
          </motion.div>
        </div>

        <motion.div
          ref={stageRef}
          initial={reduce ? false : { opacity: 0, scale: 0.965 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.1, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          className="relative z-0"
        >
          <div className="relative h-[420px] w-full sm:h-[520px] lg:h-[640px]">
            {isDesktop && !reduce ? <HeroScene /> : <SceneFallback />}
          </div>

          <div className="pointer-events-none absolute -bottom-2 left-2 hidden items-center gap-3 rounded-2xl border border-white/10 bg-[#080a11]/70 px-4 py-3 backdrop-blur-xl sm:flex">
            <span className="grid h-8 w-8 place-items-center rounded-lg border border-accent/20 bg-accent/10 font-mono text-[10px] text-accent">
              {"</>"}
            </span>
            <div>
              <p className="font-mono text-[9px] uppercase tracking-[0.2em] text-white/35">
                Currently exploring
              </p>
              <p className="mt-0.5 text-[12px] text-white/75">
                Applied AI · System design
              </p>
            </div>
          </div>

          <a
            href="#about"
            aria-label="Scroll to about section"
            className="pointer-events-auto absolute -bottom-1 right-3 hidden h-11 w-11 place-items-center rounded-full border border-white/10 bg-[#080a11]/70 text-white/45 backdrop-blur-xl transition-colors hover:text-white lg:grid"
          >
            <ArrowDown size={16} />
          </a>
        </motion.div>
      </div>

      <div className="pointer-events-none absolute inset-x-0 bottom-6 hidden justify-center lg:flex">
        <div className="flex items-center gap-3 font-mono text-[9px] uppercase tracking-[0.3em] text-white/25">
          <span>Scroll to explore</span>
          <span className="h-8 w-px bg-gradient-to-b from-white/30 to-transparent" />
        </div>
      </div>

      <div className="pointer-events-none absolute right-6 top-1/2 hidden -translate-y-1/2 rotate-90 font-mono text-[9px] uppercase tracking-[0.35em] text-white/15 xl:block">
        Portfolio / 2026
      </div>
    </section>
  );
}
