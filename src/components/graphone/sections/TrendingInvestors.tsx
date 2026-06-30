import { useRef, useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { InvestorCard } from "../InvestorCard";
import { SectionHeader } from "../SectionHeader";
import { trendingInvestors } from "@/data/investors";

export function TrendingInvestors() {
  const ref = useRef<HTMLDivElement>(null);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(true);

  const update = useCallback(() => {
    const el = ref.current;
    if (!el) return;
    setCanPrev(el.scrollLeft > 4);
    setCanNext(el.scrollLeft + el.clientWidth < el.scrollWidth - 4);
  }, []);

  useEffect(() => {
    update();
    const el = ref.current;
    if (!el) return;
    el.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      el.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [update]);

  const scroll = (dir: 1 | -1) => {
    ref.current?.scrollBy({ left: dir * 480, behavior: "smooth" });
  };

  return (
    <section className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8 py-10">
      <SectionHeader index="01" title="Trending Investors" />
      <div className="group relative">
        {/* edge fades */}
        <div className="pointer-events-none absolute inset-y-0 left-0 w-12 bg-gradient-to-r from-background to-transparent z-10" />
        <div className="pointer-events-none absolute inset-y-0 right-0 w-12 bg-gradient-to-l from-background to-transparent z-10" />

        <div
          ref={ref}
          className="no-scrollbar flex gap-4 overflow-x-auto scroll-smooth snap-x snap-mandatory pb-2 -mx-1 px-1"
        >
          {trendingInvestors.map((inv, i) => (
            <div
              key={inv.id}
              className="snap-start shrink-0 w-[220px] sm:w-[230px] md:w-[240px]"
            >
              <InvestorCard investor={inv} index={i} />
            </div>
          ))}
        </div>

        <AnimatePresence>
          {canPrev && (
            <motion.button
              key="prev"
              initial={{ opacity: 0, x: -6 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -6 }}
              onClick={() => scroll(-1)}
              whileHover={{ scale: 1.06 }}
              whileTap={{ scale: 0.95 }}
              className="hidden md:inline-flex absolute -left-3 top-1/2 -translate-y-1/2 z-20 h-10 w-10 items-center justify-center rounded-full border border-border bg-surface text-ink shadow-[0_8px_24px_-8px_rgba(0,0,0,0.25)] hover:bg-muted"
              aria-label="Previous"
            >
              <ChevronLeft className="h-4 w-4" />
            </motion.button>
          )}
          {canNext && (
            <motion.button
              key="next"
              initial={{ opacity: 0, x: 6 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 6 }}
              onClick={() => scroll(1)}
              whileHover={{ scale: 1.06 }}
              whileTap={{ scale: 0.95 }}
              className="hidden md:inline-flex absolute -right-3 top-1/2 -translate-y-1/2 z-20 h-10 w-10 items-center justify-center rounded-full border border-border bg-surface text-ink shadow-[0_8px_24px_-8px_rgba(0,0,0,0.25)] hover:bg-muted"
              aria-label="Next"
            >
              <ChevronRight className="h-4 w-4" />
            </motion.button>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
