import type { NormalizedItem, ItemListParams, PaginatedItems } from "@/types/item";
import { toSlug, getCDNImageUrl } from "./utils";

type RawItem = Record<string, any>; // warframe-items has no TS types

const DISPLAY_CATEGORIES = [
  "Warframes",
  "Primary",
  "Secondary",
  "Melee",
  "Arch-Gun",
  "Arch-Melee",
  "Archwing",
  "Pets",
  "Sentinels",
  "Mods",
  "Resources",
  "Relics",
  "Arcanes",
  "Gear",
];

let _allItems: NormalizedItem[] | null = null;
let _itemsBySlug: Map<string, NormalizedItem> | null = null;

function normalizeItem(raw: RawItem): NormalizedItem {
  const slug = toSlug(raw.name || "unknown");
  const imageUrl = getCDNImageUrl(raw.imageName || "");

  return {
    uniqueName: raw.uniqueName || "",
    name: raw.name || "Unknown",
    slug,
    description: raw.description || "",
    category: raw.category || "Misc",
    imageName: raw.imageName || "",
    imageUrl,
    wikiaThumbnail: raw.wikiaThumbnail,
    wikiaUrl: raw.wikiaUrl,
    tradable: raw.tradable ?? false,
    masteryReq: raw.masteryReq,
    isPrime: raw.isPrime,
    releaseDate: raw.releaseDate,
    // Warframe stats
    health: raw.health,
    shield: raw.shield,
    armor: raw.armor,
    energy: raw.energy ?? raw.power,
    sprint: raw.sprint ?? raw.sprintSpeed,
    abilities: raw.abilities?.map((a: RawItem) => ({
      name: a.name,
      description: a.description,
      imageName: a.imageName,
      uniqueName: a.uniqueName,
    })),
    passiveDescription: raw.passiveDescription,
    aura: raw.aura,
    polarities: raw.polarities,
    // Weapon stats
    damage: raw.damage,
    criticalChance: raw.criticalChance,
    criticalMultiplier: raw.criticalMultiplier,
    procChance: raw.procChance,
    fireRate: raw.fireRate,
    magazineSize: raw.magazineSize,
    totalDamage: raw.totalDamage,
    accuracy: raw.accuracy,
    multishot: raw.multishot,
    reloadTime: raw.reloadTime,
    trigger: raw.trigger,
    noise: raw.noise,
    type: raw.type,
    slot: raw.slot,
    disposition: raw.omegaAttenuation,
    // Acquisition
    components: raw.components?.map((c: RawItem) => ({
      name: c.name,
      imageName: c.imageName,
      itemCount: c.itemCount,
      drops: c.drops || [],
      tradable: c.tradable,
      type: c.type,
    })),
    drops: raw.drops,
  };
}

function loadAllItems(): NormalizedItem[] {
  if (_allItems) return _allItems;

  const Items = require("warframe-items");
  const raw: RawItem[] = new Items();

  _allItems = raw
    .filter(
      (item: RawItem) =>
        item.name &&
        item.category &&
        DISPLAY_CATEGORIES.includes(item.category)
    )
    .map(normalizeItem);

  // Deduplicate by slug (keep first occurrence)
  const seen = new Set<string>();
  _allItems = _allItems.filter((item) => {
    if (seen.has(item.slug)) return false;
    seen.add(item.slug);
    return true;
  });

  _itemsBySlug = new Map(_allItems.map((i) => [i.slug, i]));
  return _allItems;
}

export function getAllItems(params: ItemListParams = {}): PaginatedItems {
  const {
    category,
    query,
    page = 1,
    pageSize = 48,
    sortBy = "name",
    sortDir = "asc",
  } = params;

  let items = loadAllItems();

  if (category && category !== "All") {
    items = items.filter((i) => i.category === category);
  }

  if (query) {
    const q = query.toLowerCase();
    items = items.filter(
      (i) =>
        i.name.toLowerCase().includes(q) ||
        i.description.toLowerCase().includes(q)
    );
  }

  items = [...items].sort((a, b) => {
    let aVal: number | string = a.name;
    let bVal: number | string = b.name;

    if (sortBy === "masteryReq") {
      aVal = a.masteryReq ?? 0;
      bVal = b.masteryReq ?? 0;
    } else if (sortBy === "totalDamage") {
      aVal = a.totalDamage ?? 0;
      bVal = b.totalDamage ?? 0;
    }

    if (typeof aVal === "string" && typeof bVal === "string") {
      return sortDir === "asc"
        ? aVal.localeCompare(bVal)
        : bVal.localeCompare(aVal);
    }
    return sortDir === "asc"
      ? (aVal as number) - (bVal as number)
      : (bVal as number) - (aVal as number);
  });

  const total = items.length;
  const totalPages = Math.ceil(total / pageSize);
  const safeP = Math.max(1, Math.min(page, totalPages || 1));
  const start = (safeP - 1) * pageSize;

  return {
    items: items.slice(start, start + pageSize),
    total,
    page: safeP,
    pageSize,
    totalPages,
  };
}

export function getItemBySlug(slug: string): NormalizedItem | null {
  if (!_itemsBySlug) loadAllItems();
  return _itemsBySlug?.get(slug) ?? null;
}

export function getItemsByCategory(category: string): NormalizedItem[] {
  return loadAllItems().filter((i) => i.category === category);
}

export function getWarframes(): NormalizedItem[] {
  return getItemsByCategory("Warframes");
}

export function getWeapons(): NormalizedItem[] {
  const all = loadAllItems();
  return all.filter((i) =>
    ["Primary", "Secondary", "Melee"].includes(i.category)
  );
}

export function getAllSlugs(): string[] {
  return loadAllItems().map((i) => i.slug);
}

export function getSearchManifest() {
  return loadAllItems().map((i) => ({
    name: i.name,
    slug: i.slug,
    category: i.category,
    imageName: i.imageName,
    imageUrl: i.imageUrl,
    masteryReq: i.masteryReq,
  }));
}

export function getCategoryCount(): Record<string, number> {
  const counts: Record<string, number> = {};
  for (const item of loadAllItems()) {
    counts[item.category] = (counts[item.category] || 0) + 1;
  }
  return counts;
}
