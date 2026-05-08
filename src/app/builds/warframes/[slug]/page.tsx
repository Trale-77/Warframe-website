import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getBuildBySlug, getWarframeBuildSlugs } from "@/lib/builds";
import { getItemBySlug } from "@/lib/items";
import { getRoleColor, getPolarityColor, getPolaritySymbol } from "@/lib/utils";
import type { BuildVariant } from "@/types/build";
import ModSlot from "@/components/ModSlot";

export async function generateStaticParams() {
  return getWarframeBuildSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
  const build = getBuildBySlug(params.slug);
  if (!build) return { title: "Build Not Found" };
  return {
    title: `${build.itemName} Builds`,
    description: `Top builds for ${build.itemName} in Warframe — mod loadouts, strategies, and arcane recommendations.`,
  };
}

function BuildVariantSection({ variant }: { variant: BuildVariant }) {
  return (
    <div className="bg-warframe-surface border border-warframe-border rounded-xl overflow-hidden mb-6">
      {/* Build header */}
      <div className="border-b border-warframe-border p-5">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <h3 className="font-display text-xl font-bold text-warframe-text mb-1.5">{variant.name}</h3>
            <div className="flex flex-wrap gap-1.5">
              {variant.role.map((r) => (
                <span key={r} className={`text-xs px-2 py-0.5 rounded border font-medium ${getRoleColor(r)}`}>{r}</span>
              ))}
              <span className={`text-xs px-2 py-0.5 rounded border font-medium ${
                variant.difficulty === "Beginner" ? "text-teal-400 border-teal-400/30 bg-teal-400/10" :
                variant.difficulty === "Intermediate" ? "text-yellow-400 border-yellow-400/30 bg-yellow-400/10" :
                "text-red-400 border-red-400/30 bg-red-400/10"
              }`}>
                {variant.difficulty}
              </span>
              <span className="text-xs px-2 py-0.5 rounded border font-medium text-warframe-muted border-warframe-border bg-warframe-darker">
                {variant.formaCount} Forma
              </span>
            </div>
          </div>
        </div>
        <p className="text-warframe-muted text-sm mt-3 italic">{variant.playstyle}</p>
      </div>

      {/* Mod loadout */}
      <div className="p-5">
        <div className="flex items-center justify-between mb-3">
          <h4 className="font-display font-bold text-warframe-text">Mod Loadout</h4>
          <span className="text-xs text-warframe-muted">{variant.modLoadout.totalCost} / 74 capacity</span>
        </div>

        {variant.modLoadout.aura && (
          <div className="mb-3 flex items-center gap-2">
            <span className="text-xs text-warframe-muted">Aura:</span>
            <span className="text-xs px-2 py-0.5 rounded bg-warframe-gold/10 border border-warframe-gold/30 text-warframe-gold font-medium">
              {variant.modLoadout.aura}
            </span>
          </div>
        )}

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 mb-3">
          {variant.modLoadout.slots.map((mod, i) => (
            <ModSlot key={i} mod={mod} />
          ))}
        </div>

        {variant.modLoadout.exilusSlot && (
          <div className="mb-3">
            <p className="text-xs text-warframe-muted mb-1.5">Exilus Slot</p>
            <div className="max-w-xs">
              <ModSlot mod={variant.modLoadout.exilusSlot} />
            </div>
          </div>
        )}

        {variant.modLoadout.arcaneSockets && variant.modLoadout.arcaneSockets.length > 0 && (
          <div className="mt-4">
            <p className="text-xs text-warframe-muted mb-2 font-semibold uppercase tracking-wider">Arcanes</p>
            <div className="grid sm:grid-cols-2 gap-2">
              {variant.modLoadout.arcaneSockets.map((arcane) => (
                <div key={arcane.name} className="bg-warframe-darker rounded-lg p-3 border border-warframe-border">
                  <div className="flex items-start justify-between gap-1 mb-1">
                    <p className="font-display font-semibold text-warframe-gold text-xs">{arcane.name}</p>
                    <span className="text-xs text-warframe-muted flex-shrink-0">R{arcane.rank}</span>
                  </div>
                  <p className="text-warframe-muted text-[10px] leading-tight">{arcane.description}</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Description + Strengths/Weaknesses */}
      <div className="border-t border-warframe-border p-5 grid md:grid-cols-2 gap-6">
        <div>
          <h4 className="font-display font-bold text-warframe-text mb-2">Strategy</h4>
          <p className="text-warframe-muted text-sm leading-relaxed">{variant.description}</p>
          {variant.notes && (
            <div className="mt-3 p-3 bg-warframe-gold/5 border border-warframe-gold/20 rounded-lg">
              <p className="text-warframe-gold text-xs font-semibold mb-1">Note</p>
              <p className="text-warframe-muted text-xs">{variant.notes}</p>
            </div>
          )}
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <h4 className="font-display font-bold text-green-400 mb-2">Strengths</h4>
            <ul className="space-y-1.5">
              {variant.strengths.map((s, i) => (
                <li key={i} className="flex gap-2 text-xs text-warframe-muted">
                  <span className="text-green-400 flex-shrink-0 mt-0.5">✓</span>
                  <span>{s}</span>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="font-display font-bold text-red-400 mb-2">Weaknesses</h4>
            <ul className="space-y-1.5">
              {variant.weaknesses.map((w, i) => (
                <li key={i} className="flex gap-2 text-xs text-warframe-muted">
                  <span className="text-red-400 flex-shrink-0 mt-0.5">✗</span>
                  <span>{w}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function WarframeBuildPage({ params }: { params: { slug: string } }) {
  const build = getBuildBySlug(params.slug);
  if (!build) notFound();

  const item = getItemBySlug(params.slug);

  return (
    <div className="max-w-5xl mx-auto px-4 py-8">
      {/* Breadcrumb */}
      <div className="flex items-center gap-2 text-sm text-warframe-muted mb-6">
        <Link href="/builds" className="hover:text-warframe-text">Builds</Link>
        <span>›</span>
        <Link href="/builds" className="hover:text-warframe-text">Warframes</Link>
        <span>›</span>
        <span className="text-warframe-text">{build.itemName}</span>
      </div>

      {/* Header */}
      <div className="flex items-center gap-5 mb-8 bg-warframe-surface border border-warframe-border rounded-xl p-5">
        <div className="w-24 h-24 bg-warframe-darker rounded-xl border border-warframe-border flex items-center justify-center flex-shrink-0">
          <Image src={build.imageUrl} alt={build.itemName} width={80} height={80} className="object-contain w-16 h-16" unoptimized />
        </div>
        <div className="flex-1">
          <p className="text-warframe-muted text-sm mb-1">Warframe Build Guide</p>
          <h1 className="font-display text-3xl font-bold text-warframe-text mb-2">{build.itemName}</h1>
          <div className="flex flex-wrap gap-2">
            <Link href={`/items/${params.slug}`} className="text-xs px-3 py-1 rounded border border-warframe-border bg-warframe-darker text-warframe-muted hover:text-warframe-text hover:border-warframe-gold/30 transition-colors">
              View Item Stats →
            </Link>
            {item?.wikiaUrl && (
              <a href={item.wikiaUrl} target="_blank" rel="noopener noreferrer" className="text-xs px-3 py-1 rounded border border-warframe-border bg-warframe-darker text-warframe-muted hover:text-warframe-text transition-colors">
                Warframe Wiki ↗
              </a>
            )}
          </div>
        </div>
        <div className="text-right flex-shrink-0">
          <p className="text-warframe-gold font-display text-2xl font-bold">{build.builds.length}</p>
          <p className="text-warframe-muted text-xs">Build{build.builds.length > 1 ? "s" : ""}</p>
        </div>
      </div>

      {/* All build variants */}
      {build.builds.map((variant) => (
        <BuildVariantSection key={variant.id} variant={variant} />
      ))}
    </div>
  );
}
