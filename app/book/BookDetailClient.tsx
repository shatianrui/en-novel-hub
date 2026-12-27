"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { getBookById, getEpubUrl, getTextUrl, getKindleUrl } from "@/lib/gutenberg";
import type { Book } from "@/lib/gutenberg";
import AddToShelf from "@/components/AddToShelf";

export default function BookDetailClient({ bookId }: { bookId: number }) {
  const [book, setBook] = useState<Book | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    async function load() {
      try {
        const b = await getBookById(bookId);
        setBook(b);
      } catch {
        setError(true);
      } finally {
        setLoading(false);
      }
    }
    load();
  }, [bookId]);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="text-center">
          <div className="text-4xl mb-4 animate-pulse">📚</div>
          <p className="opacity-60">Loading book details...</p>
        </div>
      </div>
    );
  }

  if (error || !book) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="text-center">
          <p className="text-4xl mb-4">⚠️</p>
          <p>Book not found</p>
          <Link href="/" className="text-indigo-500 underline mt-4 inline-block">Go home</Link>
        </div>
      </div>
    );
  }

  const epubUrl = getEpubUrl(book);
  const textUrl = getTextUrl(book);
  const kindleUrl = getKindleUrl(book);

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <div className="flex flex-col md:flex-row gap-8">
        <div className="md:w-64 flex-shrink-0">
          <div className="rounded-xl overflow-hidden border shadow-lg" style={{ borderColor: "var(--border)" }}>
            {book.cover_url ? (
              <img src={book.cover_url} alt={book.title} className="w-full" loading="lazy" decoding="async" />
            ) : (
              <div className="aspect-[2/3] flex items-center justify-center text-6xl opacity-30">📖</div>
            )}
          </div>
        </div>

        <div className="flex-1">
          <h1 className="text-3xl font-serif font-bold mb-2">{book.title}</h1>
          <p className="text-lg opacity-70 mb-4">
            by {book.authors.map((a) => a.name).join(", ") || "Unknown"}
          </p>

          <div className="flex flex-wrap gap-2 mb-6">
            {book.subjects.slice(0, 6).map((s) => (
              <span key={s} className="px-3 py-1 rounded-full text-xs border" style={{ borderColor: "var(--border)" }}>
                {s}
              </span>
            ))}
          </div>

          <p className="text-sm opacity-60 mb-6">⬇️ {book.downloads_count.toLocaleString()} downloads</p>

          <div className="flex flex-wrap gap-3 mb-8">
            <Link
              href={`/read?id=${book.id}&chapter=0`}
              className="px-6 py-3 rounded-lg bg-indigo-600 text-white font-medium hover:bg-indigo-700 transition-colors"
            >
              📖 Read Online
            </Link>
            <AddToShelf book={book} />
          </div>

          <div className="border rounded-xl p-5" style={{ borderColor: "var(--border)", backgroundColor: "var(--card)" }}>
            <h2 className="font-bold text-lg mb-3">⬇️ Download</h2>
            <div className="flex flex-wrap gap-3">
              {epubUrl && (
                <a href={epubUrl} target="_blank" rel="noopener noreferrer" className="px-4 py-2 rounded-lg border hover:bg-indigo-50 dark:hover:bg-indigo-900 transition-colors" style={{ borderColor: "var(--border)" }}>
                  EPUB
                </a>
              )}
              {textUrl && (
                <a href={textUrl} target="_blank" rel="noopener noreferrer" className="px-4 py-2 rounded-lg border hover:bg-indigo-50 dark:hover:bg-indigo-900 transition-colors" style={{ borderColor: "var(--border)" }}>
                  Plain Text
                </a>
              )}
              {kindleUrl && (
                <a href={kindleUrl} target="_blank" rel="noopener noreferrer" className="px-4 py-2 rounded-lg border hover:bg-indigo-50 dark:hover:bg-indigo-900 transition-colors" style={{ borderColor: "var(--border)" }}>
                  Kindle / HTML
                </a>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
