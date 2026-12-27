"use client";

import { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import { getBookById, fetchBookText, splitIntoChapters } from "@/lib/gutenberg";
import type { Book } from "@/lib/gutenberg";

export default function ReaderClient({ bookId, chapterIdx }: { bookId: number; chapterIdx: number }) {
  const [book, setBook] = useState<Book | null>(null);
  const [chapters, setChapters] = useState<{ title: string; content: string }[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [fontSize, setFontSize] = useState(18);
  const [lineHeight, setLineHeight] = useState(1.9);

  useEffect(() => {
    async function load() {
      try {
        const b = await getBookById(bookId);
        setBook(b);
        const text = await fetchBookText(b);
        const ch = splitIntoChapters(text);
        setChapters(ch);
      } catch (e) {
        setError("Failed to load book. Please try again.");
      } finally {
        setLoading(false);
      }
    }
    load();
  }, [bookId]);

  useEffect(() => {
    localStorage.setItem(`progress_${bookId}`, String(chapterIdx));
  }, [bookId, chapterIdx]);

  useEffect(() => {
    const fs = localStorage.getItem("reader_fontSize");
    const lh = localStorage.getItem("reader_lineHeight");
    if (fs) setFontSize(parseInt(fs));
    if (lh) setLineHeight(parseFloat(lh));
  }, []);

  const changeFontSize = useCallback((delta: number) => {
    setFontSize((prev) => {
      const next = Math.min(28, Math.max(12, prev + delta));
      localStorage.setItem("reader_fontSize", String(next));
      return next;
    });
  }, []);

  const changeLineHeight = useCallback((delta: number) => {
    setLineHeight((prev) => {
      const next = Math.min(2.5, Math.max(1.4, parseFloat((prev + delta).toFixed(1))));
      localStorage.setItem("reader_lineHeight", String(next));
      return next;
    });
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="text-center">
          <div className="text-4xl mb-4 animate-pulse">📚</div>
          <p className="opacity-60">Loading book...</p>
        </div>
      </div>
    );
  }

  if (error || !book) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="text-center">
          <p className="text-4xl mb-4">⚠️</p>
          <p>{error || "Book not found"}</p>
          <Link href="/" className="text-indigo-500 underline mt-4 inline-block">Go home</Link>
        </div>
      </div>
    );
  }

  const chapter = chapters[chapterIdx];
  const paragraphs = chapter?.content.split(/\r?\n\r?\n/).filter((p) => p.trim()) || [];

  return (
    <div className="max-w-3xl mx-auto px-4 py-6">
      <div className="flex items-center justify-between mb-6 flex-wrap gap-2">
        <Link href={`/book?id=${bookId}`} className="text-sm opacity-60 hover:underline">
          ← {book.title}
        </Link>
        <div className="flex items-center gap-2 text-sm">
          <button onClick={() => changeFontSize(-1)} className="px-2 py-1 border rounded" style={{ borderColor: "var(--border)" }}>A-</button>
          <button onClick={() => changeFontSize(1)} className="px-2 py-1 border rounded" style={{ borderColor: "var(--border)" }}>A+</button>
          <button onClick={() => changeLineHeight(-0.1)} className="px-2 py-1 border rounded" style={{ borderColor: "var(--border)" }}>≡-</button>
          <button onClick={() => changeLineHeight(0.1)} className="px-2 py-1 border rounded" style={{ borderColor: "var(--border)" }}>≡+</button>
        </div>
      </div>

      <div className="mb-4 text-sm opacity-50">
        Chapter {chapterIdx + 1} of {chapters.length}
      </div>

      <h1 className="text-2xl font-serif font-bold mb-6">{chapter?.title || "Full Text"}</h1>

      <div
        className="reader-content"
        style={{ fontSize: `${fontSize}px`, lineHeight }}
      >
        {paragraphs.map((p, i) => (
          <p key={i}>{p.trim()}</p>
        ))}
      </div>

      <div className="flex justify-between mt-12 pt-6 border-t" style={{ borderColor: "var(--border)" }}>
        {chapterIdx > 0 ? (
          <Link href={`/read?id=${bookId}&chapter=${chapterIdx - 1}`} className="px-5 py-2.5 rounded-lg border hover:bg-gray-100 dark:hover:bg-gray-800" style={{ borderColor: "var(--border)" }}>
            ← Previous
          </Link>
        ) : <span />}
        {chapterIdx < chapters.length - 1 ? (
          <Link href={`/read?id=${bookId}&chapter=${chapterIdx + 1}`} className="px-5 py-2.5 rounded-lg bg-indigo-600 text-white hover:bg-indigo-700">
            Next →
          </Link>
        ) : (
          <Link href={`/book?id=${bookId}`} className="px-5 py-2.5 rounded-lg bg-indigo-600 text-white hover:bg-indigo-700">
            Finish ✓
          </Link>
        )}
      </div>

      <div className="mt-6">
        <div className="text-xs opacity-50 mb-1">Reading progress</div>
        <div className="h-2 rounded-full overflow-hidden" style={{ backgroundColor: "var(--border)" }}>
          <div
            className="h-full bg-indigo-500 transition-all"
            style={{ width: `${((chapterIdx + 1) / chapters.length) * 100}%` }}
          />
        </div>
      </div>
    </div>
  );
}
