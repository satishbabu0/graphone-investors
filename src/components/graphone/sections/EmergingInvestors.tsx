import { motion } from "framer-motion";
import { ArrowUpRight, BookOpen, Sparkles, Atom, Globe, Compass, type LucideIcon } from "lucide-react";
import { SectionHeader } from "../SectionHeader";
import { emergingInvestors } from "@/data/investors";
import { cn } from "@/lib/utils";

const ICONS: Record<string, LucideIcon> = { BookOpen, Sparkles, Atom, Globe, Compass };

export function EmergingInvestors() {
  return (
    <section className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8 py-10">
      <SectionHeader index="07" title="Emerging Investors" action="View all emerging" />
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        {emergingInvestors.map((e, i) => {
          const Icon = ICONS[e.icon] ?? Sparkles;
          return (
            <motion.article
              key={e.id}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.45, delay: i * 0.05, ease: [0.22, 1, 0.36, 1] }}
              whileHover={{ y: -4 }}
              className={cn(
                "group relative overflow-hidden rounded-2xl border border-border bg-surface p-5",
                "transition-all duration-300 cursor-pointer",
                "shadow-[0_1px_2px_rgba(15,23,42,0.04)] hover:shadow-[0_24px_60px_-20px_rgba(15,23,42,0.25)] hover:border-ink/15"
              )}
            >
              <div
                aria-hidden
                className="pointer-events-none absolute inset-0 rounded-2xl opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                style={{
                  background:
                    "radial-gradient(360px circle at 50% 0%, rgba(139,92,246,0.10), transparent 60%)",
                }}
              />

              <div className="relative flex items-start justify-between">
                <div
                  className={cn(
                    "relative flex h-11 w-11 items-center justify-center overflow-hidden rounded-xl bg-gradient-to-br text-white shadow-sm ring-1 ring-black/5",
                    e.gradient
                  )}
                >
                  <span className="text-[12px] font-bold tracking-tight">{e.monogram}</span>
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,0.35),transparent_60%)]" />
                </div>
                <span className="inline-flex h-7 w-7 items-center justify-center rounded-md text-ink-soft transition-colors group-hover:text-ink">
                  <Icon className="h-3.5 w-3.5" />
                </span>
              </div>

              <div className="relative mt-5">
                <div className="text-[14px] font-semibold tracking-tight text-ink leading-snug">
                  {e.name}
                </div>
                <div className="mt-2 inline-flex items-center rounded-full bg-ink/[0.04] px-2 py-0.5 text-[10px] font-semibold text-ink ring-1 ring-ink/5">
                  {e.stage}
                </div>
                <p className="mt-3 text-[11.5px] text-ink-soft leading-relaxed line-clamp-2">
                  {e.focus}
                </p>
              </div>

              <div className="relative mt-4 flex items-center justify-between border-t border-border pt-3">
                <div>
                  <div className="text-[9.5px] font-semibold tracking-wider text-ink-soft uppercase">
                    Check size
                  </div>
                  <div className="text-[11.5px] font-semibold text-ink tabular-nums">
                    {e.checkSize}
                  </div>
                </div>
                <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-ink/[0.04] text-ink-soft transition-all duration-300 group-hover:bg-ink group-hover:text-white">
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </span>
              </div>
            </motion.article>
          );
        })}
      </div>
    </section>
  );
}
