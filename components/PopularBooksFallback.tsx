"use client";

import { useState, useEffect } from "react";
import { getPopularBooks } from "@/lib/gutenberg";
import type { Book } from "@/lib/gutenberg";
import BookCard from "@/components/BookCard";
import BookCardSkeleton from "@/components/BookCardSkeleton";

export default function PopularBooksFallback() {
  const [featured, setFeatured] = useState<Book[]>([]);
  const [trending, setTrending] = useState<Book[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      try {
        const popular = await getPopularBooks(1);
        setFeatured(popular.results.slice(0, 6));
        setTrending(popular.results.slice(6, 18));
      } catch (e) {
        console.error(e);
      } finally {
        setLoading(false);
      }
    }
    load();
  }, []);

  if (loading) {
    return (
      <>
        <section className="mb-12">
          <h2 className="text-2xl font-serif font-bold mb-6">⭐ Featured</h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-4">
            {Array.from({ length: 6 }).map((_, i) => (
              <BookCardSkeleton key={i} />
            ))}
          </div>
        </section>
        <section>
          <h2 className="text-2xl font-serif font-bold mb-6">🔥 Most Downloaded</h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-4">
            {Array.from({ length: 12 }).map((_, i) => (
              <BookCardSkeleton key={i} />
            ))}
          </div>
        </section>
      </>
    );
  }

  return (
    <>
      {featured.length > 0 && (
        <section className="mb-12">
          <h2 className="text-2xl font-serif font-bold mb-6">⭐ Featured</h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-4">
            {featured.map((book) => (
              <BookCard key={book.id} book={book} />
            ))}
          </div>
        </section>
      )}
      {trending.length > 0 && (
        <section>
          <h2 className="text-2xl font-serif font-bold mb-6">🔥 Most Downloaded</h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-4">
            {trending.map((book) => (
              <BookCard key={book.id} book={book} />
            ))}
          </div>
        </section>
      )}
    </>
  );
}
