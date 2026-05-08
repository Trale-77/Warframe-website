import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getBuildBySlug, getWeaponBuildSlugs } from "@/lib/builds";
import { getItemBySlug } from "@/lib/items";
import { getRoleColor, formatPercent, formatNumber } from "@/lib/utils";
import type { BuildVariant } from "@/types/build";
import ModSlot from "@/components/ModSlot";

export async function generateStaticParams() {
  return getWeaponBuildSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
  const build = getBuildBySlug(params.slug);
  if (!build) return { title: "Build Not Found" };
  return {
    title: `${build.itemName} Build`,
    description: `Best build for ${build.itemName} in Warframe — mod loadout, forma, and strategy guide.`,
  };
}

function WeaponBuildVariantSection({ variant }: { variant: BuildVariant }) {
  return (
    <div className="bg-warframe-surface border border-warframe-border rounded-xl overflow-hidden mb-6">
      <div className="border-b border-warframe-border p-5">
        <h3 className="font-display text-xl font-bold text-warframe-text mb-1.5">{variant.name}</h3>
        <div className="flex flex-wrap gap-1.5 mb-3">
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
          <span className="text-xs px-2 py-0.5 rounded border font-medium text-warframe-muted border-warframe-border">
            {variant.formaCount} Forma
          </span>
        </div>
        <p className="text-warframe-muted text-sm italic">{variant.playstyle}</p>
      </div>

      <div className="p-5">
        <div className="flex items-center justify-between mb-3">
          <h4 className="font-display font-bold text-warframe-text">Mod Loadout</h4>
          <span className="text-xs text-warframe-muted">{variant.modLoadout.totalCost} / 60 capacity</span>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 mb-3">
          {variant.modLoadout.slots.map((mod, i) => (
            <ModSlot key={i} mod={mod} />
          ))}
        </div>
        {variant.modLoadout.exilusSlot && (
          <div className="mb-3">
            <p className="text-xs text-warframe-muted mb-1.5">Exilus / Weapon Slot</p>
            <div className="max-w-xs"><ModSlot mod={variant.modLoadout.exilusSlot} /></div>
          </div>
        )}
      </div>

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
                  <span className="text-green-400 flex-shrink-0">✓</span><span>{s}</span>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="font-display font-bold text-red-400 mb-2">Weaknesses</h4>
            <ul className="space-y-1.5">
              {variant.weaknesses.map((w, i) => (
                <li key={i} className="flex gap-2 text-xs text-warframe-muted">
                  <span className="text-red-400 flex-shrink-0">✗</span><span>{w}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function WeaponBuildPage({ params }: { params: { slug: string } }) {
  const build = getBuildBySlug(params.slug);
  if (!build) notFound();

  const item = getItemBySlug(params.slug);

  return (
    <div className="max-w-5xl mx-auto px-4 py-8">
      <div className="flex items-center gap-2 text-sm text-warframe-muted mb-6">
        <Link href="/builds" className="hover:text-warframe-text">Builds</Link>
        <span>›</span>
        <span className="hover:text-warframe-text">Weapons</span>
        <span>›</span>
        <span className="text-warframe-text">{build.itemName}</span>
      </div>

      {/* Header */}
      <div className="flex items-center gap-5 mb-8 bg-warframe-surface border border-warframe-border rounded-xl p-5">
        <div className="w-24 h-24 bg-warframe-darker rounded-xl border border-warframe-border flex items-center justify-center flex-shrink-0">
          <Image src={build.imageUrl} alt={build.itemName} width={80} height={80} className="object-contain w-16 h-16" unoptimized />
        </div>
        <div className="flex-1">
          <p className="text-warframe-muted text-sm mb-1">
            {build.itemCategory} Build Guide
          </p>
          <h1 className="font-display text-3xl font-bold text-warframe-text mb-2">{build.itemName}</h1>
          {item && (
            <div className="flex gap-4 text-xs text-warframe-muted mb-2">
              {item.criticalChance != null && <span className="text-yellow-400">Crit {formatPercent(item.criticalChance)}</span>}
              {item.procChance != null && <span className="text-blue-400">Status {formatPercent(item.procChance)}</span>}
              {item.totalDamage != null && <span className="text-warframe-text">{formatNumber(item.totalDamage)} DMG</span>}
            </div>
          )}
          <div className="flex flex-wrap gap-2">
            <Link href={`/items/${params.slug}`} className="text-xs px-3 py-1 rounded border border-warframe-border bg-warframe-darker text-warframe-muted hover:text-warframe-text transition-colors">
              View Item Stats →
            </Link>
          </div>
        </div>
      </div>

      {build.builds.map((variant) => (
        <WeaponBuildVariantSection key={variant.id} variant={variant} />
      ))}
    </div>
  );
}
