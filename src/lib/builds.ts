import type { ItemBuild, BuildRole } from "@/types/build";

import saryn from "@/data/builds/warframes/saryn.json";
import mesa from "@/data/builds/warframes/mesa.json";
import rhino from "@/data/builds/warframes/rhino.json";
import wisp from "@/data/builds/warframes/wisp.json";
import nekros from "@/data/builds/warframes/nekros.json";
import volt from "@/data/builds/warframes/volt.json";
import nidus from "@/data/builds/warframes/nidus.json";
import octavia from "@/data/builds/warframes/octavia.json";
import khora from "@/data/builds/warframes/khora.json";
import revenant from "@/data/builds/warframes/revenant.json";
import trinity from "@/data/builds/warframes/trinity.json";
import protea from "@/data/builds/warframes/protea.json";
import kullervo from "@/data/builds/warframes/kullervo.json";
import gara from "@/data/builds/warframes/gara.json";

import rubicoPrime from "@/data/builds/weapons/rubico-prime.json";
import kuvaNukor from "@/data/builds/weapons/kuva-nukor.json";
import acceltra from "@/data/builds/weapons/acceltra.json";
import stropha from "@/data/builds/weapons/stropha.json";
import cedo from "@/data/builds/weapons/cedo.json";
import glaivePrime from "@/data/builds/weapons/glaive-prime.json";
import laetum from "@/data/builds/weapons/laetum.json";
import felarx from "@/data/builds/weapons/felarx.json";

export const WARFRAME_BUILDS: ItemBuild[] = [
  saryn, mesa, rhino, wisp, nekros, volt, nidus, octavia, khora, revenant, trinity, protea, kullervo, gara,
] as ItemBuild[];

export const WEAPON_BUILDS: ItemBuild[] = [
  rubicoPrime, kuvaNukor, acceltra, stropha, cedo, glaivePrime, laetum, felarx,
] as ItemBuild[];

export const ALL_BUILDS: ItemBuild[] = [...WARFRAME_BUILDS, ...WEAPON_BUILDS];

export function getAllWarframeBuilds(): ItemBuild[] {
  return WARFRAME_BUILDS;
}

export function getAllWeaponBuilds(): ItemBuild[] {
  return WEAPON_BUILDS;
}

export function getBuildBySlug(slug: string): ItemBuild | null {
  return ALL_BUILDS.find((b) => b.itemSlug === slug) ?? null;
}

export function getBuildsByRole(role: BuildRole): ItemBuild[] {
  return ALL_BUILDS.filter((b) =>
    b.builds.some((v) => v.role.includes(role))
  );
}

export function getAllBuildSlugs(): string[] {
  return ALL_BUILDS.map((b) => b.itemSlug);
}

export function getWarframeBuildSlugs(): string[] {
  return WARFRAME_BUILDS.map((b) => b.itemSlug);
}

export function getWeaponBuildSlugs(): string[] {
  return WEAPON_BUILDS.map((b) => b.itemSlug);
}

export function hasBuild(slug: string): boolean {
  return ALL_BUILDS.some((b) => b.itemSlug === slug);
}
