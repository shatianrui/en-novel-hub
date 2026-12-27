"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { getPopularBooks, CATEGORIES } from "@/lib/gutenberg";
import type { Book } from "@/lib/gutenberg";
import BookCard from "@/components/BookCard";

export default function HomePage() {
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

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <section className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-serif font-bold mb-4">
          Read Free English Novels
        </h1>
        <p className="text-lg opacity-70 max-w-2xl mx-auto">
          70,000+ public domain books from Project Gutenberg. Search, read online, and download in EPUB or TXT.
        </p>
      </section>

      <section className="mb-10">
        <div className="flex flex-wrap gap-2 justify-center">
          {CATEGORIES.map((cat) => (
            <Link
              key={cat.topic}
              href={`/search?q=${encodeURIComponent(cat.topic)}`}
              className="px-4 py-2 rounded-full border text-sm hover:bg-indigo-500 hover:text-white hover:border-indigo-500 transition-colors"
              style={{ borderColor: "var(--border)" }}
            >
              {cat.name}
            </Link>
          ))}
        </div>
      </section>

      {loading ? (
        <div className="text-center py-20">
          <div className="text-4xl mb-4 animate-pulse">📚</div>
          <p className="opacity-60">Loading books...</p>
        </div>
      ) : (
        <>
          <section className="mb-12">
            <h2 className="text-2xl font-serif font-bold mb-6">⭐ Featured</h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-4">
              {featured.map((book) => (
                <BookCard key={book.id} book={book} />
              ))}
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-serif font-bold mb-6">🔥 Most Downloaded</h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-4">
              {trending.map((book) => (
                <BookCard key={book.id} book={book} />
              ))}
            </div>
          </section>
        </>
      )}
    </div>
  );
}
