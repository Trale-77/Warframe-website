import Link from "next/link";
import Image from "next/image";
import type { ItemBuild } from "@/types/build";
import { getRoleColor } from "@/lib/utils";

interface BuildCardProps {
  build: ItemBuild;
  type: "warframe" | "weapon";
}

export default function BuildCard({ build, type }: BuildCardProps) {
  const firstVariant = build.builds[0];
  const allRoles = Array.from(new Set(build.builds.flatMap((b) => b.role)));

  return (
    <Link
      href={`/builds/${type}s/${build.itemSlug}`}
      className="group block bg-warframe-surface border border-warframe-border rounded-lg overflow-hidden card-hover"
    >
      <div className="flex items-center gap-4 p-4">
        <div className="relative w-16 h-16 rounded-lg bg-warframe-darker border border-warframe-border flex-shrink-0 flex items-center justify-center">
          <Image
            src={build.imageUrl}
            alt={build.itemName}
            width={56}
            height={56}
            className="object-contain w-12 h-12 group-hover:scale-105 transition-transform"
            unoptimized
          />
        </div>
        <div className="flex-1 min-w-0">
          <h3 className="font-display font-bold text-warframe-text group-hover:text-warframe-gold transition-colors truncate">
            {build.itemName}
          </h3>
          {firstVariant && (
            <p className="text-warframe-muted text-xs mt-0.5 line-clamp-1">
              {firstVariant.playstyle}
            </p>
          )}
          <div className="flex flex-wrap gap-1 mt-2">
            {allRoles.slice(0, 3).map((role) => (
              <span
                key={role}
                className={`text-xs px-1.5 py-0.5 rounded border font-medium ${getRoleColor(role)}`}
              >
                {role}
              </span>
            ))}
          </div>
        </div>
        <div className="text-right flex-shrink-0">
          <p className="text-warframe-muted text-xs">{build.builds.length} build{build.builds.length > 1 ? "s" : ""}</p>
          <p className="text-warframe-gold text-xs mt-1">View →</p>
        </div>
      </div>
    </Link>
  );
}
