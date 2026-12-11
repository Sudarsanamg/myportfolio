import {
  BrainCircuit,
  Code2,
  Database,
  Server,
  Settings2,
} from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { TiltCard } from "@/components/ui/TiltCard";
import { additionalInterests, skillCategories } from "@/data/skills";

const iconMap = {
  frontend: Code2,
  backend: Server,
  database: Database,
  tools: Settings2,
};

export function Skills() {
  return (
    <section id="skills" className="relative scroll-mt-24 px-5 py-24 sm:px-8 lg:py-32">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/[0.08] to-transparent" />
      <div className="relative mx-auto w-full max-w-7xl">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            index="02"
            eyebrow="Technical stack"
            title={
              <>
                Tools I reach for,{" "}
                <span className="font-display italic text-white/85">
                  and why
                </span>
                .
              </>
            }
            description="A practical stack, not a list of logos. Each layer exists to move a product from an idea to a reliable system."
          />
          <Reveal delay={0.1} className="lg:pb-2">
            <div className="flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.2em] text-white/28">
              <span className="h-px w-8 bg-white/15" />
              Comfortable across the stack
            </div>
          </Reveal>
        </div>

        <div className="mt-14 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {skillCategories.map((category, index) => {
            const Icon = iconMap[category.icon];
            return (
              <Reveal key={category.id} delay={0.05 + index * 0.06}>
                <TiltCard className="h-full">
                  <div className="flex h-full flex-col p-5 sm:p-6">
                    <div className="flex items-start justify-between">
                      <span className="grid h-10 w-10 place-items-center rounded-xl border border-white/10 bg-white/[0.04] text-accent">
                        <Icon size={17} />
                      </span>
                      <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-white/25">
                        0{index + 1} / {category.label}
                      </span>
                    </div>

                    <h3 className="mt-6 text-lg font-medium tracking-tight text-white/90">
                      {category.title}
                    </h3>
                    <p className="mt-2 text-[13px] leading-relaxed text-white/40">
                      {category.summary}
                    </p>

                    <div className="mt-6 flex flex-wrap gap-1.5">
                      {category.skills.map((skill) => (
                        <span
                          key={skill}
                          className="rounded-full border border-white/[0.08] bg-white/[0.03] px-2.5 py-1 text-[11px] text-white/60 transition-colors group-hover:border-white/[0.14] group-hover:text-white/75"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>

                    <div aria-hidden className="mt-auto pt-8">
                      <div className="h-px w-full bg-gradient-to-r from-white/12 via-accent/25 to-transparent" />
                      <div className="mt-2 flex items-center justify-between font-mono text-[8px] uppercase tracking-[0.18em] text-white/15">
                        <span>{category.label}</span>
                        <span>SG / Stack</span>
                      </div>
                    </div>
                  </div>
                </TiltCard>
              </Reveal>
            );
          })}
        </div>

        <Reveal delay={0.15}>
          <div className="mt-4 flex flex-col gap-5 overflow-hidden rounded-2xl border border-white/[0.08] bg-[linear-gradient(120deg,rgba(125,155,255,0.08),rgba(167,139,250,0.04)_45%,transparent)] p-6 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-start gap-4">
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl border border-accent/20 bg-accent/[0.08] text-accent">
                <BrainCircuit size={19} />
              </span>
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/35">
                  Additional interests
                </p>
                <p className="mt-1.5 text-[15px] text-white/75">
                  Where I want to go deeper next.
                </p>
              </div>
            </div>
            <div className="flex flex-wrap gap-2">
              {additionalInterests.map((interest) => (
                <span
                  key={interest}
                  className="rounded-full border border-white/12 bg-white/[0.04] px-3.5 py-1.5 text-[12px] text-white/65"
                >
                  {interest}
                </span>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
