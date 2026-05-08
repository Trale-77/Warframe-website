import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getAllSlugs, getItemBySlug } from "@/lib/items";
import { hasBuild } from "@/lib/builds";
import { getCategoryColor, formatPercent, formatNumber, getRarityColor } from "@/lib/utils";

export async function generateStaticParams() {
  return getAllSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
  const item = getItemBySlug(params.slug);
  if (!item) return { title: "Item Not Found" };
  return {
    title: item.name,
    description: item.description || `${item.name} — ${item.category} in Warframe`,
    openGraph: { images: [item.imageUrl] },
  };
}

export default function ItemDetailPage({ params }: { params: { slug: string } }) {
  const item = getItemBySlug(params.slug);
  if (!item) notFound();

  const hasBuildData = hasBuild(item.slug);
  const buildType = ["Primary", "Secondary", "Melee"].includes(item.category)
    ? "weapons"
    : item.category === "Warframes"
    ? "warframes"
    : null;

  const primaryDamage = item.damage
    ? Object.entries(item.damage)
        .filter(([, v]) => v > 0)
        .sort(([, a], [, b]) => b - a)
    : [];

  return (
    <div className="max-w-5xl mx-auto px-4 py-8">
      {/* Breadcrumb */}
      <div className="flex items-center gap-2 text-sm text-warframe-muted mb-6">
        <Link href="/items" className="hover:text-warframe-text">Items</Link>
        <span>›</span>
        <Link href={`/items?category=${item.category}`} className="hover:text-warframe-text">{item.category}</Link>
        <span>›</span>
        <span className="text-warframe-text">{item.name}</span>
      </div>

      {/* Header */}
      <div className="flex flex-col sm:flex-row gap-6 mb-8">
        <div className="flex-shrink-0 w-40 h-40 bg-warframe-surface border border-warframe-border rounded-xl flex items-center justify-center p-4">
          <Image
            src={item.imageUrl}
            alt={item.name}
            width={120}
            height={120}
            className="object-contain w-full h-full"
            unoptimized
            priority
          />
        </div>
        <div className="flex-1">
          <div className="flex flex-wrap items-center gap-2 mb-2">
            <span className={`text-xs px-2 py-0.5 rounded font-medium ${getCategoryColor(item.category)}`}>
              {item.category}
            </span>
            {item.isPrime && (
              <span className="text-xs px-2 py-0.5 rounded font-medium text-warframe-gold bg-warframe-gold/10">
                PRIME
              </span>
            )}
            {item.tradable && (
              <span className="text-xs px-2 py-0.5 rounded font-medium text-green-400 bg-green-400/10">
                Tradable
              </span>
            )}
          </div>
          <h1 className="font-display text-4xl font-bold text-warframe-text mb-2">{item.name}</h1>
          {item.description && (
            <p className="text-warframe-muted text-sm leading-relaxed max-w-2xl">{item.description}</p>
          )}
          <div className="flex flex-wrap items-center gap-4 mt-4 text-sm">
            {item.masteryReq !== undefined && item.masteryReq > 0 && (
              <div className="flex items-center gap-1.5">
                <span className="text-warframe-gold">★</span>
                <span className="text-warframe-text">MR {item.masteryReq}</span>
              </div>
            )}
            {hasBuildData && buildType && (
              <Link
                href={`/builds/${buildType}/${item.slug}`}
                className="px-4 py-1.5 bg-warframe-gold text-black font-display font-bold rounded-lg hover:bg-warframe-gold-light transition-colors text-sm"
              >
                View Builds →
              </Link>
            )}
          </div>
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        {/* Warframe stats */}
        {item.category === "Warframes" && (
          <section className="bg-warframe-surface border border-warframe-border rounded-xl p-5">
            <h2 className="font-display text-xl font-bold text-warframe-text mb-4">Base Stats</h2>
            <div className="grid grid-cols-2 gap-3">
              {[
                { label: "Health", value: item.health, color: "text-red-400", bar: "bg-red-400" },
                { label: "Shield", value: item.shield, color: "text-blue-400", bar: "bg-blue-400" },
                { label: "Armor", value: item.armor, color: "text-yellow-400", bar: "bg-yellow-400" },
                { label: "Energy", value: item.energy, color: "text-purple-400", bar: "bg-purple-400" },
              ].map((s) => s.value != null && (
                <div key={s.label} className="bg-warframe-darker rounded-lg p-3">
                  <div className="flex justify-between items-baseline mb-1.5">
                    <span className={`text-xs font-semibold ${s.color}`}>{s.label}</span>
                    <span className="font-display font-bold text-warframe-text">{formatNumber(s.value!)}</span>
                  </div>
                  <div className="h-1 bg-warframe-border rounded-full overflow-hidden">
                    <div
                      className={`h-full ${s.bar} rounded-full`}
                      style={{ width: `${Math.min(100, (s.value! / 1500) * 100)}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
            {item.passiveDescription && (
              <div className="mt-4 p-3 bg-warframe-darker rounded-lg">
                <p className="text-xs text-warframe-muted font-semibold mb-1">PASSIVE</p>
                <p className="text-warframe-text text-sm">{item.passiveDescription}</p>
              </div>
            )}
          </section>
        )}

        {/* Weapon stats */}
        {["Primary", "Secondary", "Melee", "Arch-Gun", "Arch-Melee"].includes(item.category) && (
          <section className="bg-warframe-surface border border-warframe-border rounded-xl p-5">
            <h2 className="font-display text-xl font-bold text-warframe-text mb-4">Weapon Stats</h2>
            <div className="space-y-2 text-sm">
              {[
                { label: "Total Damage", value: item.totalDamage != null ? formatNumber(item.totalDamage) : null },
                { label: "Critical Chance", value: item.criticalChance != null ? formatPercent(item.criticalChance) : null },
                { label: "Critical Multiplier", value: item.criticalMultiplier != null ? `${item.criticalMultiplier.toFixed(1)}x` : null },
                { label: "Status Chance", value: item.procChance != null ? formatPercent(item.procChance) : null },
                { label: "Fire Rate", value: item.fireRate != null ? item.fireRate.toFixed(2) : null },
                { label: "Magazine", value: item.magazineSize != null ? String(item.magazineSize) : null },
                { label: "Reload Time", value: item.reloadTime != null ? `${item.reloadTime.toFixed(1)}s` : null },
                { label: "Multishot", value: item.multishot != null && item.multishot > 1 ? item.multishot.toFixed(1) : null },
                { label: "Trigger", value: item.trigger || null },
              ]
                .filter((s) => s.value)
                .map((s) => (
                  <div key={s.label} className="flex justify-between py-1.5 border-b border-warframe-border last:border-0">
                    <span className="text-warframe-muted">{s.label}</span>
                    <span className="text-warframe-text font-medium">{s.value}</span>
                  </div>
                ))}
            </div>
            {primaryDamage.length > 0 && (
              <div className="mt-4">
                <p className="text-xs text-warframe-muted font-semibold mb-2">DAMAGE BREAKDOWN</p>
                <div className="space-y-1.5">
                  {primaryDamage.slice(0, 5).map(([type, value]) => (
                    <div key={type} className="flex items-center gap-2 text-xs">
                      <span className="w-20 text-warframe-muted capitalize">{type}</span>
                      <div className="flex-1 h-1.5 bg-warframe-border rounded-full overflow-hidden">
                        <div
                          className="h-full bg-warframe-gold rounded-full"
                          style={{ width: `${(value / item.totalDamage!) * 100}%` }}
                        />
                      </div>
                      <span className="w-12 text-right text-warframe-text">{value.toFixed(1)}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </section>
        )}

        {/* Abilities */}
        {item.abilities && item.abilities.length > 0 && (
          <section className="bg-warframe-surface border border-warframe-border rounded-xl p-5 md:col-span-2">
            <h2 className="font-display text-xl font-bold text-warframe-text mb-4">Abilities</h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
              {item.abilities.map((ability, i) => (
                <div key={ability.uniqueName} className="bg-warframe-darker rounded-lg p-3">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="w-6 h-6 rounded-full bg-warframe-gold/20 border border-warframe-gold/40 flex items-center justify-center text-warframe-gold text-xs font-bold flex-shrink-0">
                      {i + 1}
                    </span>
                    <p className="font-display font-bold text-warframe-text text-sm leading-tight">{ability.name}</p>
                  </div>
                  <p className="text-warframe-muted text-xs leading-relaxed">{ability.description}</p>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Components / Acquisition */}
        {item.components && item.components.length > 0 && (
          <section className="bg-warframe-surface border border-warframe-border rounded-xl p-5 md:col-span-2">
            <h2 className="font-display text-xl font-bold text-warframe-text mb-4">Acquisition</h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {item.components
                .filter((c) => c.drops && c.drops.length > 0)
                .slice(0, 6)
                .map((component) => (
                  <div key={component.name} className="bg-warframe-darker rounded-lg p-3">
                    <p className="font-display font-semibold text-warframe-text text-sm mb-2">{component.name}</p>
                    <div className="space-y-1">
                      {component.drops.slice(0, 3).map((drop, di) => (
                        <div key={di} className="text-xs">
                          <p className={`font-medium ${getRarityColor(drop.rarity)}`}>{drop.rarity}</p>
                          <p className="text-warframe-muted truncate">{drop.location}</p>
                          <p className="text-warframe-muted">{(drop.chance * 100).toFixed(2)}%</p>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
            </div>
          </section>
        )}

        {/* Drops */}
        {item.drops && item.drops.length > 0 && (
          <section className="bg-warframe-surface border border-warframe-border rounded-xl p-5 md:col-span-2">
            <h2 className="font-display text-xl font-bold text-warframe-text mb-4">Drop Locations</h2>
            <div className="space-y-2 max-h-64 overflow-y-auto pr-1">
              {item.drops.slice(0, 20).map((drop, i) => (
                <div key={i} className="flex items-center justify-between text-sm py-1.5 border-b border-warframe-border last:border-0">
                  <span className="text-warframe-muted flex-1 min-w-0 truncate">{drop.location}</span>
                  <div className="flex items-center gap-3 ml-3 flex-shrink-0">
                    <span className={`text-xs font-medium ${getRarityColor(drop.rarity)}`}>{drop.rarity}</span>
                    <span className="text-warframe-muted text-xs">{(drop.chance * 100).toFixed(2)}%</span>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
