import { cn } from "@/lib/utils";

interface Props {
  index: string;
  title: string;
  action?: string;
  className?: string;
}

export function SectionHeader({ index, title, action = "View all", className }: Props) {
  return (
    <div className={cn("flex items-end justify-between mb-5", className)}>
      <div className="flex items-baseline gap-3">
        <span className="text-primary text-[13px] font-semibold tabular-nums">{index}</span>
        <h2 className="text-[20px] sm:text-[22px] font-semibold tracking-tight text-ink">{title}</h2>
      </div>
      <button className="text-[12.5px] text-ink-soft hover:text-ink inline-flex items-center gap-1 group">
        {action}
        <span className="transition-transform group-hover:translate-x-0.5">→</span>
      </button>
    </div>
  );
}
