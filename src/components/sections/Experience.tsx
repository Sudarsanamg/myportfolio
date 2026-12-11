import { Briefcase, Download, GraduationCap, Laptop } from "lucide-react";
import { ButtonLink } from "@/components/ui/Buttons";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { experiences } from "@/data/experience";
import type { Experience as ExperienceType } from "@/data/experience";
import { siteConfig } from "@/data/site";

const typeIcon = {
  Work: Briefcase,
  Freelance: Laptop,
  Education: GraduationCap,
};

const typeStyle = {
  Work: "border-accent/25 bg-accent/[0.08] text-accent",
  Freelance: "border-cyan/20 bg-cyan/[0.06] text-cyan",
  Education: "border-violet/25 bg-violet/[0.07] text-violet",
};

function TimelineItem({
  experience,
  index,
}: {
  experience: ExperienceType;
  index: number;
}) {
  const Icon = typeIcon[experience.type];

  return (
    <li className="relative pb-12 pl-8 last:pb-0 sm:pl-10">
      <span className="absolute left-0 top-1.5 grid h-4 w-4 -translate-x-1/2 place-items-center rounded-full border border-white/20 bg-[#05060a]">
        <span className="h-1.5 w-1.5 rounded-full bg-accent" />
      </span>

      <Reveal delay={index * 0.06}>
        <div className="group rounded-2xl border border-white/[0.08] bg-white/[0.018] p-5 transition-colors duration-500 hover:border-white/[0.16] sm:p-6">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <span
                className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 font-mono text-[9px] uppercase tracking-[0.16em] ${typeStyle[experience.type]}`}
              >
                <Icon size={10} />
                {experience.type}
              </span>
              <h3 className="mt-3 text-lg font-medium tracking-tight text-white/90 sm:text-xl">
                {experience.role}
              </h3>
              <p className="mt-1 text-[13px] text-white/45">
                {experience.company}
              </p>
            </div>
            <span className="rounded-full border border-white/[0.08] bg-white/[0.025] px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.12em] text-white/35">
              {experience.start} — {experience.end}
            </span>
          </div>

          <p className="mt-4 text-[13px] leading-relaxed text-white/50">
            {experience.description}
          </p>

          {experience.highlights ? (
            <ul className="mt-4 space-y-2">
              {experience.highlights.map((highlight) => (
                <li
                  key={highlight}
                  className="flex items-start gap-2.5 text-[12px] leading-snug text-white/45"
                >
                  <span className="mt-[7px] h-1 w-1 shrink-0 rounded-full bg-accent/60" />
                  {highlight}
                </li>
              ))}
            </ul>
          ) : null}

          <div className="mt-5 flex flex-wrap gap-1.5">
            {experience.stack.map((tech) => (
              <span
                key={tech}
                className="rounded-full border border-white/[0.07] bg-white/[0.02] px-2 py-0.5 font-mono text-[9px] text-white/35"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
      </Reveal>
    </li>
  );
}

export function Experience() {
  return (
    <section
      id="experience"
      className="relative scroll-mt-24 px-5 py-24 sm:px-8 lg:py-32"
    >
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/[0.08] to-transparent" />
      <div className="relative mx-auto grid w-full max-w-7xl gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-4">
          <div className="lg:sticky lg:top-28">
            <SectionHeading
              index="04"
              eyebrow="Experience"
              title={
                <>
                  A short track record,{" "}
                  <span className="font-display italic text-white/85">
                    real constraints
                  </span>
                  .
                </>
              }
              description="Internship work, independent projects, and the education that started it. I'm early in my career and clear about the direction."
            />
            <div className="mt-8 flex flex-wrap gap-3">
              <ButtonLink
                href={siteConfig.resumeUrl}
                target="_blank"
                rel="noreferrer"
                variant="secondary"
                icon="download"
              >
                Download resume
              </ButtonLink>
              <ButtonLink href="#contact" variant="ghost">
                Get in touch
              </ButtonLink>
            </div>
            <div className="mt-8 flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.18em] text-white/25">
              <Download size={12} />
              Resume available as PDF
            </div>
          </div>
        </div>

        <div className="lg:col-span-8">
          <ol className="relative ml-1 border-l border-white/[0.09]">
            {experiences.map((experience, index) => (
              <TimelineItem
                key={experience.id}
                experience={experience}
                index={index}
              />
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
