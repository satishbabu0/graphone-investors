import { motion } from "framer-motion";
import { ArrowUpRight, TrendingUp } from "lucide-react";
import { SectionHeader } from "../SectionHeader";
import { activeInvestors } from "@/data/investors";
import { cn } from "@/lib/utils";

export function MostActiveInvestors() {
  return (
    <section className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8 py-10">
      <SectionHeader index="04" title="Most Active Investors" action="See ranking" />
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
        {activeInvestors.map((a, i) => (
          <motion.article
            key={a.shortName}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.45, delay: i * 0.06, ease: [0.22, 1, 0.36, 1] }}
            whileHover={{ y: -4 }}
            className={cn(
              "group relative overflow-hidden rounded-3xl border border-border bg-surface p-5",
              "transition-all duration-300",
              "shadow-[0_1px_2px_rgba(15,23,42,0.04)] hover:shadow-[0_24px_60px_-20px_rgba(15,23,42,0.25)] hover:border-ink/15"
            )}
          >
            {/* hover glow */}
            <div
              aria-hidden
              className="pointer-events-none absolute inset-0 rounded-3xl opacity-0 transition-opacity duration-500 group-hover:opacity-100"
              style={{
                background:
                  "radial-gradient(420px circle at 50% -10%, rgba(99,102,241,0.10), transparent 55%)",
              }}
            />

            {/* Header: logo + active badge */}
            <div className="relative flex items-start justify-between">
              <div className="flex items-center gap-3">
                <div
                  className={cn(
                    "inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br text-white shadow-sm ring-1 ring-black/5",
                    a.logoGradient
                  )}
                >
                  <span className="text-[12px] font-bold tracking-tight">{a.monogram}</span>
                </div>
                <div className="min-w-0">
                  <div className="truncate text-[15px] font-semibold tracking-tight text-ink">
                    {a.name}
                  </div>
                  <div className="text-[11px] text-ink-soft">{a.aum}</div>
                </div>
              </div>
              <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2 py-0.5 text-[10px] font-semibold text-emerald-700 ring-1 ring-emerald-200/70">
                <TrendingUp className="h-3 w-3" /> Active
              </span>
            </div>

            {/* Stats */}
            <div className="relative mt-5 flex items-baseline gap-2">
              <span className="text-[24px] font-bold tracking-tight text-ink tabular-nums">
                {a.portfolioCount.toLocaleString()}
              </span>
              <span className="text-[11.5px] text-ink-soft">portfolio companies</span>
            </div>
            <div className="mt-0.5 text-[12px] text-ink-soft">{a.focus}</div>

            {/* Portfolio company tiles */}
            <div className="relative mt-4 grid grid-cols-3 gap-1.5">
              {a.companies.slice(0, 6).map((c) => (
                <div
                  key={c.name}
                  className="flex h-10 items-center justify-center rounded-lg bg-ink/[0.03] ring-1 ring-ink/5 transition-colors group-hover:bg-ink/[0.05]"
                  title={c.name}
                >
                  <span className={cn("truncate px-1.5 text-[10.5px] font-semibold", c.color)}>
                    {c.name}
                  </span>
                </div>
              ))}
            </div>

            {/* CTA */}
            <div className="relative mt-5 flex items-center justify-between border-t border-border pt-4">
              <span className="text-[11px] font-medium text-ink-soft uppercase tracking-wider">
                Top Tier · Active 2026
              </span>
              <button
                type="button"
                className="inline-flex items-center gap-1 rounded-full bg-ink px-3 py-1.5 text-[11.5px] font-semibold text-white shadow-sm transition-transform duration-300 group-hover:translate-x-0.5"
              >
                View Portfolio
                <ArrowUpRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
