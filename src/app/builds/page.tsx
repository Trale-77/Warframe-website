import type { Metadata } from "next";
import Link from "next/link";
import { getAllWarframeBuilds, getAllWeaponBuilds } from "@/lib/builds";
import BuildCard from "@/components/BuildCard";

export const metadata: Metadata = {
  title: "Builds",
  description: "Top builds for every Warframe and weapon — curated mod loadouts with full descriptions.",
};

export default function BuildsPage() {
  const warframeBuilds = getAllWarframeBuilds();
  const weaponBuilds = getAllWeaponBuilds();

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="font-display text-4xl font-bold text-warframe-text mb-2">Top Builds</h1>
        <p className="text-warframe-muted max-w-2xl">
          Curated builds for the strongest Warframes and weapons in the game. Each build includes a full mod loadout with descriptions, forma count, recommended arcanes, and strategy tips.
        </p>
      </div>

      {/* Warframe builds */}
      <section className="mb-12">
        <div className="flex items-center justify-between mb-5">
          <h2 className="font-display text-2xl font-bold text-warframe-text">
            Warframe Builds
            <span className="text-warframe-muted text-lg ml-2">({warframeBuilds.length})</span>
          </h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {warframeBuilds.map((build) => (
            <BuildCard key={build.itemSlug} build={build} type="warframe" />
          ))}
        </div>
      </section>

      {/* Weapon builds */}
      <section>
        <div className="flex items-center justify-between mb-5">
          <h2 className="font-display text-2xl font-bold text-warframe-text">
            Weapon Builds
            <span className="text-warframe-muted text-lg ml-2">({weaponBuilds.length})</span>
          </h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {weaponBuilds.map((build) => (
            <BuildCard key={build.itemSlug} build={build} type="weapon" />
          ))}
        </div>
      </section>

      {/* My Builds CTA */}
      <div className="mt-12 p-6 bg-warframe-surface border border-warframe-border rounded-xl text-center">
        <h3 className="font-display text-xl font-bold text-warframe-text mb-2">Want personalized recommendations?</h3>
        <p className="text-warframe-muted text-sm mb-4">
          Mark which Warframes and weapons you own in your collection, then view builds tailored to what you have.
        </p>
        <Link
          href="/my-builds"
          className="inline-flex px-6 py-2.5 bg-warframe-gold text-black font-display font-bold rounded-lg hover:bg-warframe-gold-light transition-colors"
        >
          Go to My Builds →
        </Link>
      </div>
    </div>
  );
}
