import type { ModEntry, Polarity } from "@/types/build";
import { getPolaritySymbol, getPolarityColor, cn } from "@/lib/utils";

interface ModSlotProps {
  mod: ModEntry | null;
  polarity?: Polarity;
}

export default function ModSlot({ mod, polarity }: ModSlotProps) {
  if (!mod) {
    return (
      <div className="border border-dashed border-warframe-border rounded-lg p-3 flex items-center justify-center min-h-[80px]">
        <span className={`text-xl ${getPolarityColor(polarity || "None")}`}>
          {getPolaritySymbol(polarity || "None")}
        </span>
      </div>
    );
  }

  const rankPips = Array.from({ length: mod.maxRank }, (_, i) => i < mod.rank);

  return (
    <div className="bg-warframe-darker border border-warframe-border rounded-lg p-3 flex flex-col gap-1.5 min-h-[80px]">
      <div className="flex items-start justify-between gap-1">
        <p className="font-display font-semibold text-warframe-text text-xs leading-tight flex-1">
          {mod.name}
        </p>
        <span className={cn("text-xs font-bold flex-shrink-0", getPolarityColor(mod.polarity))}>
          {getPolaritySymbol(mod.polarity)}
        </span>
      </div>
      <p className="text-warframe-muted text-[10px] leading-tight line-clamp-2">
        {mod.description}
      </p>
      <div className="flex items-center justify-between mt-auto">
        <div className="flex gap-0.5">
          {rankPips.map((filled, i) => (
            <div
              key={i}
              className={cn(
                "w-1.5 h-1.5 rounded-full",
                filled ? "bg-warframe-gold" : "bg-warframe-border"
              )}
            />
          ))}
        </div>
        <span className="text-warframe-muted text-[10px]">{mod.cost} ⚡</span>
      </div>
    </div>
  );
}
