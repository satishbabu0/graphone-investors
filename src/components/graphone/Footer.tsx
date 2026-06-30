import { Linkedin, Twitter, Github, ArrowRight } from "lucide-react";
import { Logo } from "./Logo";

const columns = [
  { title: "Platform", links: ["For Founders", "For Investors", "AI News", "AI Products", "AI Jobs"] },
  { title: "Resources", links: ["Blog", "Research", "Reports", "API", "Help Center"] },
  { title: "Company", links: ["About", "Careers", "Contact", "Privacy", "Terms"] },
];

export function Footer() {
  return (
    <footer className="mt-10">
      <div className="bg-[#0b0b18] text-white">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8 py-10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
          <div className="flex items-baseline gap-3">
            <span className="text-primary text-[11px] font-semibold tabular-nums">10</span>
            <span className="text-[13px] font-medium text-white/80">Join the GraphOne Investor Network</span>
          </div>
          <div className="flex-1 lg:text-center text-[14.5px] font-semibold">
            Unlock better opportunities. Build what's next.
          </div>
          <div className="flex items-center gap-2">
            <button className="h-9 inline-flex items-center rounded-lg border border-white/15 px-4 text-[13px] font-medium text-white hover:bg-white/10">
              Log in
            </button>
            <button className="h-9 inline-flex items-center rounded-lg bg-primary px-4 text-[13px] font-semibold text-primary-foreground hover:opacity-90">
              Sign up for free
            </button>
          </div>
        </div>
      </div>

      <div className="border-t border-border bg-surface">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8 py-10 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-[1.2fr_1fr_1fr_1fr_1.4fr] gap-8">
          <div className="col-span-2 sm:col-span-3 lg:col-span-1">
            <Logo />
            <p className="mt-3 text-[12px] text-ink-soft max-w-[220px]">
              Intelligence Layer for the AI Economy.
            </p>
            <div className="mt-4 flex items-center gap-3 text-ink-soft">
              <a aria-label="LinkedIn" className="hover:text-ink"><Linkedin className="h-4 w-4" /></a>
              <a aria-label="Twitter" className="hover:text-ink"><Twitter className="h-4 w-4" /></a>
              <a aria-label="GitHub" className="hover:text-ink"><Github className="h-4 w-4" /></a>
            </div>
          </div>
          {columns.map((c) => (
            <div key={c.title}>
              <div className="text-[12.5px] font-semibold text-ink">{c.title}</div>
              <ul className="mt-3 space-y-2">
                {c.links.map((l) => (
                  <li key={l}>
                    <a className="text-[12.5px] text-ink-soft hover:text-ink">{l}</a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
          <div>
            <div className="text-[12.5px] font-semibold text-ink">Stay ahead in the AI economy</div>
            <p className="mt-2 text-[11.5px] text-ink-soft">Get the latest investor insights and capital trends in your inbox.</p>
            <form
              onSubmit={(e) => e.preventDefault()}
              className="mt-3 flex h-10 items-center rounded-full border border-border bg-surface pl-4 pr-1"
            >
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 bg-transparent text-[12.5px] text-ink placeholder:text-ink-soft/70 focus:outline-none"
              />
              <button
                type="submit"
                aria-label="Subscribe"
                className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-primary text-primary-foreground hover:opacity-90"
              >
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </form>
          </div>
        </div>
        <div className="border-t border-border">
          <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8 py-4 text-[11.5px] text-ink-soft flex items-center justify-between">
            <span>© 2026 GraphOne. All rights reserved.</span>
            <span>Built for the AI economy.</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
