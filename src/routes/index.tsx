import { createFileRoute } from "@tanstack/react-router";
import { useRef } from "react";
import { Navbar } from "@/components/graphone/Navbar";
import { Hero } from "@/components/graphone/Hero";
import { TrendingInvestors } from "@/components/graphone/sections/TrendingInvestors";
import { InvestorCollections } from "@/components/graphone/sections/InvestorCollections";
import { BrowseByType } from "@/components/graphone/sections/BrowseByType";
import { MostActiveInvestors } from "@/components/graphone/sections/MostActiveInvestors";
import { BackedWinners } from "@/components/graphone/sections/BackedWinners";
import { CapitalThemes } from "@/components/graphone/sections/CapitalThemes";
import { EmergingInvestors } from "@/components/graphone/sections/EmergingInvestors";
import { InvestorResearch } from "@/components/graphone/sections/InvestorResearch";
import { CapitalGraphBanner } from "@/components/graphone/sections/CapitalGraphBanner";
import { Footer } from "@/components/graphone/Footer";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Discover Investors Building the AI Economy — GraphOne" },
      { name: "description", content: "Find VCs, angels, operators, corporate funds and emerging managers backing the next generation of AI companies." },
      { property: "og:title", content: "GraphOne — Investor Discovery" },
      { property: "og:description", content: "Discover investors building the AI economy." },
    ],
  }),
  component: Index,
});

function Index() {
  const searchRef = useRef<HTMLInputElement>(null);
  return (
    <div className="min-h-screen bg-background text-ink">
      <Navbar onSearchFocus={() => searchRef.current?.focus()} />
      <Hero searchRef={searchRef} />
      <TrendingInvestors />
      <InvestorCollections />
      <BrowseByType />
      <MostActiveInvestors />

      <BackedWinners />
      <CapitalThemes />
      <EmergingInvestors />
      <InvestorResearch />


      <CapitalGraphBanner />
      <Footer />
    </div>
  );
}
