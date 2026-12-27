"use client";

import { useState, useEffect } from "react";
import type { Book } from "@/lib/gutenberg";

export default function AddToShelf({ book }: { book: Book }) {
  const [added, setAdded] = useState(false);

  useEffect(() => {
    const shelf = JSON.parse(localStorage.getItem("shelf") || "[]");
    setAdded(shelf.some((b: Book) => b.id === book.id));
  }, [book.id]);

  const toggle = () => {
    const shelf = JSON.parse(localStorage.getItem("shelf") || "[]");
    let next;
    if (added) {
      next = shelf.filter((b: Book) => b.id !== book.id);
    } else {
      const entry = {
        id: book.id,
        title: book.title,
        authors: book.authors,
        cover_url: book.cover_url,
        downloads_count: book.downloads_count,
      };
      next = [entry, ...shelf];
    }
    localStorage.setItem("shelf", JSON.stringify(next));
    setAdded(!added);
  };

  return (
    <button
      onClick={toggle}
      className={`px-6 py-3 rounded-lg font-medium border transition-colors ${
        added
          ? "bg-amber-100 border-amber-400 text-amber-800 dark:bg-amber-900 dark:text-amber-200 dark:border-amber-700"
          : "hover:bg-gray-100 dark:hover:bg-gray-800"
      }`}
      style={!added ? { borderColor: "var(--border)" } : {}}
    >
      {added ? "⭐ On Shelf" : "☆ Add to Shelf"}
    </button>
  );
}
