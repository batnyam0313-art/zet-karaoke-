"use client";

import { useCountdown } from "@/hooks/useCountdown";

const UNITS = ["days", "hours", "minutes", "seconds"] as const;

export function CountdownTimer({ target, className }: { target: Date; className?: string }) {
  const timeLeft = useCountdown(target);

  return (
    <div className={className}>
      {timeLeft?.expired ? (
        <p className="text-sm font-semibold text-secondary">This offer has ended</p>
      ) : (
        <div className="flex gap-3">
          {UNITS.map((unit) => (
            <div
              key={unit}
              className="flex min-w-[3.5rem] flex-col items-center rounded-xl border border-white/10 bg-black/40 px-2 py-2"
            >
              <span className="font-heading text-xl font-bold text-white tabular-nums">
                {timeLeft ? String(timeLeft[unit]).padStart(2, "0") : "--"}
              </span>
              <span className="text-[10px] uppercase tracking-wider text-white/40">
                {unit}
              </span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
