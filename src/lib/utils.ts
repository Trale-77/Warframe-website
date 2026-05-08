import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function toSlug(name: string): string {
  return name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

const CDN_BASE = "https://cdn.warframestat.us/img";

export function getCDNImageUrl(imageName: string): string {
  if (!imageName) return "/placeholder-item.png";
  return `${CDN_BASE}/${imageName}`;
}

export function formatPercent(value: number): string {
  return `${(value * 100).toFixed(1)}%`;
}

export function formatNumber(value: number): string {
  return Math.round(value).toLocaleString();
}

export function getRarityColor(rarity: string): string {
  switch (rarity.toLowerCase()) {
    case "common":
      return "text-gray-400";
    case "uncommon":
      return "text-blue-400";
    case "rare":
      return "text-amber-400";
    case "legendary":
      return "text-purple-400";
    default:
      return "text-gray-400";
  }
}

export function getCategoryColor(category: string): string {
  switch (category) {
    case "Warframes":
      return "text-orange-400 bg-orange-400/10";
    case "Primary":
      return "text-blue-400 bg-blue-400/10";
    case "Secondary":
      return "text-teal-400 bg-teal-400/10";
    case "Melee":
      return "text-red-400 bg-red-400/10";
    case "Mods":
      return "text-purple-400 bg-purple-400/10";
    case "Archwing":
      return "text-cyan-400 bg-cyan-400/10";
    case "Arch-Gun":
    case "Arch-Melee":
      return "text-cyan-400 bg-cyan-400/10";
    case "Pets":
    case "Sentinels":
      return "text-green-400 bg-green-400/10";
    case "Arcanes":
      return "text-yellow-400 bg-yellow-400/10";
    case "Relics":
      return "text-indigo-400 bg-indigo-400/10";
    default:
      return "text-gray-400 bg-gray-400/10";
  }
}

export function getRoleColor(role: string): string {
  switch (role) {
    case "DPS":
      return "text-red-400 bg-red-400/10 border-red-400/30";
    case "Tank":
      return "text-yellow-400 bg-yellow-400/10 border-yellow-400/30";
    case "Support":
      return "text-green-400 bg-green-400/10 border-green-400/30";
    case "Utility":
      return "text-blue-400 bg-blue-400/10 border-blue-400/30";
    case "Endgame":
      return "text-purple-400 bg-purple-400/10 border-purple-400/30";
    case "Beginner":
      return "text-teal-400 bg-teal-400/10 border-teal-400/30";
    case "Speedrun":
      return "text-orange-400 bg-orange-400/10 border-orange-400/30";
    case "Stealth":
      return "text-gray-400 bg-gray-400/10 border-gray-400/30";
    default:
      return "text-gray-400 bg-gray-400/10 border-gray-400/30";
  }
}

export function getPolaritySymbol(polarity: string): string {
  switch (polarity.toLowerCase()) {
    case "madurai":
      return "▲";
    case "vazarin":
      return "●";
    case "naramon":
      return "◆";
    case "zenurik":
      return "━";
    case "unairu":
      return "★";
    case "penjaga":
      return "⬡";
    default:
      return "○";
  }
}

export function getPolarityColor(polarity: string): string {
  switch (polarity.toLowerCase()) {
    case "madurai":
      return "text-red-400";
    case "vazarin":
      return "text-blue-400";
    case "naramon":
      return "text-gray-400";
    case "zenurik":
      return "text-yellow-400";
    case "unairu":
      return "text-white";
    case "penjaga":
      return "text-green-400";
    default:
      return "text-gray-500";
  }
}
