import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { getWarframes } from "@/lib/items";
import { hasBuild } from "@/lib/builds";
import CollectionToggle from "@/components/CollectionToggle";

export const metadata: Metadata = {
  title: "Warframes",
  description: "Browse all Warframes with stats, abilities, and top builds.",
};

export default function WarframesPage() {
  const warframes = getWarframes().sort((a, b) => a.name.localeCompare(b.name));
  const primes = warframes.filter((w) => w.isPrime);
  const standard = warframes.filter((w) => !w.isPrime);

  function WarframeCard({ wf }: { wf: (typeof warframes)[0] }) {
    return (
      <div className="group relative bg-warframe-surface border border-warframe-border rounded-xl overflow-hidden card-hover">
        <div className="relative bg-warframe-darker aspect-square flex items-center justify-center p-4">
          <Image
            src={wf.imageUrl}
            alt={wf.name}
            width={140}
            height={140}
            className="object-contain w-full h-full group-hover:scale-105 transition-transform duration-300"
            unoptimized
          />
          {wf.isPrime && (
            <div className="absolute top-2 left-2 px-1.5 py-0.5 rounded bg-warframe-gold/20 border border-warframe-gold/40 text-warframe-gold text-[10px] font-bold">
              PRIME
            </div>
          )}
          {hasBuild(wf.slug) && (
            <div className="absolute top-2 right-8 px-1.5 py-0.5 rounded bg-purple-500/20 border border-purple-500/40 text-purple-400 text-[10px] font-bold">
              BUILD
            </div>
          )}
          <CollectionToggle slug={wf.slug} className="absolute top-2 right-2" />
        </div>
        <Link href={`/items/${wf.slug}`} className="block p-3">
          <h3 className="font-display font-bold text-warframe-text text-sm group-hover:text-warframe-gold transition-colors truncate">
            {wf.name}
          </h3>
          <div className="flex items-center justify-between mt-1.5 text-xs text-warframe-muted">
            <div className="flex items-center gap-2">
              {wf.health && <span className="text-red-400">{Math.round(wf.health)} HP</span>}
              {wf.shield != null && wf.shield > 0 && <span className="text-blue-400">{Math.round(wf.shield)} SP</span>}
              {wf.armor != null && wf.armor > 0 && <span className="text-yellow-400">{Math.round(wf.armor)} AR</span>}
            </div>
            {wf.masteryReq != null && wf.masteryReq > 0 && (
              <span className="flex items-center gap-0.5"><span className="text-warframe-gold">★</span>{wf.masteryReq}</span>
            )}
          </div>
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="mb-8">
        <div className="flex items-center gap-3 mb-2">
          <Link href="/items" className="text-warframe-muted hover:text-warframe-text text-sm">Items</Link>
          <span className="text-warframe-border">›</span>
          <span className="text-warframe-text text-sm">Warframes</span>
        </div>
        <h1 className="font-display text-4xl font-bold text-warframe-text mb-1">Warframes</h1>
        <p className="text-warframe-muted">{warframes.length} Warframes total — {primes.length} Prime, {standard.length} Standard</p>
      </div>

      {/* Prime */}
      <section className="mb-12">
        <h2 className="font-display text-2xl font-bold text-warframe-gold mb-4">
          Prime Warframes <span className="text-warframe-muted text-lg">({primes.length})</span>
        </h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-3">
          {primes.map((wf) => <WarframeCard key={wf.slug} wf={wf} />)}
        </div>
      </section>

      {/* Standard */}
      <section>
        <h2 className="font-display text-2xl font-bold text-warframe-text mb-4">
          Standard Warframes <span className="text-warframe-muted text-lg">({standard.length})</span>
        </h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-3">
          {standard.map((wf) => <WarframeCard key={wf.slug} wf={wf} />)}
        </div>
      </section>
    </div>
  );
}
