import type { Metadata } from "next";
import Link from "next/link";
import { getAllItems, getCategoryCount } from "@/lib/items";
import ItemCard from "@/components/ItemCard";
import Pagination from "@/components/Pagination";

const CATEGORIES = [
  "All", "Warframes", "Primary", "Secondary", "Melee",
  "Arch-Gun", "Arch-Melee", "Archwing", "Pets", "Sentinels",
  "Mods", "Resources", "Relics", "Arcanes", "Gear",
];

const SORT_OPTIONS = [
  { label: "Name (A–Z)", value: "name-asc" },
  { label: "Name (Z–A)", value: "name-desc" },
  { label: "Mastery Rank ↑", value: "masteryReq-asc" },
  { label: "Mastery Rank ↓", value: "masteryReq-desc" },
];

export const metadata: Metadata = {
  title: "All Items",
  description: "Browse every item in Warframe — Warframes, weapons, mods, relics, arcanes, and more.",
};

interface SearchParams {
  category?: string;
  q?: string;
  page?: string;
  sort?: string;
}

export default async function ItemsPage({ searchParams }: { searchParams: SearchParams }) {
  const category = searchParams.category || "All";
  const query = searchParams.q || "";
  const page = parseInt(searchParams.page || "1", 10);
  const sort = searchParams.sort || "name-asc";
  const [sortBy, sortDir] = sort.split("-") as ["name" | "masteryReq" | "totalDamage", "asc" | "desc"];

  const counts = getCategoryCount();
  const result = getAllItems({ category: category !== "All" ? category : undefined, query, page, sortBy, sortDir });

  function buildHref(params: { category?: string; sort?: string; page?: number; q?: string }) {
    const p = new URLSearchParams();
    if (params.category && params.category !== "All") p.set("category", params.category);
    if (query) p.set("q", query);
    if (params.sort || sort !== "name-asc") p.set("sort", params.sort ?? sort);
    if (params.page && params.page > 1) p.set("page", String(params.page));
    const str = p.toString();
    return `/items${str ? `?${str}` : ""}`;
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      {/* Header */}
      <div className="mb-6">
        <h1 className="font-display text-4xl font-bold text-warframe-text mb-1">All Items</h1>
        <p className="text-warframe-muted">
          {result.total.toLocaleString()} items
          {category !== "All" && ` in ${category}`}
          {query && ` matching "${query}"`}
        </p>
      </div>

      {/* Search + Sort bar */}
      <form className="flex flex-col sm:flex-row gap-3 mb-6">
        <input
          type="text"
          name="q"
          defaultValue={query}
          placeholder="Search items..."
          className="flex-1 bg-warframe-surface border border-warframe-border rounded-lg px-4 py-2 text-warframe-text placeholder:text-warframe-muted focus:outline-none focus:border-warframe-gold/50 text-sm"
        />
        {category !== "All" && <input type="hidden" name="category" value={category} />}
        <select
          name="sort"
          defaultValue={sort}
          className="bg-warframe-surface border border-warframe-border rounded-lg px-3 py-2 text-warframe-text text-sm focus:outline-none focus:border-warframe-gold/50"
        >
          {SORT_OPTIONS.map((o) => (
            <option key={o.value} value={o.value}>{o.label}</option>
          ))}
        </select>
        <button
          type="submit"
          className="px-4 py-2 bg-warframe-gold text-black font-display font-bold rounded-lg hover:bg-warframe-gold-light text-sm"
        >
          Filter
        </button>
      </form>

      <div className="flex gap-8">
        {/* Category sidebar */}
        <aside className="hidden lg:block w-48 flex-shrink-0">
          <h2 className="text-xs font-semibold text-warframe-muted uppercase tracking-wider mb-3">Category</h2>
          <div className="flex flex-col gap-0.5">
            {CATEGORIES.map((cat) => {
              const isActive = cat === category;
              const count = cat === "All"
                ? Object.values(counts).reduce((a, b) => a + b, 0)
                : counts[cat] || 0;
              return (
                <Link
                  key={cat}
                  href={buildHref({ category: cat, page: 1 })}
                  className={`flex items-center justify-between px-3 py-1.5 rounded text-sm transition-colors ${
                    isActive
                      ? "bg-warframe-gold/10 text-warframe-gold border border-warframe-gold/30"
                      : "text-warframe-muted hover:text-warframe-text hover:bg-warframe-surface"
                  }`}
                >
                  <span>{cat}</span>
                  <span className="text-xs opacity-60">{count.toLocaleString()}</span>
                </Link>
              );
            })}
          </div>
        </aside>

        {/* Mobile category bar */}
        <div className="lg:hidden w-full mb-4">
          <div className="flex gap-2 overflow-x-auto pb-2">
            {CATEGORIES.map((cat) => (
              <Link
                key={cat}
                href={buildHref({ category: cat, page: 1 })}
                className={`flex-shrink-0 px-3 py-1.5 rounded text-xs font-medium transition-colors ${
                  cat === category
                    ? "bg-warframe-gold/10 text-warframe-gold border border-warframe-gold/30"
                    : "bg-warframe-surface text-warframe-muted border border-warframe-border"
                }`}
              >
                {cat}
              </Link>
            ))}
          </div>
        </div>

        {/* Item grid */}
        <div className="flex-1 min-w-0">
          {result.items.length === 0 ? (
            <div className="text-center py-16 text-warframe-muted">
              <p className="text-2xl mb-2">No items found</p>
              <p>Try adjusting your search or filters.</p>
            </div>
          ) : (
            <>
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 xl:grid-cols-5 gap-3">
                {result.items.map((item) => (
                  <ItemCard key={item.uniqueName} item={item} showCategory={category === "All"} />
                ))}
              </div>
              <Pagination
                page={result.page}
                totalPages={result.totalPages}
                buildHref={(p) => buildHref({ page: p })}
              />
              <p className="text-center text-warframe-muted text-xs mt-4">
                Showing {(result.page - 1) * result.pageSize + 1}–
                {Math.min(result.page * result.pageSize, result.total)} of {result.total.toLocaleString()}
              </p>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
