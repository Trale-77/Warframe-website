"use client";

import { useState, useEffect, useCallback } from "react";

const STORAGE_KEY = "warframe_collection";

function readStorage(): Set<string> {
  if (typeof window === "undefined") return new Set();
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? new Set<string>(JSON.parse(raw)) : new Set();
  } catch {
    return new Set();
  }
}

function writeStorage(slugs: Set<string>): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify([...slugs]));
  } catch {
    // ignore quota errors
  }
}

export function useCollection() {
  const [owned, setOwned] = useState<Set<string>>(new Set());

  useEffect(() => {
    setOwned(readStorage());
  }, []);

  const addItem = useCallback((slug: string) => {
    setOwned((prev) => {
      const next = new Set(prev);
      next.add(slug);
      writeStorage(next);
      return next;
    });
  }, []);

  const removeItem = useCallback((slug: string) => {
    setOwned((prev) => {
      const next = new Set(prev);
      next.delete(slug);
      writeStorage(next);
      return next;
    });
  }, []);

  const toggleItem = useCallback((slug: string) => {
    setOwned((prev) => {
      const next = new Set(prev);
      if (next.has(slug)) {
        next.delete(slug);
      } else {
        next.add(slug);
      }
      writeStorage(next);
      return next;
    });
  }, []);

  const isOwned = useCallback(
    (slug: string) => owned.has(slug),
    [owned]
  );

  const getOwned = useCallback(() => [...owned], [owned]);

  return { owned, addItem, removeItem, toggleItem, isOwned, getOwned };
}
