"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";

export default function Navbar() {
  const [dark, setDark] = useState(false);
  const [query, setQuery] = useState("");
  const router = useRouter();

  useEffect(() => {
    const saved = localStorage.getItem("theme");
    if (saved === "dark") {
      setDark(true);
      document.documentElement.classList.add("dark");
    }
  }, []);

  const toggleTheme = () => {
    const next = !dark;
    setDark(next);
    localStorage.setItem("theme", next ? "dark" : "light");
    document.documentElement.classList.toggle("dark", next);
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) {
      router.push(`/search?q=${encodeURIComponent(query.trim())}`);
    }
  };

  return (
    <nav className="sticky top-0 z-50 border-b backdrop-blur-md bg-opacity-90" style={{ borderColor: "var(--border)", backgroundColor: "var(--bg)" }}>
      <div className="max-w-6xl mx-auto px-4 py-3 flex items-center gap-4 flex-wrap">
        <Link href="/" className="text-xl font-bold font-serif tracking-tight">
          📚 EnNovel Hub
        </Link>

        <form onSubmit={handleSearch} className="flex-1 min-w-[200px] max-w-md">
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search novels, authors..."
            className="w-full px-4 py-2 rounded-full border text-sm outline-none focus:ring-2 focus:ring-indigo-400"
            style={{ backgroundColor: "var(--card)", borderColor: "var(--border)", color: "var(--text)" }}
          />
        </form>

        <div className="flex items-center gap-3 ml-auto">
          <Link href="/shelf" className="text-sm hover:underline">
            ⭐ Shelf
          </Link>
          <button
            onClick={toggleTheme}
            className="px-3 py-1.5 rounded-full border text-sm hover:opacity-80"
            style={{ borderColor: "var(--border)", backgroundColor: "var(--card)", color: "var(--text)" }}
          >
            {dark ? "☀️ Light" : "🌙 Dark"}
          </button>
        </div>
      </div>
    </nav>
  );
}
