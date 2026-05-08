import Link from "next/link";
import Image from "next/image";
import type { NormalizedItem } from "@/types/item";
import { getCategoryColor } from "@/lib/utils";

interface ItemCardProps {
  item: NormalizedItem;
  showCategory?: boolean;
}

export default function ItemCard({ item, showCategory = true }: ItemCardProps) {
  return (
    <Link
      href={`/items/${item.slug}`}
      className="group block bg-warframe-surface border border-warframe-border rounded-lg overflow-hidden card-hover"
    >
      {/* Image */}
      <div className="relative bg-warframe-darker aspect-square flex items-center justify-center p-4">
        <Image
          src={item.imageUrl}
          alt={item.name}
          width={120}
          height={120}
          className="object-contain w-full h-full group-hover:scale-105 transition-transform duration-300"
          unoptimized
        />
        {item.isPrime && (
          <div className="absolute top-2 right-2 w-5 h-5 rounded-full bg-warframe-gold/20 border border-warframe-gold/40 flex items-center justify-center">
            <span className="text-warframe-gold text-[10px]">★</span>
          </div>
        )}
      </div>

      {/* Info */}
      <div className="p-3">
        <h3 className="font-display font-semibold text-warframe-text text-sm leading-tight truncate group-hover:text-warframe-gold transition-colors">
          {item.name}
        </h3>
        <div className="flex items-center justify-between mt-1.5 gap-1">
          {showCategory && (
            <span
              className={`text-xs px-1.5 py-0.5 rounded font-medium ${getCategoryColor(item.category)}`}
            >
              {item.category}
            </span>
          )}
          {item.masteryReq !== undefined && item.masteryReq > 0 && (
            <span className="text-xs text-warframe-muted flex items-center gap-0.5 ml-auto">
              <span className="text-warframe-gold">★</span>
              {item.masteryReq}
            </span>
          )}
        </div>
      </div>
    </Link>
  );
}
