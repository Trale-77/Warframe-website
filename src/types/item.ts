export type ItemCategory =
  | "Warframes"
  | "Primary"
  | "Secondary"
  | "Melee"
  | "Arch-Gun"
  | "Arch-Melee"
  | "Archwing"
  | "Pets"
  | "Sentinels"
  | "Mods"
  | "Resources"
  | "Relics"
  | "Arcanes"
  | "Gear"
  | "Misc";

export interface AbilityInfo {
  name: string;
  description: string;
  imageName: string;
  uniqueName: string;
}

export interface DropInfo {
  location: string;
  type: string;
  rarity: "Common" | "Uncommon" | "Rare" | string;
  chance: number;
}

export interface ComponentInfo {
  name: string;
  imageName: string;
  itemCount: number;
  drops: DropInfo[];
  tradable?: boolean;
  type?: string;
}

export interface NormalizedItem {
  uniqueName: string;
  name: string;
  slug: string;
  description: string;
  category: string;
  imageName: string;
  imageUrl: string;
  wikiaThumbnail?: string;
  wikiaUrl?: string;
  tradable: boolean;
  masteryReq?: number;
  isPrime?: boolean;
  releaseDate?: string;
  // Warframe-specific
  health?: number;
  shield?: number;
  armor?: number;
  energy?: number;
  sprint?: number;
  abilities?: AbilityInfo[];
  passiveDescription?: string;
  aura?: string;
  polarities?: string[];
  // Weapon-specific
  damage?: Record<string, number>;
  criticalChance?: number;
  criticalMultiplier?: number;
  procChance?: number;
  fireRate?: number;
  magazineSize?: number;
  totalDamage?: number;
  accuracy?: number;
  multishot?: number;
  reloadTime?: number;
  trigger?: string;
  noise?: string;
  type?: string;
  slot?: number;
  disposition?: number;
  // Shared acquisition
  components?: ComponentInfo[];
  drops?: DropInfo[];
}

export interface ItemListParams {
  category?: string;
  query?: string;
  page?: number;
  pageSize?: number;
  sortBy?: "name" | "masteryReq" | "totalDamage";
  sortDir?: "asc" | "desc";
}

export interface PaginatedItems {
  items: NormalizedItem[];
  total: number;
  page: number;
  pageSize: number;
  totalPages: number;
}

export interface SearchManifestItem {
  name: string;
  slug: string;
  category: string;
  imageName: string;
  imageUrl: string;
  masteryReq?: number;
}
