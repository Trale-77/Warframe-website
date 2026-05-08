"use client";

import Link from "next/link";
import Image from "next/image";
import { useCollection } from "@/lib/collection";
import { ALL_BUILDS } from "@/lib/builds";
import { getRoleColor } from "@/lib/utils";

export default function MyBuildsPage() {
  const { owned, getOwned } = useCollection();
  const ownedSlugs = getOwned();

  const myBuilds = ALL_BUILDS.filter((b) => ownedSlugs.includes(b.itemSlug));

  return (
    <div className="max-w-5xl mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="font-display text-4xl font-bold text-warframe-text mb-2">My Builds</h1>
        <p className="text-warframe-muted">
          Builds for Warframes and weapons in your collection. Add items to your collection by clicking the{" "}
          <span className="text-warframe-gold">+</span> button on any item card.
        </p>
      </div>

      {ownedSlugs.length === 0 ? (
        <div className="text-center py-20 border border-dashed border-warframe-border rounded-xl">
          <div className="text-4xl mb-4">📦</div>
          <h2 className="font-display text-2xl font-bold text-warframe-text mb-2">Your collection is empty</h2>
          <p className="text-warframe-muted mb-6">
            Browse Warframes and weapons, then click the <span className="text-warframe-gold font-bold">+</span> button to add them to your collection.
          </p>
          <div className="flex gap-3 justify-center">
            <Link href="/warframes" className="px-5 py-2 bg-warframe-gold text-black font-display font-bold rounded-lg hover:bg-warframe-gold-light text-sm">
              Browse Warframes
            </Link>
            <Link href="/weapons" className="px-5 py-2 bg-warframe-surface border border-warframe-border text-warframe-text rounded-lg hover:border-warframe-gold/40 text-sm">
              Browse Weapons
            </Link>
          </div>
        </div>
      ) : myBuilds.length === 0 ? (
        <div>
          {/* Owned items without builds */}
          <div className="mb-8">
            <div className="p-5 bg-warframe-surface border border-warframe-border rounded-xl">
              <h2 className="font-display text-xl font-bold text-warframe-text mb-2">Your Collection</h2>
              <p className="text-warframe-muted text-sm mb-4">
                You have {ownedSlugs.length} item{ownedSlugs.length > 1 ? "s" : ""} in your collection, but none of them have curated builds yet.
              </p>
              <div className="flex flex-wrap gap-2">
                {ownedSlugs.map((slug) => (
                  <span key={slug} className="px-2 py-1 rounded bg-warframe-darker border border-warframe-border text-warframe-muted text-xs">
                    {slug}
                  </span>
                ))}
              </div>
            </div>
          </div>
          <div className="text-center">
            <Link href="/builds" className="text-warframe-gold hover:text-warframe-gold-light text-sm">
              Browse all available builds →
            </Link>
          </div>
        </div>
      ) : (
        <div>
          <div className="flex items-center justify-between mb-6">
            <p className="text-warframe-muted text-sm">
              Showing builds for <span className="text-warframe-gold font-medium">{myBuilds.length}</span> items from your collection
            </p>
            <Link href="/builds" className="text-warframe-gold hover:text-warframe-gold-light text-xs">
              All builds →
            </Link>
          </div>

          <div className="space-y-4">
            {myBuilds.map((build) => {
              const type = build.itemCategory === "Warframe" ? "warframes" : "weapons";
              return (
                <Link
                  key={build.itemSlug}
                  href={`/builds/${type}/${build.itemSlug}`}
                  className="group flex items-center gap-4 p-4 bg-warframe-surface border border-warframe-border rounded-xl card-hover"
                >
                  <div className="w-16 h-16 bg-warframe-darker rounded-lg border border-warframe-border flex items-center justify-center flex-shrink-0">
                    <Image
                      src={build.imageUrl}
                      alt={build.itemName}
                      width={48}
                      height={48}
                      className="object-contain w-12 h-12 group-hover:scale-105 transition-transform"
                      unoptimized
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <h3 className="font-display font-bold text-warframe-text group-hover:text-warframe-gold transition-colors">
                        {build.itemName}
                      </h3>
                      <span className="text-xs text-warframe-muted border border-warframe-border rounded px-1.5 py-0.5">
                        {build.itemCategory}
                      </span>
                    </div>
                    <div className="flex flex-wrap gap-1">
                      {Array.from(new Set(build.builds.flatMap((b) => b.role))).slice(0, 3).map((role) => (
                        <span key={role} className={`text-xs px-1.5 py-0.5 rounded border font-medium ${getRoleColor(role)}`}>
                          {role}
                        </span>
                      ))}
                    </div>
                    <p className="text-warframe-muted text-xs mt-1.5">
                      {build.builds.length} build variant{build.builds.length > 1 ? "s" : ""}
                    </p>
                  </div>
                  <span className="text-warframe-gold text-sm flex-shrink-0">View builds →</span>
                </Link>
              );
            })}
          </div>
        </div>
      )}

      {/* Collection management tip */}
      {ownedSlugs.length > 0 && (
        <div className="mt-8 p-4 bg-warframe-surface/50 border border-warframe-border rounded-lg text-xs text-warframe-muted">
          <span className="text-warframe-gold font-medium">Tip:</span> Your collection is saved in your browser — no account needed. Visit any Warframe or weapon page and click <span className="text-warframe-gold">+</span> or <span className="text-warframe-gold">✓</span> to toggle ownership.
        </div>
      )}
    </div>
  );
}
