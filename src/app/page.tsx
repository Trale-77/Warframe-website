import Link from "next/link";
import { getCategoryCount } from "@/lib/items";
import { ALL_BUILDS } from "@/lib/builds";
import BuildCard from "@/components/BuildCard";

const CATEGORIES = [
  { name: "Warframes", icon: "⚡", href: "/warframes", color: "from-orange-500/20 to-orange-900/10 border-orange-500/30", textColor: "text-orange-400" },
  { name: "Primary", icon: "🎯", href: "/weapons?category=Primary", color: "from-blue-500/20 to-blue-900/10 border-blue-500/30", textColor: "text-blue-400" },
  { name: "Secondary", icon: "🔫", href: "/weapons?category=Secondary", color: "from-teal-500/20 to-teal-900/10 border-teal-500/30", textColor: "text-teal-400" },
  { name: "Melee", icon: "⚔️", href: "/weapons?category=Melee", color: "from-red-500/20 to-red-900/10 border-red-500/30", textColor: "text-red-400" },
  { name: "Mods", icon: "🧩", href: "/items?category=Mods", color: "from-purple-500/20 to-purple-900/10 border-purple-500/30", textColor: "text-purple-400" },
  { name: "Relics", icon: "◈", href: "/items?category=Relics", color: "from-indigo-500/20 to-indigo-900/10 border-indigo-500/30", textColor: "text-indigo-400" },
  { name: "Arcanes", icon: "✦", href: "/items?category=Arcanes", color: "from-yellow-500/20 to-yellow-900/10 border-yellow-500/30", textColor: "text-yellow-400" },
  { name: "Resources", icon: "📦", href: "/items?category=Resources", color: "from-green-500/20 to-green-900/10 border-green-500/30", textColor: "text-green-400" },
];

export default function HomePage() {
  const counts = getCategoryCount();
  const featuredBuilds = ALL_BUILDS.slice(0, 6);

  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-warframe-border">
        <div
          className="absolute inset-0 opacity-30"
          style={{
            background:
              "radial-gradient(ellipse at 50% 100%, rgba(224,90,0,0.3) 0%, rgba(200,169,110,0.15) 30%, transparent 70%)",
          }}
        />
        <div className="relative max-w-7xl mx-auto px-4 py-20 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-warframe-gold/30 bg-warframe-gold/10 text-warframe-gold text-sm mb-6">
            <span>★</span>
            <span>Complete Warframe Database</span>
          </div>
          <h1 className="font-display text-5xl md:text-7xl font-bold mb-4">
            <span className="text-gold-gradient">WARFRAME</span>
            <br />
            <span className="text-warframe-text">DATABASE</span>
          </h1>
          <p className="text-warframe-muted text-lg max-w-2xl mx-auto mb-8">
            Browse every item, Warframe, weapon, mod, and relic in the game.
            Discover top builds for every frame and weapon with detailed mod
            loadouts.
          </p>

          {/* Search bar */}
          <form action="/items" method="get" className="max-w-xl mx-auto">
            <div className="flex gap-2">
              <input
                type="text"
                name="q"
                placeholder="Search items, mods, warframes..."
                className="flex-1 bg-warframe-surface border border-warframe-border rounded-lg px-4 py-3 text-warframe-text placeholder:text-warframe-muted focus:outline-none focus:border-warframe-gold/50 text-sm"
              />
              <button
                type="submit"
                className="px-6 py-3 bg-warframe-gold text-black font-display font-bold rounded-lg hover:bg-warframe-gold-light transition-colors text-sm"
              >
                Search
              </button>
            </div>
          </form>

          {/* Stats */}
          <div className="flex items-center justify-center gap-8 mt-10 text-sm">
            <div className="text-center">
              <p className="font-display text-2xl font-bold text-warframe-gold">{Object.values(counts).reduce((a, b) => a + b, 0).toLocaleString()}</p>
              <p className="text-warframe-muted">Total Items</p>
            </div>
            <div className="w-px h-10 bg-warframe-border" />
            <div className="text-center">
              <p className="font-display text-2xl font-bold text-warframe-gold">{(counts["Warframes"] || 0)}</p>
              <p className="text-warframe-muted">Warframes</p>
            </div>
            <div className="w-px h-10 bg-warframe-border" />
            <div className="text-center">
              <p className="font-display text-2xl font-bold text-warframe-gold">
                {((counts["Primary"] || 0) + (counts["Secondary"] || 0) + (counts["Melee"] || 0))}
              </p>
              <p className="text-warframe-muted">Weapons</p>
            </div>
          </div>
        </div>
      </section>

      {/* Category Grid */}
      <section className="max-w-7xl mx-auto px-4 py-16">
        <h2 className="font-display text-3xl font-bold text-warframe-text mb-2">
          Browse by Category
        </h2>
        <p className="text-warframe-muted mb-8">
          Explore all items across every category in Warframe.
        </p>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
          {CATEGORIES.map((cat) => (
            <Link
              key={cat.name}
              href={cat.href}
              className={`group relative flex flex-col items-center justify-center gap-3 p-6 rounded-xl border bg-gradient-to-br ${cat.color} transition-all hover:scale-[1.02] hover:shadow-lg`}
            >
              <span className="text-3xl">{cat.icon}</span>
              <div className="text-center">
                <p className={`font-display font-bold ${cat.textColor}`}>
                  {cat.name}
                </p>
                <p className="text-warframe-muted text-xs mt-0.5">
                  {(counts[cat.name] || 0).toLocaleString()} items
                </p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Featured Builds */}
      <section className="max-w-7xl mx-auto px-4 pb-16">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="font-display text-3xl font-bold text-warframe-text mb-1">
              Top Builds
            </h2>
            <p className="text-warframe-muted">
              Community-curated builds for the strongest Warframes and weapons.
            </p>
          </div>
          <Link
            href="/builds"
            className="text-warframe-gold hover:text-warframe-gold-light text-sm font-medium transition-colors whitespace-nowrap"
          >
            View all →
          </Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {featuredBuilds.map((build) => (
            <BuildCard
              key={build.itemSlug}
              build={build}
              type={build.itemCategory === "Warframe" ? "warframe" : "weapon"}
            />
          ))}
        </div>
      </section>

      {/* CTA: My Builds */}
      <section className="border-t border-warframe-border bg-warframe-surface/50">
        <div className="max-w-7xl mx-auto px-4 py-12 flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <h2 className="font-display text-2xl font-bold text-warframe-text">
              Track Your Collection
            </h2>
            <p className="text-warframe-muted mt-1 max-w-md">
              Mark which Warframes and weapons you own, then get personalized build recommendations tailored to your loadout.
            </p>
          </div>
          <Link
            href="/my-builds"
            className="flex-shrink-0 px-6 py-3 bg-warframe-gold text-black font-display font-bold rounded-lg hover:bg-warframe-gold-light transition-colors"
          >
            My Builds →
          </Link>
        </div>
      </section>
    </div>
  );
}
