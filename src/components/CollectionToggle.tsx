"use client";

import { useCollection } from "@/lib/collection";
import { cn } from "@/lib/utils";

interface CollectionToggleProps {
  slug: string;
  className?: string;
}

export default function CollectionToggle({ slug, className }: CollectionToggleProps) {
  const { isOwned, toggleItem } = useCollection();
  const owned = isOwned(slug);

  return (
    <button
      onClick={(e) => {
        e.preventDefault();
        e.stopPropagation();
        toggleItem(slug);
      }}
      title={owned ? "Remove from My Collection" : "Add to My Collection"}
      className={cn(
        "w-7 h-7 rounded-full flex items-center justify-center border transition-all text-xs",
        owned
          ? "bg-warframe-gold/20 border-warframe-gold text-warframe-gold"
          : "bg-warframe-surface border-warframe-border text-warframe-muted hover:border-warframe-gold/50 hover:text-warframe-gold",
        className
      )}
    >
      {owned ? "✓" : "+"}
    </button>
  );
}
