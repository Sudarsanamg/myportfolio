import { ArrowUpRight, Check, Lock } from "lucide-react";
import { ProjectVisual } from "@/components/projects/ProjectVisual";
import { ArrowLink } from "@/components/ui/Buttons";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { projects } from "@/data/projects";
import { cn } from "@/lib/utils";

const sectionLabels = {
  problem: "The problem",
  built: "What I built",
  implementation: "Implementation",
  challenge: "Engineering challenge",
};

export function Projects() {
  return (
    <section id="projects" className="relative scroll-mt-24 px-5 py-24 sm:px-8 lg:py-32">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/[0.08] to-transparent" />
      <div className="relative mx-auto w-full max-w-7xl">
        <SectionHeading
          index="03"
          eyebrow="Selected work"
          title={
            <>
              Case studies, not{" "}
              <span className="font-display italic text-white/85">screenshots</span>.
            </>
          }
          description="Three projects, the problems they solve, and the engineering decisions behind them. The work, the constraints, and what each one taught me."
        />

        <div className="mt-6">
          {projects.map((project, index) => {
            const reversed = index % 2 === 1;
            const hasLinks = Boolean(
              project.links.github || project.links.live
            );

            return (
              <article
                key={project.id}
                className="border-t border-white/[0.07] py-16 first:border-t-0 lg:py-24"
              >
                <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
                  <Reveal
                    className={cn(
                      "lg:col-span-5",
                      reversed ? "lg:order-2" : "lg:order-1"
                    )}
                  >
                    <div className="lg:sticky lg:top-28">
                      <ProjectVisual variant={project.visual} />
                      <div className="mt-4 flex items-center justify-between px-1 font-mono text-[10px] uppercase tracking-[0.16em] text-white/30">
                        <span>{project.status}</span>
                        <span>{project.kicker}</span>
                      </div>
                    </div>
                  </Reveal>

                  <div
                    className={cn(
                      "lg:col-span-7",
                      reversed ? "lg:order-1" : "lg:order-2"
                    )}
                  >
                    <Reveal>
                      <div className="flex items-center gap-4">
                        <span className="font-mono text-[11px] text-accent/80">
                          {project.index}
                        </span>
                        <span className="h-px w-8 bg-white/15" />
                        <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/30">
                          {project.kicker}
                        </span>
                      </div>

                      <h3 className="mt-4 text-3xl font-medium tracking-[-0.04em] text-white sm:text-4xl lg:text-[2.6rem]">
                        {project.name}
                      </h3>
                      <p className="mt-2 font-display text-xl italic text-white/55 sm:text-2xl">
                        {project.tagline}
                      </p>
                      <p className="mt-5 text-pretty text-[15px] leading-relaxed text-white/55">
                        {project.overview}
                      </p>
                    </Reveal>

                    <Reveal delay={0.05}>
                      <div className="mt-8 rounded-xl border-l-2 border-accent/45 bg-white/[0.02] px-5 py-4">
                        <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/30">
                          {sectionLabels.problem}
                        </p>
                        <p className="mt-2 text-[14px] leading-relaxed text-white/55">
                          {project.problem}
                        </p>
                      </div>
                    </Reveal>

                    <Reveal delay={0.1}>
                      <div className="mt-8 grid gap-8 sm:grid-cols-2">
                        <div>
                          <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/30">
                            {sectionLabels.built}
                          </p>
                          <ul className="mt-4 space-y-2.5">
                            {project.highlights.map((highlight) => (
                              <li
                                key={highlight}
                                className="flex items-start gap-2.5 text-[13px] leading-snug text-white/60"
                              >
                                <span className="mt-0.5 grid h-4 w-4 shrink-0 place-items-center rounded-full border border-accent/25 bg-accent/[0.08] text-accent">
                                  <Check size={9} />
                                </span>
                                {highlight}
                              </li>
                            ))}
                          </ul>
                        </div>
                        <div>
                          <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/30">
                            {sectionLabels.implementation}
                          </p>
                          <p className="mt-4 text-[13px] leading-relaxed text-white/50">
                            {project.implementation}
                          </p>
                        </div>
                      </div>
                    </Reveal>

                    <Reveal delay={0.15}>
                      <div className="mt-8">
                        <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/30">
                          {sectionLabels.challenge}
                        </p>
                        <p className="mt-2 text-[13px] leading-relaxed text-white/50">
                          {project.challenge}
                        </p>
                      </div>

                      <div className="mt-6 flex flex-wrap gap-1.5">
                        {project.stack.map((tech) => (
                          <span
                            key={tech}
                            className="rounded-full border border-white/[0.08] bg-white/[0.025] px-2.5 py-1 font-mono text-[10px] text-white/45"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>

                      <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3">
                        {project.links.github ? (
                          <a
                            href={project.links.github}
                            target="_blank"
                            rel="noreferrer"
                            className="group inline-flex items-center gap-1.5 text-sm font-medium text-white/75 transition-colors hover:text-white"
                          >
                            GitHub
                            <ArrowUpRight
                              size={14}
                              className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                            />
                          </a>
                        ) : null}
                        {project.links.live ? (
                          <a
                            href={project.links.live}
                            target="_blank"
                            rel="noreferrer"
                            className="group inline-flex items-center gap-1.5 text-sm font-medium text-white/75 transition-colors hover:text-white"
                          >
                            Live demo
                            <ArrowUpRight
                              size={14}
                              className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                            />
                          </a>
                        ) : null}
                        {!hasLinks && project.repoNote ? (
                          <span className="inline-flex items-center gap-1.5 text-[12px] text-white/30">
                            <Lock size={12} />
                            {project.repoNote}
                          </span>
                        ) : null}
                        <ArrowLink href="#contact" className="text-white/50">
                          Ask about this project
                        </ArrowLink>
                      </div>
                    </Reveal>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
