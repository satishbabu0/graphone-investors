import { cn } from "@/lib/utils";
import { Link } from "@tanstack/react-router";

export function Logo({ className }: { className?: string }) {
  return (
    <Link to="/" className={cn("flex items-center gap-2", className)}>
      <div className="relative h-7 w-7">
        <div className="absolute left-0 top-0 h-2.5 w-2.5 rounded-full bg-rose-500" />
        <div className="absolute right-0 top-1 h-2 w-2 rounded-full bg-rose-400" />
        <div className="absolute left-1 bottom-0 h-2 w-2 rounded-full bg-rose-500/80" />
        <div className="absolute right-1 bottom-1 h-1.5 w-1.5 rounded-full bg-rose-300" />
        <div className="absolute left-2.5 top-2.5 h-1.5 w-1.5 rounded-full bg-rose-600" />
      </div>
      <div className="flex flex-col leading-none">
        <span className="text-[17px] font-semibold tracking-tight text-ink">
          Graph<span className="font-bold">One</span>
        </span>
        <span className="text-[10px] text-ink-soft -mt-0.5">Investors</span>
      </div>
    </Link>
  );
}
