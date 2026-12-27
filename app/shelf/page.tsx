"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import type { Book } from "@/lib/gutenberg";

export default function ShelfPage() {
  const [shelf, setShelf] = useState<Partial<Book>[]>([]);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    setShelf(JSON.parse(localStorage.getItem("shelf") || "[]"));
    setLoaded(true);
  }, []);

  const remove = (id: number) => {
    const next = shelf.filter((b) => b.id !== id);
    localStorage.setItem("shelf", JSON.stringify(next));
    setShelf(next);
  };

  if (!loaded) return null;

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-serif font-bold mb-8">⭐ My Shelf</h1>

      {shelf.length === 0 ? (
        <div className="text-center py-20 opacity-50">
          <p className="text-5xl mb-4">📭</p>
          <p className="text-lg mb-2">Your shelf is empty</p>
          <p className="text-sm mb-6">Books you bookmark will appear here.</p>
          <Link href="/" className="px-5 py-2.5 rounded-lg bg-indigo-600 text-white hover:bg-indigo-700">
            Browse Books
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
          {shelf.map((book) => (
            <div key={book.id} className="book-card rounded-xl overflow-hidden border relative group" style={{ backgroundColor: "var(--card)", borderColor: "var(--border)" }}>
              <Link href={`/book?id=${book.id}`}>
                <div className="aspect-[2/3] relative" style={{ backgroundColor: "var(--border)" }}>
                  {book.cover_url ? (
                    <img src={book.cover_url} alt={book.title} className="w-full h-full object-cover" loading="lazy" />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-4xl opacity-30">📖</div>
                  )}
                </div>
                <div className="p-3">
                  <h3 className="font-semibold text-sm line-clamp-2">{book.title}</h3>
                  <p className="text-xs opacity-60 mt-1 line-clamp-1">
                    {book.authors?.map((a) => a.name).join(", ")}
                  </p>
                </div>
              </Link>
              <button
                onClick={() => remove(book.id!)}
                className="absolute top-2 right-2 w-7 h-7 rounded-full bg-red-500 text-white text-xs opacity-0 group-hover:opacity-100 transition-opacity"
                title="Remove from shelf"
              >
                ✕
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
