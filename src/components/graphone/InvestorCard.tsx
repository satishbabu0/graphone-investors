import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import type { TrendingInvestor } from "@/data/investors";
import { cn } from "@/lib/utils";

export function InvestorCard({
  investor,
  index,
}: {
  investor: TrendingInvestor;
  index: number;
}) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.45, delay: index * 0.05, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -6 }}
      className={cn(
        "group relative h-[280px] w-full overflow-hidden rounded-2xl bg-gradient-to-br p-5 text-white",
        "shadow-[0_1px_2px_rgba(0,0,0,0.06),0_8px_24px_-12px_rgba(0,0,0,0.18)]",
        "transition-shadow duration-300 hover:shadow-[0_20px_60px_-15px_rgba(0,0,0,0.4)]",
        "ring-1 ring-white/10",
        investor.gradient,
      )}
    >
      {/* radial highlight */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_75%_15%,rgba(255,255,255,0.28),transparent_55%)]" />
      {/* hover glow */}
      <div className="pointer-events-none absolute -inset-px rounded-2xl opacity-0 transition-opacity duration-300 group-hover:opacity-100 bg-[radial-gradient(circle_at_50%_120%,rgba(255,255,255,0.25),transparent_60%)]" />
      {/* subtle grid */}
      <div className="pointer-events-none absolute inset-0 opacity-[0.07] [background-image:linear-gradient(rgba(255,255,255,.6)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.6)_1px,transparent_1px)] [background-size:22px_22px]" />

      <div className="relative flex h-full flex-col">
        {/* logo row */}
        <div className="flex items-start justify-between">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/15 backdrop-blur-sm ring-1 ring-white/25 text-[13px] font-bold tracking-tight">
            {investor.monogram}
          </div>
          <span className="rounded-full bg-white/15 backdrop-blur-sm ring-1 ring-white/20 px-2.5 py-1 text-[10px] font-medium uppercase tracking-wider">
            {investor.type}
          </span>
        </div>

        {/* name + stage */}
        <div className="mt-5">
          <h3 className="text-[20px] font-bold leading-tight tracking-tight">
            {investor.name}
          </h3>
          <p className="mt-1 text-[11.5px] font-medium text-white/80">
            {investor.stage} · {investor.aum}
          </p>
        </div>

        {/* themes */}
        <div className="mt-3 flex flex-wrap gap-1.5">
          {investor.themes.slice(0, 3).map((t) => (
            <span
              key={t}
              className="rounded-md bg-white/12 px-2 py-0.5 text-[10.5px] font-medium text-white/95 ring-1 ring-white/15"
            >
              {t}
            </span>
          ))}
        </div>

        {/* spacer */}
        <div className="flex-1" />

        {/* CTA */}
        <div className="flex items-center justify-between">
          <span className="text-[11px] font-medium text-white/75">
            {investor.portfolioCount} portfolio
          </span>
          <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-white text-slate-900 shadow-md transition-transform duration-300 group-hover:rotate-45 group-hover:scale-105">
            <ArrowUpRight className="h-4 w-4" />
          </span>
        </div>
      </div>
    </motion.article>
  );
}
