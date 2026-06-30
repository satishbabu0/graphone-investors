import { motion } from "framer-motion";
import { ArrowUpRight, Bot, Code2, Server, Wrench, Cpu, HeartPulse, Shield, Eye, type LucideIcon } from "lucide-react";
import { SectionHeader } from "../SectionHeader";
import { capitalThemes } from "@/data/investors";
import { cn } from "@/lib/utils";

const ICONS: Record<string, LucideIcon> = { Bot, Code2, Server, Wrench, Cpu, HeartPulse, Shield, Eye };

export function CapitalThemes() {
  return (
    <section className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8 py-10">
      <SectionHeader index="06" title="Capital Themes" action="Browse all themes" />
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4">
        {capitalThemes.map((t, i) => {
          const Icon = ICONS[t.icon] ?? Bot;
          return (
            <motion.button
              key={t.id}
              type="button"
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.4, delay: i * 0.04, ease: [0.22, 1, 0.36, 1] }}
              whileHover={{ y: -4 }}
              whileTap={{ scale: 0.98 }}
              className={cn(
                "group relative overflow-hidden rounded-2xl p-4 text-left",
                "bg-gradient-to-br ring-1 transition-all duration-300",
                "shadow-[0_1px_2px_rgba(15,23,42,0.04)] hover:shadow-[0_20px_50px_-15px_rgba(15,23,42,0.22)]",
                t.gradient,
                t.ring
              )}
            >
              <div
                aria-hidden
                className="pointer-events-none absolute -inset-px rounded-2xl opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                style={{
                  background:
                    "radial-gradient(320px circle at 30% 0%, rgba(255,255,255,0.7), transparent 60%)",
                }}
              />
              <div className="pointer-events-none absolute -right-8 -top-8 h-28 w-28 rounded-full bg-white/40 blur-2xl" />

              <div className="relative flex items-start justify-between">
                <span
                  className={cn(
                    "inline-flex h-10 w-10 items-center justify-center rounded-xl bg-white/85 shadow-sm ring-1 ring-white/60 backdrop-blur",
                    "transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-3"
                  )}
                >
                  <Icon className={cn("h-4.5 w-4.5", t.iconColor)} strokeWidth={2.25} />
                </span>
                <span className="inline-flex items-center rounded-full bg-white/70 px-2 py-0.5 text-[10px] font-bold text-emerald-700 ring-1 ring-white/60">
                  {t.trend}
                </span>
              </div>

              <div className="relative mt-6">
                <div className="text-[13.5px] font-semibold text-ink leading-tight">{t.label}</div>
                <div className="mt-2 flex items-baseline justify-between">
                  <span className="text-[16px] font-bold tracking-tight text-ink tabular-nums">
                    {t.count}
                  </span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-ink-soft transition-transform duration-300 group-hover:rotate-45 group-hover:text-ink" />
                </div>
                <div className="text-[10.5px] font-medium text-ink-soft uppercase tracking-wider">
                  Investors active
                </div>
              </div>
            </motion.button>
          );
        })}
      </div>
    </section>
  );
}
