import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import type { Collection } from "@/types/graphone";
import { cn } from "@/lib/utils";

export function CollectionCard({
  c,
  index,
  height = 200,
}: {
  c: Collection;
  index: number;
  height?: number;
}) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5, delay: index * 0.05, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -4 }}
      style={{ height }}
      className={cn(
        "group relative overflow-hidden rounded-2xl cursor-pointer",
        "shadow-[0_1px_2px_rgba(0,0,0,0.06),0_10px_30px_-12px_rgba(0,0,0,0.25)]",
        "ring-1 ring-black/5 transition-shadow duration-300 hover:shadow-[0_25px_60px_-15px_rgba(0,0,0,0.45)]",
      )}
    >
      <img
        src={c.image}
        alt={c.title}
        loading="lazy"
        className="absolute inset-0 h-full w-full object-cover transition-transform duration-[900ms] ease-out group-hover:scale-110"
      />
      {/* gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/45 to-black/10" />
      {/* color tint hover */}
      <div className="absolute inset-0 bg-gradient-to-tr from-primary/20 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

      <div className="relative flex h-full flex-col justify-between p-5 text-white">
        <div className="flex items-start justify-between">
          <span className="rounded-full bg-white/15 backdrop-blur-md ring-1 ring-white/25 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider">
            Collection
          </span>
          <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-white/15 backdrop-blur-md ring-1 ring-white/25 transition-all duration-300 group-hover:bg-white group-hover:text-slate-900 group-hover:rotate-45">
            <ArrowUpRight className="h-4 w-4" />
          </span>
        </div>

        <div>
          <h3 className="text-[17px] sm:text-[18px] font-semibold leading-snug max-w-[90%] drop-shadow">
            {c.title}
          </h3>
          <p className="mt-1.5 text-[12px] font-medium text-white/85">
            {c.count} Investors
          </p>
        </div>
      </div>
    </motion.article>
  );
}
