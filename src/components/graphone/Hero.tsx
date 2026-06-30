import { motion } from "framer-motion";
import { SearchBar } from "./SearchBar";
import { popularSearches } from "@/data/investors";

const floatingCards = [
  { name: "a16z", sub: "Andreessen Horowitz", color: "text-rose-500", top: "6%", left: "48%", delay: 0 },
  { name: "SEQUOIA", sub: "Sequoia Capital", color: "text-emerald-700", top: "26%", left: "22%", delay: 0.2 },
  { name: "Lightspeed", sub: "Lightspeed Venture Partners", color: "text-rose-500", top: "18%", right: "2%", delay: 0.4 },
  { name: "General Catalyst", sub: "General Catalyst", color: "text-slate-700", top: "48%", left: "8%", delay: 0.6 },
  { name: "Accel", sub: "Accel Partners", color: "text-blue-700", top: "44%", right: "12%", delay: 0.8 },
  { name: "Khosla Ventures", sub: "Khosla Ventures", color: "text-slate-700", top: "72%", left: "36%", delay: 1.0 },
];

export function Hero({ searchRef }: { searchRef: React.RefObject<HTMLInputElement | null> }) {
  return (
    <section className="relative overflow-hidden">
      <div className="mx-auto grid max-w-[1280px] grid-cols-1 gap-10 px-4 sm:px-6 lg:px-8 lg:grid-cols-[1.05fr_1fr] py-12 lg:py-16">
        {/* Left */}
        <div className="relative z-10">
          <motion.h1
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-[36px] sm:text-[44px] lg:text-[52px] font-bold tracking-tight leading-[1.05] text-ink text-balance"
          >
            Discover Investors<br />Building the AI Economy
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="mt-5 max-w-md text-[14.5px] leading-relaxed text-ink-soft"
          >
            Find VCs, angels, operators, corporate funds and emerging managers backing the next generation of AI companies.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="mt-7"
          >
            <SearchBar ref={searchRef} />
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.35 }}
            className="mt-5"
          >
            <p className="text-[12.5px] font-medium text-ink mb-2.5">Popular searches</p>
            <div className="flex flex-wrap gap-2">
              {popularSearches.map((p) => (
                <button
                  key={p}
                  className="rounded-full border border-border bg-surface px-3.5 py-1.5 text-[12px] text-ink-soft hover:border-primary/40 hover:text-ink hover:bg-primary-soft/40 transition-colors"
                >
                  {p}
                </button>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Right – floating cards */}
        <div className="relative min-h-[420px] lg:min-h-[460px]">
          {/* Glow */}
          <div className="absolute inset-0 -z-10">
            <div className="absolute left-1/2 top-1/2 h-[460px] w-[460px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(244,63,94,0.18),rgba(244,63,94,0)_60%)]" />
            <div className="absolute left-1/3 top-1/4 h-[320px] w-[320px] rounded-full bg-[radial-gradient(circle,rgba(168,85,247,0.10),transparent_60%)]" />
          </div>

          {/* Orbit dots */}
          <svg className="absolute inset-0 h-full w-full" viewBox="0 0 500 500" fill="none">
            <ellipse cx="250" cy="250" rx="220" ry="180" stroke="rgba(15,23,42,0.06)" strokeDasharray="2 6" />
            <ellipse cx="250" cy="250" rx="160" ry="120" stroke="rgba(15,23,42,0.05)" strokeDasharray="2 6" />
          </svg>

          {[
            { cx: "8%", cy: "20%", c: "bg-rose-500" },
            { cx: "92%", cy: "32%", c: "bg-blue-500" },
            { cx: "10%", cy: "80%", c: "bg-violet-500" },
            { cx: "88%", cy: "78%", c: "bg-rose-400" },
            { cx: "50%", cy: "92%", c: "bg-emerald-500" },
          ].map((d, i) => (
            <span
              key={i}
              className={`absolute h-1.5 w-1.5 rounded-full ${d.c} animate-pulse-glow`}
              style={{ left: d.cx, top: d.cy, animationDelay: `${i * 0.4}s` }}
            />
          ))}

          {floatingCards.map((f) => (
            <motion.div
              key={f.name}
              initial={{ opacity: 0, scale: 0.9, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.6, delay: f.delay }}
              style={{
                top: f.top,
                left: (f as { left?: string }).left,
                right: (f as { right?: string }).right,
              }}
              className="absolute"
            >
              <div className="animate-float rounded-xl border border-border/70 bg-surface px-3.5 py-2.5 shadow-[0_6px_24px_-8px_rgba(15,23,42,0.15)] backdrop-blur-sm" style={{ animationDelay: `${f.delay}s` }}>
                <div className={`text-[14px] font-bold leading-none ${f.color}`}>{f.name}</div>
                <div className="mt-1 text-[10.5px] text-ink-soft">{f.sub}</div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
