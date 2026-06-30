import { motion } from "framer-motion";
import { ArrowUpRight, Clock } from "lucide-react";
import { SectionHeader } from "../SectionHeader";
import { researchReports } from "@/data/investors";
import { cn } from "@/lib/utils";

export function InvestorResearch() {
  return (
    <section className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8 py-10">
      <SectionHeader index="08" title="Investor Research" action="All research" />
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
        {researchReports.map((r, i) => (
          <motion.article
            key={r.id}
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.45, delay: i * 0.05, ease: [0.22, 1, 0.36, 1] }}
            whileHover={{ y: -4 }}
            className="group cursor-pointer"
          >
            <div
              className={cn(
                "relative h-[160px] overflow-hidden rounded-2xl bg-gradient-to-br ring-1 ring-black/5",
                "shadow-[0_1px_2px_rgba(15,23,42,0.04)] transition-all duration-300",
                "group-hover:shadow-[0_24px_60px_-20px_rgba(15,23,42,0.3)]",
                r.gradient
              )}
            >
              {/* texture */}
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,0.6),transparent_55%)]" />
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_80%,rgba(0,0,0,0.10),transparent_55%)]" />

              {/* category chip */}
              <div className="absolute top-3 left-3 inline-flex items-center rounded-full bg-white/85 px-2 py-0.5 text-[9.5px] font-bold uppercase tracking-wider text-slate-900 ring-1 ring-white/60 backdrop-blur">
                {r.category}
              </div>

              {/* arrow */}
              <div className="absolute top-3 right-3 inline-flex h-7 w-7 items-center justify-center rounded-full bg-white/85 text-slate-900 shadow-sm ring-1 ring-white/60 backdrop-blur transition-all duration-300 group-hover:bg-slate-900 group-hover:text-white">
                <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:rotate-45" />
              </div>

              {/* hover overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/30 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

              {/* zoom container */}
              <div className="absolute inset-0 transition-transform duration-700 ease-out group-hover:scale-105" />
            </div>

            <div className="mt-3">
              <div className="text-[13px] font-semibold leading-snug text-ink line-clamp-2 transition-colors group-hover:text-primary">
                {r.title}
              </div>
              <div className="mt-1.5 flex items-center gap-2 text-[10.5px] text-ink-soft">
                <span className="font-medium">{r.date}</span>
                <span className="h-0.5 w-0.5 rounded-full bg-ink-soft/60" />
                <span className="inline-flex items-center gap-1">
                  <Clock className="h-3 w-3" />
                  {r.readTime}
                </span>
              </div>
              <div className="mt-0.5 text-[10.5px] text-ink-soft truncate">{r.author}</div>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
