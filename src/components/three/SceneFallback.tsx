import { cn } from "@/lib/utils";

const screenLines = [
  [34, 62, 18],
  [22, 74, 40],
  [46, 28, 56],
  [18, 52, 34],
  [64, 22, 44],
  [30, 48, 24],
  [40, 70, 14],
];

const keys = Array.from({ length: 42 });

export function SceneFallback({ className }: { className?: string }) {
  return (
    <div
      role="img"
      aria-label="Static preview of a dark developer workspace with dual monitors, a keyboard, and floating technical elements"
      className={cn(
        "relative h-full w-full overflow-hidden rounded-[26px] border border-white/10 bg-[#070910] ring-glow",
        className
      )}
    >
      <div className="absolute inset-0 bg-grid-sm opacity-40 mask-radial" />
      <div className="absolute inset-0 bg-[radial-gradient(60%_55%_at_50%_38%,rgba(80,106,255,0.2),transparent_70%)]" />
      <div className="absolute -left-10 top-8 h-40 w-40 rounded-full bg-violet/15 blur-3xl" />
      <div className="absolute -right-8 bottom-10 h-48 w-48 rounded-full bg-accent/15 blur-3xl" />

      <div className="absolute left-5 top-5 flex items-center gap-2 font-mono text-[9px] uppercase tracking-[0.24em] text-white/35">
        <span className="h-1.5 w-1.5 rounded-full bg-accent animate-pulse-dot" />
        Workspace preview
      </div>
      <div className="absolute right-5 top-5 font-mono text-[9px] uppercase tracking-[0.24em] text-white/25">
        Static / WebGL off
      </div>

      <div className="absolute inset-x-[8%] top-[24%] flex items-end justify-center gap-[3%]">
        {[0, 1].map((monitor) => (
          <div
            key={monitor}
            className={cn(
              "relative w-[43%] rounded-lg border border-white/15 bg-[#0b0e17] p-[3px] shadow-[0_24px_50px_-20px_rgba(0,0,0,0.9)]",
              monitor === 0 ? "translate-y-2 -rotate-1" : "-translate-y-1 rotate-1"
            )}
          >
            <div className="relative aspect-[16/10] overflow-hidden rounded-[5px] border border-white/[0.07] bg-[#060810]">
              <div className="absolute inset-x-0 top-0 flex h-4 items-center gap-1 border-b border-white/[0.06] bg-white/[0.03] px-2">
                <span className="h-1 w-1 rounded-full bg-rose-400/60" />
                <span className="h-1 w-1 rounded-full bg-amber-300/60" />
                <span className="h-1 w-1 rounded-full bg-emerald-300/60" />
              </div>
              <div className="absolute inset-x-2.5 top-6 flex flex-col gap-[5px]">
                {screenLines.map((line, index) => (
                  <div key={index} className="flex items-center gap-1">
                    <span className="h-[3px] w-2 rounded-full bg-white/10" />
                    <span
                      className={cn(
                        "h-[3px] rounded-full",
                        index % 4 === 1 ? "bg-violet/70" : "bg-accent/55"
                      )}
                      style={{ width: `${line[0]}%` }}
                    />
                    <span
                      className="h-[3px] rounded-full bg-cyan/35"
                      style={{ width: `${line[1] / 2}%` }}
                    />
                  </div>
                ))}
              </div>
              <div
                className={cn(
                  "absolute left-2.5 top-6 h-[3px] rounded-full",
                  monitor === 0 ? "bg-accent/50" : "bg-violet/50"
                )}
                style={{ width: "30%", transform: "translateY(72px)" }}
              />
              <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-accent/[0.06]" />
            </div>
            <div className="mx-auto mt-2 h-5 w-1 rounded-b bg-white/10" />
            <div className="mx-auto h-1 w-10 rounded-full bg-white/10" />
          </div>
        ))}
      </div>

      <div className="absolute inset-x-[18%] bottom-[16%]">
        <div className="mx-auto h-6 w-[46%] rounded-md border border-white/10 bg-[#0d111b] shadow-lg" />
        <div className="mx-auto mt-1 grid w-[58%] grid-cols-12 gap-[2px] rounded-md border border-white/10 bg-[#0b0e16] p-1.5 shadow-[0_20px_40px_-20px_rgba(0,0,0,0.9)]">
          {keys.map((_, index) => (
            <span
              key={index}
              className={cn(
                "h-1.5 rounded-[1px]",
                index % 11 === 0 ? "bg-accent/40" : "bg-white/12"
              )}
            />
          ))}
        </div>
        <div className="mx-auto mt-3 h-1 w-[86%] rounded-full bg-gradient-to-r from-transparent via-accent/25 to-transparent" />
      </div>

      <div className="absolute left-[12%] top-[16%] rounded-lg border border-white/10 bg-white/[0.04] px-2.5 py-1.5 font-mono text-[10px] text-accent/80 backdrop-blur-md animate-float-slow">
        &lt;/&gt;
      </div>
      <div className="absolute right-[10%] top-[20%] rounded-lg border border-violet/20 bg-violet/[0.07] px-2.5 py-1.5 font-mono text-[10px] text-violet/80 backdrop-blur-md animate-float-slow [animation-delay:1.4s]">
        API
      </div>
      <div className="absolute right-[20%] bottom-[34%] rounded-lg border border-cyan/20 bg-cyan/[0.06] px-2.5 py-1.5 font-mono text-[10px] text-cyan/80 backdrop-blur-md animate-float-slow [animation-delay:2.6s]">
        SQL
      </div>

      <div className="absolute inset-x-6 bottom-5 flex items-center justify-between font-mono text-[9px] uppercase tracking-[0.2em] text-white/25">
        <span>React · Node · Postgres</span>
        <span>SG / 01</span>
      </div>
    </div>
  );
}
