export type BuildRole = "DPS" | "Tank" | "Support" | "Utility" | "Speedrun" | "Endgame" | "Beginner" | "Stealth";

export type Polarity = "Madurai" | "Vazarin" | "Naramon" | "Zenurik" | "Unairu" | "Penjaga" | "None";

export type Difficulty = "Beginner" | "Intermediate" | "Expert";

export interface ModEntry {
  name: string;
  rank: number;
  maxRank: number;
  description: string;
  polarity: Polarity;
  cost: number;
}

export interface ArcaneEntry {
  name: string;
  rank: number;
  description: string;
}

export interface ModLoadout {
  totalCost: number;
  aura?: string;
  slots: (ModEntry | null)[];
  exilusSlot?: ModEntry | null;
  arcaneSockets?: ArcaneEntry[];
}

export interface BuildVariant {
  id: string;
  name: string;
  role: BuildRole[];
  difficulty: Difficulty;
  formaCount: number;
  description: string;
  playstyle: string;
  strengths: string[];
  weaknesses: string[];
  modLoadout: ModLoadout;
  notes?: string;
}

export interface ItemBuild {
  itemName: string;
  itemSlug: string;
  itemCategory: "Warframe" | "Primary" | "Secondary" | "Melee";
  imageUrl: string;
  builds: BuildVariant[];
}
