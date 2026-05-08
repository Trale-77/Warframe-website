import type { Metadata } from "next";
import Link from "next/link";
import { getWeapons, getAllItems } from "@/lib/items";
import ItemCard from "@/components/ItemCard";
import Pagination from "@/components/Pagination";

export const metadata: Metadata = {
  title: "Weapons",
  description: "Browse all Warframe weapons — Primary, Secondary, and Melee with full stats and top builds.",
};

const WEAPON_CATEGORIES = ["All", "Primary", "Secondary", "Melee"];

interface SearchParams {
  category?: string;
  q?: string;
  page?: string;
}

export default function WeaponsPage({ searchParams }: { searchParams: SearchParams }) {
  const category = searchParams.category || "All";
  const query = searchParams.q || "";
  const page = parseInt(searchParams.page || "1", 10);

  const filterCategory = category !== "All" ? category : undefined;
  const result = getAllItems({
    category: filterCategory,
    query,
    page,
    pageSize: 48,
  });

  // If no category specified, show all weapons
  const filteredItems = category === "All"
    ? (() => {
        const weapons = getWeapons();
        const queried = query ? weapons.filter(w => w.name.toLowerCase().includes(query.toLowerCase())) : weapons;
        const total = queried.length;
        const totalPages = Math.ceil(total / 48);
        return { items: queried.slice((page - 1) * 48, page * 48), total, page, pageSize: 48, totalPages };
      })()
    : result;

  function buildHref(params: { category?: string; page?: number; q?: string }) {
    const p = new URLSearchParams();
    if (params.category && params.category !== "All") p.set("category", params.category);
    if (params.q || query) p.set("q", params.q ?? query);
    if (params.page && params.page > 1) p.set("page", String(params.page));
    const str = p.toString();
    return `/weapons${str ? `?${str}` : ""}`;
  }

  const allWeapons = getWeapons();
  const categoryCounts = {
    All: allWeapons.length,
    Primary: allWeapons.filter(w => w.category === "Primary").length,
    Secondary: allWeapons.filter(w => w.category === "Secondary").length,
    Melee: allWeapons.filter(w => w.category === "Melee").length,
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="mb-6">
        <div className="flex items-center gap-3 mb-2">
          <Link href="/items" className="text-warframe-muted hover:text-warframe-text text-sm">Items</Link>
          <span className="text-warframe-border">›</span>
          <span className="text-warframe-text text-sm">Weapons</span>
        </div>
        <h1 className="font-display text-4xl font-bold text-warframe-text mb-1">Weapons</h1>
        <p className="text-warframe-muted">
          {filteredItems.total.toLocaleString()} weapons
          {category !== "All" && ` in ${category}`}
          {query && ` matching "${query}"`}
        </p>
      </div>

      {/* Category tabs */}
      <div className="flex gap-2 mb-6">
        {WEAPON_CATEGORIES.map((cat) => (
          <Link
            key={cat}
            href={buildHref({ category: cat, page: 1 })}
            className={`px-4 py-1.5 rounded-lg border text-sm font-medium transition-colors ${
              cat === category
                ? "bg-warframe-gold/10 border-warframe-gold/40 text-warframe-gold"
                : "bg-warframe-surface border-warframe-border text-warframe-muted hover:text-warframe-text"
            }`}
          >
            {cat}
            <span className="ml-1.5 text-xs opacity-60">{categoryCounts[cat as keyof typeof categoryCounts]}</span>
          </Link>
        ))}
      </div>

      {/* Search */}
      <form className="flex gap-3 mb-6" action="/weapons">
        <input type="hidden" name="category" value={category} />
        <input
          type="text"
          name="q"
          defaultValue={query}
          placeholder="Search weapons..."
          className="flex-1 max-w-sm bg-warframe-surface border border-warframe-border rounded-lg px-4 py-2 text-warframe-text placeholder:text-warframe-muted focus:outline-none focus:border-warframe-gold/50 text-sm"
        />
        <button type="submit" className="px-4 py-2 bg-warframe-gold text-black font-display font-bold rounded-lg hover:bg-warframe-gold-light text-sm">
          Search
        </button>
      </form>

      {/* Grid */}
      {filteredItems.items.length === 0 ? (
        <div className="text-center py-16 text-warframe-muted">
          <p className="text-2xl mb-2">No weapons found</p>
          <p>Try adjusting your search.</p>
        </div>
      ) : (
        <>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-3">
            {filteredItems.items.map((item) => (
              <ItemCard key={item.uniqueName} item={item} showCategory={category === "All"} />
            ))}
          </div>
          <Pagination
            page={filteredItems.page}
            totalPages={filteredItems.totalPages}
            buildHref={(p) => buildHref({ page: p })}
          />
        </>
      )}
    </div>
  );
}
