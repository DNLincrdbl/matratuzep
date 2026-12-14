"use client";

import { useOpenStatus } from "./use-open-status";

export function OpenBadge({ tone = "light" }: { tone?: "light" | "dark" }) {
  const status = useOpenStatus();
  const dark = tone === "dark";
  return (
    <span
      aria-live="polite"
      className={`inline-flex min-h-8 items-center gap-2 text-sm tabular-nums ${
        dark ? "text-ice-100" : "text-ink-2"
      }`}
    >
      <span
        aria-hidden="true"
        className={`size-2 rounded-full ${
          status === null
            ? "bg-ink-3/40"
            : status.open
              ? "bg-emerald-500 shadow-[0_0_0_3px_rgba(16,185,129,0.18)]"
              : dark
                ? "bg-blue-200/60"
                : "bg-ink-3/60"
        }`}
      />
      <span className={status === null ? "opacity-0" : "transition-opacity duration-300"}>
        {status?.text ?? "Nyitvatartás"}
      </span>
    </span>
  );
}
