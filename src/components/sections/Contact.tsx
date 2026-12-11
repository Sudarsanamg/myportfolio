"use client";

import { useState } from "react";
import {
  ArrowUpRight,
  Check,
  Copy,
  FileText,
  Github,
  Linkedin,
  Mail,
  Send,
} from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { siteConfig } from "@/data/site";

type FormState = "idle" | "sending" | "success" | "error";

const socialLinks = [
  {
    label: "GitHub",
    detail: "Code and experiments",
    href: siteConfig.githubUrl,
    icon: Github,
  },
  {
    label: "LinkedIn",
    detail: "Professional profile",
    href: siteConfig.linkedinUrl,
    icon: Linkedin,
  },
  {
    label: "Resume",
    detail: "A one-page overview",
    href: siteConfig.resumeUrl,
    icon: FileText,
  },
];

function ContactOrbit() {
  return (
    <div
      aria-hidden
      className="relative mx-auto aspect-square w-full max-w-[340px]"
    >
      <div className="absolute inset-[8%] rounded-full bg-[radial-gradient(circle,rgba(83,104,255,0.16),transparent_68%)] blur-2xl" />
      <div className="absolute inset-[18%] rounded-full border border-white/[0.07] animate-spin-slow">
        <span className="absolute left-1/2 top-0 h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent shadow-[0_0_16px_rgba(125,155,255,0.8)]" />
        <span className="absolute bottom-[12%] right-[8%] h-1.5 w-1.5 rounded-full bg-violet/80" />
      </div>
      <div className="absolute inset-[27%] rounded-full border border-white/[0.06] animate-spin-slower">
        <span className="absolute left-0 top-1/2 h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-cyan/80 shadow-[0_0_12px_rgba(125,211,252,0.7)]" />
        <span className="absolute right-[16%] top-[10%] h-1 w-1 rounded-full bg-white/40" />
      </div>
      <div className="absolute inset-[36%] rounded-full border border-white/[0.08] bg-white/[0.02] backdrop-blur-sm" />
      <div className="absolute inset-0 grid place-items-center">
        <div className="relative grid h-24 w-24 place-items-center rounded-full border border-white/12 bg-[#070910]/80 text-center shadow-[0_0_50px_-12px_rgba(83,104,255,0.6)] backdrop-blur-xl">
          <div>
            <p className="font-mono text-[7px] uppercase tracking-[0.24em] text-white/35">
              Open to
            </p>
            <p className="mt-1 font-display text-xl italic text-white/90">
              build
            </p>
          </div>
          <span className="absolute -right-1 top-3 h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse-dot" />
        </div>
      </div>
      <div className="absolute bottom-[6%] left-1/2 -translate-x-1/2 rounded-full border border-white/[0.08] bg-white/[0.025] px-2.5 py-1 font-mono text-[8px] uppercase tracking-[0.18em] text-white/30 backdrop-blur-md">
        Let&rsquo;s talk
      </div>
    </div>
  );
}

