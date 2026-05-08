"use client";

import Link from "next/link";
import { cn } from "@/lib/utils";

interface PaginationProps {
  page: number;
  totalPages: number;
  buildHref: (page: number) => string;
}

export default function Pagination({ page, totalPages, buildHref }: PaginationProps) {
  if (totalPages <= 1) return null;

  const pages: (number | "...")[] = [];
  if (totalPages <= 7) {
    for (let i = 1; i <= totalPages; i++) pages.push(i);
  } else {
    pages.push(1);
    if (page > 3) pages.push("...");
    for (let i = Math.max(2, page - 1); i <= Math.min(totalPages - 1, page + 1); i++) pages.push(i);
    if (page < totalPages - 2) pages.push("...");
    pages.push(totalPages);
  }

  return (
    <div className="flex items-center justify-center gap-1 mt-8">
      {page > 1 && (
        <Link
          href={buildHref(page - 1)}
          className="px-3 py-1.5 rounded bg-warframe-surface border border-warframe-border text-warframe-muted hover:text-warframe-text hover:border-warframe-gold/40 text-sm transition-colors"
        >
          ← Prev
        </Link>
      )}
      {pages.map((p, i) =>
        p === "..." ? (
          <span key={`ellipsis-${i}`} className="px-2 text-warframe-muted text-sm">…</span>
        ) : (
          <Link
            key={p}
            href={buildHref(p)}
            className={cn(
              "px-3 py-1.5 rounded border text-sm transition-colors",
              p === page
                ? "bg-warframe-gold/20 border-warframe-gold/50 text-warframe-gold"
                : "bg-warframe-surface border-warframe-border text-warframe-muted hover:text-warframe-text hover:border-warframe-gold/40"
            )}
          >
            {p}
          </Link>
        )
      )}
      {page < totalPages && (
        <Link
          href={buildHref(page + 1)}
          className="px-3 py-1.5 rounded bg-warframe-surface border border-warframe-border text-warframe-muted hover:text-warframe-text hover:border-warframe-gold/40 text-sm transition-colors"
        >
          Next →
        </Link>
      )}
    </div>
  );
}
