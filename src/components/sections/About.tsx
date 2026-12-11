import Image from "next/image";
import { GraduationCap, Sparkles } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { education, siteConfig } from "@/data/site";

export function About() {
  return (
    <section id="about" className="relative scroll-mt-24 px-5 py-24 sm:px-8 lg:py-32">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(45%_45%_at_15%_40%,rgba(83,104,255,0.06),transparent_70%)]" />
      <div className="relative mx-auto w-full max-w-7xl">
        <SectionHeading
          index="01"
          eyebrow="About"
          title={
            <>
              Engineer by training,{" "}
              <span className="font-display italic text-white/85">
                product thinker
              </span>{" "}
              by habit.
            </>
          }
          description="I like the part of software where product decisions meet engineering constraints — where a clean data model or a well-placed abstraction makes a feature feel effortless."
        />

        <div className="mt-16 grid gap-12 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-5" delay={0.05}>
            <div className="relative mx-auto max-w-md lg:sticky lg:top-28">
              <div className="pointer-events-none absolute -inset-6">
                <div className="absolute inset-0 rounded-[36px] border border-white/[0.05]" />
                <div className="absolute inset-8 rounded-[28px] border border-white/[0.04]" />
                <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-accent/10 blur-3xl" />
                <div className="absolute -bottom-8 -left-8 h-36 w-36 rounded-full bg-violet/10 blur-3xl" />
              </div>

              <div className="relative overflow-hidden rounded-[26px] border border-white/10 bg-[#080a11]">
                <div className="relative aspect-[4/5]">
                  <Image
                    src="/images/Sudarsanam.jpg"
                    alt="Sudarsanam Ganesan"
                    fill
                    sizes="(max-width: 768px) 90vw, 420px"
                    className="object-cover object-top opacity-90 saturate-[0.85]"
                    priority={false}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#05060a] via-[#05060a]/20 to-transparent" />
                  <div className="absolute inset-0 bg-[radial-gradient(80%_50%_at_50%_0%,rgba(83,104,255,0.16),transparent_70%)] mix-blend-screen" />
                  <div className="absolute inset-x-0 bottom-0 p-5">
                    <div className="flex items-center gap-2 font-mono text-[9px] uppercase tracking-[0.22em] text-white/45">
                      <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse-dot" />
                      {siteConfig.availability}
                    </div>
                    <p className="mt-2 text-lg font-medium tracking-tight text-white">
                      {siteConfig.name}
                    </p>
                    <p className="text-[13px] text-white/45">{siteConfig.role}</p>
                  </div>
                </div>
              </div>

              <div className="mt-4 flex items-center justify-between rounded-2xl border border-white/[0.08] bg-white/[0.025] px-4 py-3">
                <div className="flex items-center gap-2.5">
                  <GraduationCap size={15} className="text-accent" />
                  <span className="text-[12px] text-white/60">
                    B.E. Computer Science
                  </span>
                </div>
                <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-white/30">
                  2021 — 2025
                </span>
              </div>
            </div>
          </Reveal>

          <div className="lg:col-span-7">
            <Reveal delay={0.1}>
              <p className="text-pretty text-lg leading-relaxed text-white/70 sm:text-xl sm:leading-relaxed">
                {siteConfig.about}
              </p>
            </Reveal>

            <Reveal delay={0.15}>
              <div className="mt-7 space-y-5 text-[15px] leading-relaxed text-white/50">
                <p>
                  My foundation is a Computer Science degree, but most of what I
                  know has come from building: a Chrome extension that changes how
                  YouTube feels, a directory platform with real location search, and
                  a Shopify preorder app where billing, webhooks, and order state all
                  had to agree.
                </p>
                <p>
                  Lately I&apos;ve been going deeper into backend architecture,
                  relational data modelling, and applied AI — particularly how LLM
                  features can be integrated in a way that feels like part of the
                  product rather than a demo bolted onto it.
                </p>
                <p>
                  I&apos;m early in my career and deliberate about growth: reading
                  codebases, shipping side projects, and learning from people who
                  have built systems at scale.
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.2}>
              <div className="mt-10 grid gap-px overflow-hidden rounded-2xl border border-white/[0.08] bg-white/[0.06] sm:grid-cols-2">
                {siteConfig.focusAreas.map((area, index) => (
                  <div
                    key={area}
                    className="group relative bg-[#070910] p-5 transition-colors duration-300 hover:bg-[#0a0d16]"
                  >
                    <div className="flex items-start justify-between">
                      <span className="font-mono text-[10px] text-accent/70">
                        0{index + 1}
                      </span>
                      <Sparkles
                        size={13}
                        className="text-white/15 transition-colors group-hover:text-accent/60"
                      />
                    </div>
                    <p className="mt-4 text-[14px] font-medium text-white/80">
                      {area}
                    </p>
                  </div>
                ))}
              </div>
            </Reveal>

            <Reveal delay={0.25}>
              <div className="mt-8 rounded-2xl border border-white/[0.08] bg-white/[0.02] p-6">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/30">
                      Education
                    </p>
                    <p className="mt-2 text-[15px] font-medium text-white/85">
                      {education.school}
                    </p>
                    <p className="text-[13px] text-white/45">
                      {education.degree}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-white/30">
                      {education.duration}
                    </p>
                    <p className="mt-2 text-[13px] text-accent/80">
                      {education.grade}
                    </p>
                  </div>
                </div>
                <p className="mt-4 text-[13px] leading-relaxed text-white/40">
                  {education.description}
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
