"use client";

import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Braces,
  Check,
  Database,
  Network,
  Pause,
  Play,
  Rocket,
  ShieldCheck,
  RotateCcw,
} from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { engineeringFlows } from "@/data/engineering";
import { cn } from "@/lib/utils";

const icons = {
  request: Network,
  api: Braces,
  database: Database,
  auth: ShieldCheck,
  deployment: Rocket,
};

export function Engineering() {
  const [flowId, setFlowId] = useState(engineeringFlows[0].id);
  const [activeStep, setActiveStep] = useState(0);
  const [playing, setPlaying] = useState(false);

  const flow = useMemo(
    () => engineeringFlows.find((item) => item.id === flowId) ?? engineeringFlows[0],
    [flowId]
  );

  useEffect(() => {
    if (!playing) return;

    const timer = window.setInterval(() => {
      setActiveStep((current) => {
        if (current >= flow.steps.length - 1) {
          setPlaying(false);
          return current;
        }
        return current + 1;
      });
    }, 1350);

    return () => window.clearInterval(timer);
  }, [playing, flow.steps.length]);

  function selectFlow(id: string) {
    setFlowId(id);
    setActiveStep(0);
    setPlaying(false);
  }

  function traceFlow() {
    if (activeStep >= flow.steps.length - 1 && !playing) {
      setActiveStep(0);
      setPlaying(true);
      return;
    }
    setPlaying((value) => !value);
  }

  const progress =
    flow.steps.length > 1
      ? (activeStep / (flow.steps.length - 1)) * 100
      : 100;

  return (
    <section
      id="engineering"
      className="relative scroll-mt-24 px-5 py-24 sm:px-8 lg:py-32"
    >
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/[0.08] to-transparent" />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(50%_45%_at_80%_40%,rgba(83,104,255,0.06),transparent_70%)]" />

      <div className="relative mx-auto w-full max-w-7xl">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            index="05"
            eyebrow="Engineering"
            title={
              <>
                How the system{" "}
                <span className="font-display italic text-white/85">
                  actually works
                </span>
                .
              </>
            }
            description="Five interactive views of the layers behind a product. Pick a flow, then trace it step by step — from the browser to the database and back."
          />
          <Reveal delay={0.1} className="lg:pb-2">
            <div className="inline-flex items-center gap-2.5 rounded-full border border-white/10 bg-white/[0.025] px-3.5 py-1.5">
              <span className="h-1.5 w-1.5 rounded-full bg-accent animate-pulse-dot" />
              <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-white/40">
                Interactive walkthrough
              </span>
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.1}>
          <div className="mt-14 overflow-hidden rounded-3xl border border-white/[0.09] bg-[#070910] ring-glow">
            <div className="grid lg:grid-cols-[268px_1fr]">
              <div className="border-b border-white/[0.07] p-3 lg:border-b-0 lg:border-r">
                <div className="flex gap-2 overflow-x-auto lg:flex-col lg:overflow-visible">
                  {engineeringFlows.map((item) => {
                    const Icon = icons[item.id as keyof typeof icons];
                    const isActive = item.id === flowId;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => selectFlow(item.id)}
                        aria-pressed={isActive}
                        className={cn(
                          "group relative flex min-w-[190px] items-center gap-3 rounded-xl px-3.5 py-3 text-left transition-colors duration-300 lg:min-w-0",
                          isActive
                            ? "bg-white/[0.055] text-white"
                            : "text-white/45 hover:bg-white/[0.03] hover:text-white/75"
                        )}
                      >
                        {isActive ? (
                          <motion.span
                            layoutId="engineering-tab"
                            className="absolute inset-0 rounded-xl border border-white/[0.1]"
                            transition={{ type: "spring", stiffness: 320, damping: 32 }}
                          />
                        ) : null}
                        <span
                          className={cn(
                            "relative grid h-8 w-8 shrink-0 place-items-center rounded-lg border",
                            isActive
                              ? "border-accent/30 bg-accent/10 text-accent"
                              : "border-white/[0.08] bg-white/[0.02] text-white/35"
                          )}
                        >
                          <Icon size={14} />
                        </span>
                        <span className="relative flex flex-col">
                          <span className="text-[13px] font-medium">
                            {item.label}
                          </span>
                          <span className="font-mono text-[9px] uppercase tracking-[0.14em] text-white/25">
                            System view
                          </span>
                        </span>
                      </button>
                    );
                  })}
                </div>

                <div className="mt-4 hidden rounded-xl border border-white/[0.06] bg-white/[0.015] p-3.5 lg:block">
                  <p className="font-mono text-[9px] uppercase tracking-[0.18em] text-white/25">
                    Why this matters
                  </p>
                  <p className="mt-2 text-[11px] leading-relaxed text-white/35">
                    Understanding the whole path is what separates adding a
                    component from designing a system.
                  </p>
                </div>
              </div>

              <div className="min-w-0">
                <div className="border-b border-white/[0.07] p-5 sm:p-6">
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div className="max-w-2xl">
                      <div className="flex items-center gap-2 font-mono text-[9px] uppercase tracking-[0.2em] text-white/25">
                        <span className="text-accent">05 / {flow.id}</span>
                        <span className="h-px w-6 bg-white/15" />
                        <span>{flow.label}</span>
                      </div>
                      <h3 className="mt-3 text-xl font-medium tracking-tight text-white/90 sm:text-2xl">
                        {flow.title}
                      </h3>
                      <p className="mt-2 text-[13px] leading-relaxed text-white/45">
                        {flow.description}
                      </p>
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={traceFlow}
                        className="inline-flex items-center gap-2 rounded-full border border-white/12 bg-white/[0.05] px-4 py-2 text-[12px] font-medium text-white/80 transition-colors hover:border-white/25 hover:text-white"
                      >
                        {playing ? <Pause size={13} /> : <Play size={13} />}
                        {playing ? "Pause" : "Trace flow"}
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setActiveStep(0);
                          setPlaying(false);
                        }}
                        aria-label="Reset flow"
                        className="grid h-9 w-9 place-items-center rounded-full border border-white/[0.09] text-white/40 transition-colors hover:border-white/20 hover:text-white"
                      >
                        <RotateCcw size={13} />
                      </button>
                    </div>
                  </div>
                </div>

                <div className="p-5 sm:p-6">
                  <div className="relative">
                    <div className="absolute bottom-2 left-[15px] top-2 w-px bg-white/[0.08]" />
                    <motion.div
                      className="absolute left-[15px] top-2 w-px bg-gradient-to-b from-accent via-accent/70 to-violet/50"
                      animate={{ height: `calc(${progress}% - 16px)` }}
                      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                    />

                    <div className="space-y-1">
                      {flow.steps.map((step, index) => {
                        const isActive = index === activeStep;
                        const isDone = index < activeStep;

                        return (
                          <div key={step.title} className="relative pl-10">
                            <button
                              type="button"
                              onClick={() => {
                                setActiveStep(index);
                                setPlaying(false);
                              }}
                              aria-expanded={isActive}
                              className="group w-full text-left"
                            >
                              <span
                                className={cn(
                                  "absolute left-0 top-1 grid h-[31px] w-[31px] place-items-center rounded-full border font-mono text-[10px] transition-all duration-300",
                                  isActive
                                    ? "border-accent/50 bg-accent text-[#070910] shadow-[0_0_20px_rgba(125,155,255,0.35)]"
                                    : isDone
                                      ? "border-accent/30 bg-accent/10 text-accent"
                                      : "border-white/[0.12] bg-[#070910] text-white/30 group-hover:border-white/25 group-hover:text-white/55"
                                )}
                              >
                                {isDone ? <Check size={13} /> : index + 1}
                              </span>

                              <div className="flex items-center justify-between gap-3 rounded-lg px-2 py-2.5 transition-colors group-hover:bg-white/[0.02]">
                                <span
                                  className={cn(
                                    "text-[13px] font-medium transition-colors sm:text-[14px]",
                                    isActive
                                      ? "text-white"
                                      : "text-white/50 group-hover:text-white/70"
                                  )}
                                >
                                  {step.title}
                                </span>
                                <span className="shrink-0 rounded-full border border-white/[0.07] bg-white/[0.02] px-2 py-0.5 font-mono text-[8px] uppercase tracking-[0.12em] text-white/30">
                                  {step.tag}
                                </span>
                              </div>
                            </button>

                            <AnimatePresence initial={false}>
                              {isActive ? (
                                <motion.div
                                  initial={{ height: 0, opacity: 0 }}
                                  animate={{ height: "auto", opacity: 1 }}
                                  exit={{ height: 0, opacity: 0 }}
                                  transition={{
                                    duration: 0.35,
                                    ease: [0.22, 1, 0.36, 1],
                                  }}
                                  className="overflow-hidden"
                                >
                                  <p className="px-2 pb-3 pt-0.5 text-[12px] leading-relaxed text-white/45 sm:text-[13px]">
                                    {step.detail}
                                  </p>
                                </motion.div>
                              ) : null}
                            </AnimatePresence>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  <div className="mt-6 flex flex-col gap-4 rounded-xl border border-white/[0.07] bg-[#05070d] p-4 sm:flex-row sm:items-center sm:justify-between">
                    <div className="flex min-w-0 items-center gap-2.5">
                      <span className="flex gap-1">
                        <span className="h-1.5 w-1.5 rounded-full bg-emerald-400/80" />
                        <span className="h-1.5 w-1.5 rounded-full bg-accent/60" />
                        <span className="h-1.5 w-1.5 rounded-full bg-violet/60" />
                      </span>
                      <code className="truncate font-mono text-[10px] text-white/45 sm:text-[11px]">
                        {flow.trace}
                      </code>
                    </div>
                    <span className="font-mono text-[9px] uppercase tracking-[0.16em] text-white/20">
                      Step {activeStep + 1} / {flow.steps.length}
                    </span>
                  </div>

                  <p className="mt-4 text-[12px] leading-relaxed text-white/35">
                    {flow.note}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
