import { motion } from "framer-motion";
import { ArrowUpRight, Sprout, TrendingUp, Users, Building2, BarChart3, Briefcase, type LucideIcon } from "lucide-react";
import { SectionHeader } from "../SectionHeader";
import { investorTypeCards } from "@/data/investors";
import { cn } from "@/lib/utils";

const ICONS: Record<string, LucideIcon> = { Sprout, TrendingUp, Users, Building2, BarChart3, Briefcase };

export function BrowseByType() {
  return (
    <section className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8 py-10">
      <SectionHeader index="03" title="Browse by Investor Type" action="View all types" />
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
        {investorTypeCards.map((t, i) => (
          <TypeCard key={t.id} t={t} delay={i * 0.05} />
        ))}
      </div>
    </section>
  );
}

function TypeCard({ t, delay }: { t: typeof investorTypeCards[number]; delay: number }) {
  const Icon = ICONS[t.icon] ?? Users;
  return (
    <motion.button
      type="button"
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.45, delay, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -4 }}
      whileTap={{ scale: 0.99 }}
      className={cn(
        "group relative overflow-hidden rounded-3xl p-6 text-left",
        "bg-gradient-to-br ring-1 transition-all duration-300",
        "shadow-[0_1px_2px_rgba(15,23,42,0.04)] hover:shadow-[0_24px_60px_-20px_rgba(15,23,42,0.25)]",
        t.gradient,
        t.ring
      )}
    >
      {/* hover glow */}
      <div
        aria-hidden
        className="pointer-events-none absolute -inset-px rounded-3xl opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        style={{
          background:
            "radial-gradient(420px circle at var(--mx,50%) var(--my,0%), rgba(255,255,255,0.65), transparent 55%)",
        }}
      />
      {/* decorative blob */}
      <div className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full bg-white/40 blur-3xl" />

      <div className="relative flex items-start justify-between">
        <span
          className={cn(
            "inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-white/85 shadow-sm ring-1 ring-white/60 backdrop-blur",
            "transition-transform duration-300 group-hover:scale-110 group-hover:rotate-[-4deg]"
          )}
        >
          <Icon className={cn("h-5 w-5", t.iconColor)} strokeWidth={2.25} />
        </span>
        <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-white/80 text-ink shadow-sm ring-1 ring-white/60 backdrop-blur transition-all duration-300 group-hover:bg-ink group-hover:text-white">
          <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:rotate-45" />
        </span>
      </div>

      <div className="relative mt-8">
        <div className="text-[17px] font-semibold tracking-tight text-ink">{t.label}</div>
        <div className="mt-1 text-[12.5px] text-ink-soft">{t.description}</div>
        <div className="mt-5 flex items-baseline gap-2">
          <span className="text-[22px] font-bold tracking-tight text-ink tabular-nums">
            {t.count.toLocaleString()}
          </span>
          <span className="text-[11.5px] font-medium text-ink-soft uppercase tracking-wider">
            Investors
          </span>
        </div>
      </div>
    </motion.button>
  );
}