export function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: "",
    website: "",
  });
  const [state, setState] = useState<FormState>("idle");
  const [feedback, setFeedback] = useState("");
  const [copied, setCopied] = useState(false);

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(siteConfig.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setFeedback("Copy failed — please select the address manually.");
    }
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (state === "sending") return;

    setState("sending");
    setFeedback("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...form,
          subject: "Portfolio enquiry",
        }),
      });

      const result = (await response.json()) as {
        ok?: boolean;
        error?: string;
      };

      if (!response.ok || !result.ok) {
        throw new Error(
          result.error ?? "The message could not be sent. Please try email."
        );
      }

      setState("success");
      setFeedback("Message sent. Thanks for reaching out — I'll get back to you.");
      setForm({ name: "", email: "", message: "", website: "" });
    } catch (error) {
      setState("error");
      setFeedback(
        error instanceof Error
          ? error.message
          : "Something went wrong. Please email me directly."
      );
    }
  }

  return (
    <section
      id="contact"
      className="relative scroll-mt-24 overflow-hidden px-5 py-24 sm:px-8 lg:py-32"
    >
      <div className="pointer-events-none absolute inset-0 hero-aurora opacity-80" />
      <div className="pointer-events-none absolute inset-0 bg-grid mask-radial opacity-30" />
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/[0.08] to-transparent" />

      <div className="relative mx-auto w-full max-w-7xl">
        <Reveal>
          <div className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.28em] text-white/40">
            <span className="text-accent">06</span>
            <span className="h-px w-8 bg-white/15" />
            <span>Contact</span>
          </div>
          <h2 className="mt-5 max-w-4xl text-balance text-4xl font-medium tracking-[-0.04em] text-white sm:text-6xl lg:text-[4.2rem] lg:leading-[1.02]">
            Have an{" "}
            <span className="font-display italic text-gradient-accent">
              interesting
            </span>{" "}
            project in mind?
          </h2>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-white/50 sm:text-lg">
            I&apos;m open to full-time roles, freelance work, and conversations
            about backend architecture or applied AI. The fastest way to reach me
            is email — or use the form.
          </p>
        </Reveal>

        <div className="mt-14 grid gap-8 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-5">
            <Reveal delay={0.05}>
              <ContactOrbit />
            </Reveal>

            <Reveal delay={0.1}>
              <div className="mt-6 rounded-2xl border border-white/[0.09] bg-white/[0.025] p-5 backdrop-blur-md">
                <p className="font-mono text-[9px] uppercase tracking-[0.2em] text-white/30">
                  Direct
                </p>
                <div className="mt-2.5 flex flex-wrap items-center gap-3">
                  <a
                    href={`mailto:${siteConfig.email}`}
                    className="group inline-flex items-center gap-2 text-[15px] font-medium text-white/85 transition-colors hover:text-white"
                  >
                    <Mail size={15} className="text-accent" />
                    {siteConfig.email}
                  </a>
                  <button
                    type="button"
                    onClick={copyEmail}
                    aria-label="Copy email address"
                    className="grid h-8 w-8 place-items-center rounded-lg border border-white/[0.09] text-white/40 transition-colors hover:border-white/25 hover:text-white"
                  >
                    {copied ? (
                      <Check size={13} className="text-emerald-400" />
                    ) : (
                      <Copy size={13} />
                    )}
                  </button>
                  <span
                    aria-live="polite"
                    className="font-mono text-[9px] uppercase tracking-[0.14em] text-emerald-400/80"
                  >
                    {copied ? "Copied" : ""}
                  </span>
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.15}>
              <div className="mt-3 grid gap-2">
                {socialLinks.map(({ label, detail, href, icon: Icon }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noreferrer"
                    className="group flex items-center justify-between rounded-xl border border-white/[0.07] bg-white/[0.015] px-4 py-3 transition-colors hover:border-white/[0.16] hover:bg-white/[0.03]"
                  >
                    <div className="flex items-center gap-3">
                      <span className="grid h-8 w-8 place-items-center rounded-lg border border-white/[0.08] bg-white/[0.03] text-white/45 transition-colors group-hover:text-accent">
                        <Icon size={14} />
                      </span>
                      <div>
                        <p className="text-[13px] font-medium text-white/70">
                          {label}
                        </p>
                        <p className="text-[10px] text-white/30">{detail}</p>
                      </div>
                    </div>
                    <ArrowUpRight
                      size={15}
                      className="text-white/20 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-white/60"
                    />
                  </a>
                ))}
              </div>
            </Reveal>
          </div>

          <Reveal delay={0.1} className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              className="relative overflow-hidden rounded-3xl border border-white/[0.1] bg-[#080a11]/80 p-5 backdrop-blur-xl ring-glow sm:p-7"
            >
              <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-accent/40 to-transparent" />
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-mono text-[9px] uppercase tracking-[0.22em] text-white/30">
                    Send a message
                  </p>
                  <p className="mt-1 text-sm text-white/55">
                    Tell me what you&apos;re building.
                  </p>
                </div>
                <span className="grid h-9 w-9 place-items-center rounded-full border border-white/10 bg-white/[0.03] text-accent">
                  <Send size={14} />
                </span>
              </div>

              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                <label className="flex flex-col gap-1.5">
                  <span className="font-mono text-[9px] uppercase tracking-[0.16em] text-white/35">
                    Name
                  </span>
                  <input
                    type="text"
                    name="name"
                    required
                    autoComplete="name"
                    value={form.name}
                    onChange={(event) =>
                      setForm((current) => ({
                        ...current,
                        name: event.target.value,
                      }))
                    }
                    placeholder="Your name"
                    className="rounded-xl border border-white/[0.09] bg-white/[0.025] px-4 py-3 text-[14px] text-white/85 placeholder:text-white/20 transition-colors focus:border-accent/50 focus:bg-white/[0.04] focus:outline-none"
                  />
                </label>

                <label className="flex flex-col gap-1.5">
                  <span className="font-mono text-[9px] uppercase tracking-[0.16em] text-white/35">
                    Email
                  </span>
                  <input
                    type="email"
                    name="email"
                    required
                    autoComplete="email"
                    value={form.email}
                    onChange={(event) =>
                      setForm((current) => ({
                        ...current,
                        email: event.target.value,
                      }))
                    }
                    placeholder="you@company.com"
                    className="rounded-xl border border-white/[0.09] bg-white/[0.025] px-4 py-3 text-[14px] text-white/85 placeholder:text-white/20 transition-colors focus:border-accent/50 focus:bg-white/[0.04] focus:outline-none"
                  />
                </label>
              </div>

              <label className="mt-4 flex flex-col gap-1.5">
                <span className="font-mono text-[9px] uppercase tracking-[0.16em] text-white/35">
                  Message
                </span>
                <textarea
                  name="message"
                  required
                  rows={5}
                  value={form.message}
                  onChange={(event) =>
                    setForm((current) => ({
                      ...current,
                      message: event.target.value,
                    }))
                  }
                  placeholder="A little context about the project, role, or idea…"
                  className="resize-none rounded-xl border border-white/[0.09] bg-white/[0.025] px-4 py-3 text-[14px] leading-relaxed text-white/85 placeholder:text-white/20 transition-colors focus:border-accent/50 focus:bg-white/[0.04] focus:outline-none"
                />
              </label>

              <div className="hidden" aria-hidden>
                <label>
                  Website
                  <input
                    type="text"
                    name="website"
                    tabIndex={-1}
                    autoComplete="off"
                    value={form.website}
                    onChange={(event) =>
                      setForm((current) => ({
                        ...current,
                        website: event.target.value,
                      }))
                    }
                  />
                </label>
              </div>

              <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <p
                  aria-live="polite"
                  className="min-h-[18px] text-[11px] leading-snug text-white/40"
                >
                  {feedback}
                </p>
                <button
                  type="submit"
                  disabled={state === "sending"}
                  className="group inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-white px-6 py-3 text-[13px] font-medium text-[#07080d] transition-colors hover:bg-accent-soft disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {state === "sending" ? "Sending…" : "Send message"}
                  <Send
                    size={13}
                    className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </button>
              </div>

              <p className="mt-4 border-t border-white/[0.06] pt-4 font-mono text-[9px] uppercase tracking-[0.14em] text-white/20">
                No newsletters. No spam. Just a reply.
              </p>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
