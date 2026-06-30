import { SectionHeader } from "../SectionHeader";
import { CollectionCard } from "../CollectionCard";
import { collections } from "@/data/investors";

export function InvestorCollections() {
  return (
    <section className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8 py-10">
      <SectionHeader index="02" title="Investor Collections" />

      {/* Bento grid: 12 cols, mixing wide + standard tiles */}
      <div className="grid grid-cols-2 md:grid-cols-12 gap-4">
        {/* Row 1 */}
        <div className="md:col-span-6">
          <CollectionCard c={collections[0]} index={0} height={220} />
        </div>
        <div className="md:col-span-3">
          <CollectionCard c={collections[1]} index={1} height={220} />
        </div>
        <div className="md:col-span-3">
          <CollectionCard c={collections[2]} index={2} height={220} />
        </div>

        {/* Row 2 */}
        <div className="md:col-span-3">
          <CollectionCard c={collections[3]} index={3} height={200} />
        </div>
        <div className="md:col-span-3">
          <CollectionCard c={collections[4]} index={4} height={200} />
        </div>
        <div className="md:col-span-6">
          <CollectionCard c={collections[5]} index={5} height={200} />
        </div>

        {/* Row 3 */}
        <div className="md:col-span-6">
          <CollectionCard c={collections[6]} index={6} height={200} />
        </div>
        <div className="md:col-span-6">
          <CollectionCard c={collections[7]} index={7} height={200} />
        </div>
      </div>
    </section>
  );
}
