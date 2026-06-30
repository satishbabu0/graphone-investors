import { motion } from "framer-motion";
import { ArrowUpRight, TrendingUp } from "lucide-react";
import { SectionHeader } from "../SectionHeader";
import { backedWinners } from "@/data/investors";
import { cn } from "@/lib/utils";

export function BackedWinners() {
  return (
    <section className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8 py-10">
      <SectionHeader index="05" title="Investors Backing Winners" action="See all winners" />
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5">
        {backedWinners.map((w, i) => (
          <motion.article
            key={w.company}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.5, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
            whileHover={{ y: -4 }}
            className={cn(
              "group relative overflow-hidden rounded-3xl border border-border bg-surface p-6",
              "transition-all duration-300",
              "shadow-[0_1px_2px_rgba(15,23,42,0.04)] hover:shadow-[0_30px_70px_-20px_rgba(15,23,42,0.25)] hover:border-ink/15"
            )}
          >
            {/* hover glow */}
            <div
              aria-hidden
              className="pointer-events-none absolute inset-0 rounded-3xl opacity-0 transition-opacity duration-500 group-hover:opacity-100"
              style={{
                background:
                  "radial-gradient(500px circle at 50% -20%, rgba(244,63,94,0.10), transparent 55%)",
              }}
            />

            {/* Company header */}
            <div className="relative flex items-start justify-between">
              <div className="flex items-center gap-3">
                <div
                  className={cn(
                    "relative flex h-14 w-14 items-center justify-center overflow-hidden rounded-2xl bg-gradient-to-br text-white shadow-lg ring-1 ring-black/5",
                    w.logoGradient
                  )}
                >
                  <span className="text-[20px] font-bold tracking-tight">{w.monogram}</span>
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,0.35),transparent_60%)]" />
                </div>
                <div className="min-w-0">
                  <div className="text-[18px] font-bold tracking-tight text-ink">{w.company}</div>
                  <div className="truncate text-[11.5px] text-ink-soft">{w.tagline}</div>
                </div>
              </div>
              <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2 py-0.5 text-[10px] font-semibold text-emerald-700 ring-1 ring-emerald-200/70">
                <TrendingUp className="h-3 w-3" /> Winner
              </span>
            </div>

            {/* Badges */}
            <div className="relative mt-5 flex flex-wrap items-center gap-1.5">
              <span className="inline-flex items-center rounded-full bg-ink/[0.04] px-2.5 py-1 text-[10.5px] font-semibold text-ink ring-1 ring-ink/5">
                {w.valuation} valuation
              </span>
              <span className="inline-flex items-center rounded-full bg-ink/[0.04] px-2.5 py-1 text-[10.5px] font-semibold text-ink-soft ring-1 ring-ink/5">
                {w.lastRound}
              </span>
            </div>

            {/* Backed by */}
            <div className="relative mt-5">
              <div className="text-[10.5px] font-semibold tracking-wider text-ink-soft uppercase">
                Backed by
              </div>
              <ul className="mt-3 space-y-2">
                {w.investors.map((inv) => (
                  <li
                    key={inv.name}
                    className="flex items-center justify-between rounded-xl bg-ink/[0.025] px-3 py-2 ring-1 ring-ink/5 transition-colors hover:bg-ink/[0.05]"
                  >
                    <div className="flex items-center gap-2.5">
                      <span
                        className={cn(
                          "inline-flex h-7 w-7 items-center justify-center rounded-lg bg-gradient-to-br text-white text-[10.5px] font-bold shadow-sm ring-1 ring-black/5",
                          inv.gradient
                        )}
                      >
                        {inv.monogram}
                      </span>
                      <span className="text-[13px] font-semibold text-ink">{inv.name}</span>
                    </div>
                    <span className="text-[10.5px] font-medium text-ink-soft">Lead</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* CTA */}
            <div className="relative mt-5 flex items-center justify-between border-t border-border pt-4">
              <span className="text-[11px] font-medium text-ink-soft uppercase tracking-wider">
                {w.investors.length} lead investors
              </span>
              <button
                type="button"
                className="inline-flex items-center gap-1 rounded-full bg-ink px-3 py-1.5 text-[11.5px] font-semibold text-white shadow-sm transition-transform duration-300 group-hover:translate-x-0.5"
              >
                See cap table
                <ArrowUpRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
