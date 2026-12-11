import {
  CalendarClock,
  Check,
  Clock3,
  MapPin,
  Play,
  Search,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import type { Project } from "@/data/projects";
import { cn } from "@/lib/utils";

const chrome = {
  healthyscreen: { url: "youtube.com / extension", label: "HealthyScreen" },
  auraweb: { url: "auraweb.app / directory", label: "AuraWeb" },
  preorder: { url: "admin.shopify.com / preorders", label: "Preorder admin" },
} satisfies Record<Project["visual"], { url: string; label: string }>;

function BrowserChrome({ variant }: { variant: Project["visual"] }) {
  return (
    <div className="flex items-center gap-2 border-b border-white/[0.07] bg-white/[0.025] px-3 py-2.5">
      <div className="flex items-center gap-1">
        <span className="h-1.5 w-1.5 rounded-full bg-white/20" />
        <span className="h-1.5 w-1.5 rounded-full bg-white/15" />
        <span className="h-1.5 w-1.5 rounded-full bg-white/10" />
      </div>
      <div className="ml-2 flex flex-1 items-center gap-2 rounded-md border border-white/[0.06] bg-black/20 px-2.5 py-1">
        <span className="h-1 w-1 rounded-full bg-emerald-400/70" />
        <span className="font-mono text-[8px] tracking-tight text-white/35">
          {chrome[variant].url}
        </span>
      </div>
      <span className="hidden font-mono text-[8px] uppercase tracking-[0.16em] text-white/25 sm:block">
        {chrome[variant].label}
      </span>
    </div>
  );
}

function HealthyScreenMock() {
  return (
    <div className="relative h-full w-full p-3">
      <div className="flex h-full gap-2">
        <div className="hidden w-[18%] flex-col gap-2 sm:flex">
          <div className="h-4 w-12 rounded bg-white/10" />
          {[0, 1, 2, 3, 4].map((item) => (
            <div key={item} className="flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-white/12" />
              <span className="h-1.5 flex-1 rounded-full bg-white/8" />
            </div>
          ))}
        </div>

        <div className="flex min-w-0 flex-1 flex-col gap-2">
          <div className="relative overflow-hidden rounded-lg border border-white/[0.08] bg-gradient-to-br from-[#151a2a] to-[#090c14]">
            <div className="flex aspect-[16/8] items-center justify-center">
              <span className="grid h-9 w-9 place-items-center rounded-full border border-white/20 bg-white/10 text-white/60">
                <Play size={13} className="translate-x-[1px]" />
              </span>
            </div>
            <div className="absolute inset-x-3 bottom-2.5 space-y-1.5">
              <div className="h-1.5 w-1/2 rounded-full bg-white/20" />
              <div className="h-1 w-1/3 rounded-full bg-white/10" />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-2">
            {[0, 1].map((item) => (
              <div key={item} className="flex gap-1.5 rounded-md border border-white/[0.06] bg-white/[0.02] p-1.5">
                <span className="h-7 w-12 shrink-0 rounded bg-gradient-to-br from-accent/25 to-violet/10" />
                <span className="flex flex-1 flex-col justify-center gap-1">
                  <span className="h-1.5 w-full rounded-full bg-white/12" />
                  <span className="h-1 w-2/3 rounded-full bg-white/7" />
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="absolute right-3 top-3 w-[54%] max-w-[220px] overflow-hidden rounded-xl border border-white/15 bg-[#0a0e19]/95 shadow-[0_24px_60px_-20px_rgba(0,0,0,0.9)] backdrop-blur-xl sm:w-[46%]">
        <div className="flex items-center justify-between border-b border-white/[0.07] px-3 py-2">
          <div className="flex items-center gap-1.5">
            <span className="grid h-4 w-4 place-items-center rounded bg-accent/15 text-[7px] text-accent">
              H
            </span>
            <span className="text-[9px] font-medium text-white/75">HealthyScreen</span>
          </div>
          <span className="flex h-3 w-5 items-center rounded-full bg-accent/70 p-0.5">
            <span className="ml-auto h-2 w-2 rounded-full bg-white" />
          </span>
        </div>
        <div className="space-y-2.5 p-3">
          <div className="flex items-center gap-2 rounded-lg border border-white/[0.06] bg-white/[0.025] p-2">
            <Clock3 size={11} className="text-accent" />
            <div className="flex-1">
              <p className="text-[8px] text-white/65">Focus schedule</p>
              <p className="font-mono text-[7px] text-white/30">09:00 — 18:00</p>
            </div>
            <span className="font-mono text-[7px] text-emerald-400/80">on</span>
          </div>
          {[
            ["Shorts blocked", true],
            ["Recommendations filtered", true],
            ["Daily limit", true],
          ].map(([label, enabled]) => (
            <div key={String(label)} className="flex items-center justify-between">
              <span className="text-[8px] text-white/45">{label}</span>
              <span
                className={cn(
                  "flex h-2.5 w-4 items-center rounded-full p-0.5",
                  enabled ? "bg-accent/60" : "bg-white/10"
                )}
              >
                <span className="ml-auto h-1.5 w-1.5 rounded-full bg-white/90" />
              </span>
            </div>
          ))}
          <div className="flex items-center gap-1.5 rounded-md border border-violet/20 bg-violet/[0.06] px-2 py-1.5">
            <Sparkles size={9} className="text-violet" />
            <span className="font-mono text-[7px] uppercase tracking-[0.1em] text-violet/80">
              AI classification active
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

function AuraWebMock() {
  return (
    <div className="flex h-full w-full flex-col gap-2 p-3">
      <div className="flex items-center gap-2 rounded-lg border border-white/[0.08] bg-white/[0.025] px-2.5 py-1.5">
        <Search size={10} className="text-white/30" />
        <span className="text-[9px] text-white/35">Find care near you</span>
        <span className="ml-auto flex items-center gap-1 rounded-full border border-white/[0.08] bg-white/[0.03] px-2 py-0.5 font-mono text-[7px] text-white/35">
          <MapPin size={7} />
          Nearby
        </span>
      </div>
      <div className="grid min-h-0 flex-1 grid-cols-5 gap-2">
        <div className="relative col-span-3 overflow-hidden rounded-lg border border-white/[0.08] bg-[#080e18]">
          <div className="absolute inset-0 bg-grid-sm opacity-50" />
          <div className="absolute inset-0 bg-[radial-gradient(60%_60%_at_45%_45%,rgba(83,104,255,0.15),transparent_70%)]" />
          <div className="absolute left-[15%] top-[20%] h-px w-[80%] rotate-[18deg] bg-white/10" />
          <div className="absolute left-[5%] top-[60%] h-px w-[90%] -rotate-[8deg] bg-white/8" />
          <div className="absolute left-[48%] top-[5%] h-[90%] w-px rotate-[12deg] bg-white/8" />
          {[
            { left: "25%", top: "32%", active: false },
            { left: "60%", top: "24%", active: true },
            { left: "46%", top: "62%", active: false },
            { left: "76%", top: "55%", active: false },
          ].map((pin, index) => (
            <span
              key={index}
              className="absolute"
              style={{ left: pin.left, top: pin.top }}
            >
              <span
                className={cn(
                  "absolute -inset-2 rounded-full",
                  pin.active ? "bg-accent/20 animate-pulse-dot" : "bg-white/5"
                )}
              />
              <MapPin
                size={12}
                className={pin.active ? "relative text-accent" : "relative text-white/35"}
              />
            </span>
          ))}
          <div className="absolute inset-x-2 bottom-2 flex items-center justify-between rounded-md border border-white/[0.06] bg-black/30 px-2 py-1">
            <span className="font-mono text-[7px] text-white/30">Geospatial index</span>
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400/80" />
          </div>
        </div>
        <div className="col-span-2 flex flex-col gap-2">
          {[0, 1, 2].map((item) => (
            <div
              key={item}
              className="flex min-h-0 flex-1 flex-col justify-center gap-1.5 rounded-lg border border-white/[0.07] bg-white/[0.025] p-2"
            >
              <div className="flex items-center justify-between">
                <span className="h-1.5 w-10 rounded-full bg-white/15" />
                <span className="rounded-full border border-emerald-400/20 bg-emerald-400/[0.07] px-1.5 py-0.5 font-mono text-[6px] uppercase text-emerald-400/80">
                  verified
                </span>
              </div>
              <span className="h-1 w-full rounded-full bg-white/8" />
              <span className="h-1 w-2/3 rounded-full bg-white/6" />
              <div className="mt-1 flex items-center gap-1">
                <MapPin size={7} className="text-white/25" />
                <span className="h-1 w-8 rounded-full bg-white/10" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function PreorderMock() {
  return (
    <div className="flex h-full w-full">
      <div className="hidden w-9 flex-col items-center gap-2 border-r border-white/[0.06] bg-white/[0.015] py-3 sm:flex">
        <span className="h-4 w-4 rounded bg-emerald-500/20" />
        {[0, 1, 2, 3].map((item) => (
          <span
            key={item}
            className={cn(
              "h-2.5 w-2.5 rounded",
              item === 1 ? "bg-accent/50" : "bg-white/10"
            )}
          />
        ))}
      </div>
      <div className="flex min-w-0 flex-1 flex-col gap-2 p-3">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-[10px] font-medium text-white/75">Preorders</p>
            <p className="font-mono text-[7px] text-white/25">Campaign overview</p>
          </div>
          <span className="rounded-md bg-emerald-500/15 px-2 py-1 text-[7px] font-medium text-emerald-300">
            + New campaign
          </span>
        </div>

        <div className="grid grid-cols-3 gap-1.5">
          {[
            { label: "Active", icon: CalendarClock },
            { label: "Scheduled", icon: Clock3 },
            { label: "Paid", icon: ShieldCheck },
          ].map(({ label, icon: Icon }) => (
            <div
              key={label}
              className="rounded-lg border border-white/[0.07] bg-white/[0.025] p-2"
            >
              <Icon size={9} className="text-accent/70" />
              <p className="mt-1.5 text-[7px] text-white/35">{label}</p>
              <div className="mt-1 h-1.5 w-8 rounded-full bg-white/15" />
            </div>
          ))}
        </div>

        <div className="flex min-h-0 flex-1 gap-2">
          <div className="flex flex-1 flex-col justify-end rounded-lg border border-white/[0.07] bg-white/[0.015] p-2">
            <div className="flex h-full items-end gap-1">
              {[38, 55, 42, 68, 50, 76, 60, 84, 58, 72].map((height, index) => (
                <span
                  key={index}
                  className={cn(
                    "flex-1 rounded-t-sm",
                    index > 6
                      ? "bg-gradient-to-t from-violet/20 to-violet/70"
                      : "bg-gradient-to-t from-accent/15 to-accent/60"
                  )}
                  style={{ height: `${height}%` }}
                />
              ))}
            </div>
            <div className="mt-1.5 flex justify-between">
              <span className="h-1 w-5 rounded-full bg-white/8" />
              <span className="h-1 w-5 rounded-full bg-white/8" />
              <span className="h-1 w-5 rounded-full bg-white/8" />
            </div>
          </div>

          <div className="hidden w-[42%] flex-col gap-1.5 rounded-lg border border-white/[0.07] bg-white/[0.015] p-2 sm:flex">
            <div className="flex justify-between font-mono text-[6px] uppercase tracking-[0.12em] text-white/20">
              <span>Order</span>
              <span>Status</span>
            </div>
            {[
              ["#PR-1042", "Paid"],
              ["#PR-1041", "Partial"],
              ["#PR-1040", "Paid"],
              ["#PR-1039", "Pending"],
            ].map(([order, status]) => (
              <div
                key={order}
                className="flex items-center justify-between border-t border-white/[0.05] py-1"
              >
                <span className="font-mono text-[7px] text-white/35">{order}</span>
                <span
                  className={cn(
                    "rounded-full px-1.5 py-0.5 font-mono text-[6px]",
                    status === "Paid" && "bg-emerald-400/10 text-emerald-300/80",
                    status === "Partial" && "bg-amber-400/10 text-amber-300/80",
                    status === "Pending" && "bg-white/8 text-white/40"
                  )}
                >
                  {status}
                </span>
              </div>
            ))}
            <div className="mt-auto flex items-center gap-1 border-t border-white/[0.05] pt-1.5">
              <Check size={7} className="text-emerald-400/70" />
              <span className="font-mono text-[6px] text-white/25">Webhook synced</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function ProjectVisual({ variant }: { variant: Project["visual"] }) {
  return (
    <div className="group/visual relative overflow-hidden rounded-[24px] border border-white/10 bg-[#070910] p-2 ring-glow">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(70%_50%_at_50%_0%,rgba(83,104,255,0.12),transparent_70%)]" />
      <div className="relative overflow-hidden rounded-[18px] border border-white/[0.08] bg-[#080b13]">
        <BrowserChrome variant={variant} />
        <div
          aria-hidden
          className="relative aspect-[4/3] overflow-hidden bg-[radial-gradient(60%_60%_at_50%_30%,#0b1020,#060810_75%)]"
        >
          <div className="absolute inset-0 bg-grid-sm opacity-25" />
          {variant === "healthyscreen" ? <HealthyScreenMock /> : null}
          {variant === "auraweb" ? <AuraWebMock /> : null}
          {variant === "preorder" ? <PreorderMock /> : null}
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#05060a]/30 via-transparent to-transparent" />
        </div>
      </div>
      <div className="flex items-center justify-between px-2 pb-1 pt-2.5">
        <span className="font-mono text-[8px] uppercase tracking-[0.18em] text-white/25">
          Interface study
        </span>
        <span className="font-mono text-[8px] uppercase tracking-[0.18em] text-white/20">
          SG / {chrome[variant].label}
        </span>
      </div>
    </div>
  );
}
