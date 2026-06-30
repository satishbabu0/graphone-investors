import { useEffect, useRef, useState } from "react";
import { Search, ChevronDown, Menu, X } from "lucide-react";
import { Logo } from "./Logo";
import { cn } from "@/lib/utils";

const nav = [
  { label: "For Founders", href: "#" },
  { label: "Startups", href: "#" },
  { label: "Investors", href: "#", active: true },
  { label: "AI News", href: "#" },
  { label: "AI Products", href: "#" },
  { label: "AI Jobs", href: "#" },
];

export function Navbar({ onSearchFocus }: { onSearchFocus?: () => void }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      ref={ref}
      className={cn(
        "sticky top-0 z-50 w-full transition-all duration-300",
        scrolled
          ? "bg-surface/80 backdrop-blur-xl border-b border-border/70"
          : "bg-surface/60 backdrop-blur-md border-b border-transparent"
      )}
    >
      <div className="mx-auto flex h-16 max-w-[1280px] items-center justify-between px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-10">
          <Logo />
          <nav className="hidden lg:flex items-center gap-7 text-[13.5px] font-medium">
            {nav.map((n) => (
              <a
                key={n.label}
                href={n.href}
                className={cn(
                  "relative transition-colors hover:text-ink",
                  n.active ? "text-primary" : "text-ink-soft"
                )}
              >
                {n.label}
              </a>
            ))}
            <button className="flex items-center gap-1 text-ink-soft hover:text-ink transition-colors text-[13.5px] font-medium">
              More <ChevronDown className="h-3.5 w-3.5" />
            </button>
          </nav>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={onSearchFocus}
            aria-label="Search"
            className="lg:hidden p-2 rounded-md hover:bg-muted text-ink-soft"
          >
            <Search className="h-5 w-5" />
          </button>
          <button className="hidden sm:inline-flex h-9 items-center rounded-lg border border-border bg-surface px-4 text-[13px] font-medium text-ink hover:bg-muted transition-colors">
            Log in
          </button>
          <button className="inline-flex h-9 items-center rounded-lg bg-primary px-4 text-[13px] font-semibold text-primary-foreground hover:opacity-90 transition-opacity">
            Sign up
          </button>
          <button
            onClick={() => setOpen((v) => !v)}
            aria-label="Menu"
            className="lg:hidden p-2 rounded-md hover:bg-muted text-ink"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {open && (
        <div className="lg:hidden border-t border-border bg-surface">
          <div className="px-4 py-3 flex flex-col gap-1">
            {nav.map((n) => (
              <a
                key={n.label}
                href={n.href}
                className={cn(
                  "px-3 py-2 rounded-md text-sm font-medium",
                  n.active ? "text-primary bg-primary-soft" : "text-ink hover:bg-muted"
                )}
              >
                {n.label}
              </a>
            ))}
            <a href="#" className="px-3 py-2 rounded-md text-sm font-medium text-ink hover:bg-muted">More</a>
          </div>
        </div>
      )}
    </header>
  );
}
