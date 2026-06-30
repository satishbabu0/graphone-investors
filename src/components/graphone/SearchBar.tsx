import { forwardRef, useEffect, useMemo, useRef, useState } from "react";
import { Search, X } from "lucide-react";
import { searchIndex, type SearchItem } from "@/data/investors";
import { cn } from "@/lib/utils";

interface Props {
  onFocus?: () => void;
}

export const SearchBar = forwardRef<HTMLInputElement, Props>(function SearchBar(_props, ref) {
  const [q, setQ] = useState("");
  const [open, setOpen] = useState(false);
  const wrap = useRef<HTMLDivElement>(null);
  const inner = useRef<HTMLInputElement>(null);

  // Expose ref + handle "/" shortcut
  useEffect(() => {
    if (typeof ref === "function") ref(inner.current);
    else if (ref) (ref as React.MutableRefObject<HTMLInputElement | null>).current = inner.current;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "/" && document.activeElement?.tagName !== "INPUT") {
        e.preventDefault();
        inner.current?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [ref]);

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (!wrap.current?.contains(e.target as Node)) setOpen(false);
    };
    window.addEventListener("mousedown", onClick);
    return () => window.removeEventListener("mousedown", onClick);
  }, []);

  const results = useMemo<SearchItem[]>(() => {
    if (!q.trim()) return [];
    const needle = q.toLowerCase();
    return searchIndex.filter((i) => i.label.toLowerCase().includes(needle)).slice(0, 8);
  }, [q]);

  return (
    <div ref={wrap} className="relative w-full max-w-xl">
      <div className="flex h-14 items-center rounded-full border border-border bg-surface pl-5 pr-2 shadow-[0_1px_2px_rgba(0,0,0,0.03)]">
        <Search className="h-4 w-4 text-ink-soft" />
        <input
          ref={inner}
          value={q}
          onChange={(e) => { setQ(e.target.value); setOpen(true); }}
          onFocus={() => setOpen(true)}
          placeholder="Search investors, funds, firms..."
          className="ml-3 flex-1 bg-transparent text-[14px] text-ink placeholder:text-ink-soft/70 focus:outline-none"
        />
        {q && (
          <button onClick={() => { setQ(""); inner.current?.focus(); }} className="p-1.5 text-ink-soft hover:text-ink" aria-label="Clear">
            <X className="h-4 w-4" />
          </button>
        )}
        <button
          aria-label="Search"
          className="ml-1 inline-flex h-10 w-10 items-center justify-center rounded-full bg-primary text-primary-foreground hover:opacity-90 transition-opacity"
        >
          <Search className="h-4 w-4" />
        </button>
      </div>

      {open && results.length > 0 && (
        <div className="absolute left-0 right-0 top-full z-30 mt-2 rounded-2xl border border-border bg-surface shadow-xl overflow-hidden">
          <ul className="max-h-80 overflow-auto py-1">
            {results.map((r) => (
              <li key={`${r.kind}-${r.id}`}>
                <button
                  className={cn(
                    "flex w-full items-center justify-between px-4 py-2.5 text-left text-sm hover:bg-muted"
                  )}
                >
                  <span className="text-ink">{r.label}</span>
                  <span className="text-[11px] uppercase tracking-wide text-ink-soft">{r.kind}</span>
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
});
