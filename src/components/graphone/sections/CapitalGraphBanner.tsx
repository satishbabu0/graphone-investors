import { motion } from "framer-motion";
import { ArrowRight, User, Briefcase, Building2, Coins, Package } from "lucide-react";

const nodes = [
  { label: "Investor", color: "bg-rose-500", Icon: User },
  { label: "Founder", color: "bg-violet-500", Icon: User },
  { label: "Company", color: "bg-sky-500", Icon: Briefcase },
  { label: "Funding Round", color: "bg-cyan-500", Icon: Coins },
  { label: "Product", color: "bg-emerald-500", Icon: Package },
] as const;

export function CapitalGraphBanner() {
  return (
    <section className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8 py-8">
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#0b0b18] via-[#0f0f22] to-[#16162e] text-white">
        <div className="absolute inset-0 opacity-30 bg-[radial-gradient(circle_at_80%_20%,rgba(244,63,94,0.35),transparent_50%),radial-gradient(circle_at_20%_80%,rgba(139,92,246,0.25),transparent_50%)]" />
        <div className="absolute inset-x-0 bottom-0 h-32 opacity-40 [background-image:linear-gradient(transparent_95%,rgba(255,255,255,0.08)_95%),linear-gradient(90deg,transparent_95%,rgba(255,255,255,0.08)_95%)] [background-size:24px_24px]" />

        <div className="absolute top-4 left-6 text-[11px] font-semibold tabular-nums text-primary">06</div>
        <div className="absolute top-4 left-12 text-[11px] font-medium text-white/70">Explore the Capital Graph</div>

        <div className="relative grid grid-cols-1 lg:grid-cols-[1.1fr_1.4fr] gap-8 px-8 py-10 lg:py-12">
          <div className="pt-6">
            <h3 className="text-[24px] sm:text-[28px] font-bold leading-tight tracking-tight">
              Visualize How Capital<br />Moves in the AI Economy
            </h3>
            <p className="mt-3 max-w-md text-[13px] text-white/70 leading-relaxed">
              Explore the relationships between investors, founders, companies, funding rounds and products.
            </p>
            <button className="mt-6 inline-flex items-center gap-2 rounded-lg bg-primary px-4 py-2.5 text-[13px] font-semibold text-primary-foreground hover:opacity-90 transition-opacity">
              Explore Capital Graph <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>

          <div className="relative flex items-center justify-between gap-2">
            {nodes.map((n, i) => (
              <div key={n.label} className="relative flex flex-1 flex-col items-center">
                <motion.span
                  initial={{ scale: 0.6, opacity: 0 }}
                  whileInView={{ scale: 1, opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.12, type: "spring", stiffness: 200 }}
                  className={`relative inline-flex h-14 w-14 items-center justify-center rounded-full ${n.color} text-white shadow-[0_0_30px_-4px_currentColor]`}
                >
                  <n.Icon className="h-6 w-6" />
                  <span className="absolute inset-0 rounded-full ring-2 ring-white/30 animate-pulse-glow" />
                </motion.span>
                <span className="mt-3 text-[12px] font-medium text-white/90">{n.label}</span>

                {i < nodes.length - 1 && (
                  <svg className="pointer-events-none absolute top-7 left-[60%] hidden h-[2px] w-[80%] sm:block" viewBox="0 0 100 2" preserveAspectRatio="none">
                    <defs>
                      <linearGradient id={`g-${i}`} x1="0" x2="1" y1="0" y2="0">
                        <stop offset="0" stopColor="rgba(244,63,94,0.6)" />
                        <stop offset="1" stopColor="rgba(139,92,246,0.6)" />
                      </linearGradient>
                    </defs>
                    <line x1="0" y1="1" x2="100" y2="1" stroke={`url(#g-${i})`} strokeWidth="2" strokeDasharray="4 4" />
                  </svg>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
