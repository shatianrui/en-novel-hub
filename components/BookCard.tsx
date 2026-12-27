import Link from "next/link";
import type { Book } from "@/lib/gutenberg";

export default function BookCard({ book }: { book: Book }) {
  return (
    <Link href={`/book?id=${book.id}`} className="book-card block rounded-xl overflow-hidden border" style={{ backgroundColor: "var(--card)", borderColor: "var(--border)" }}>
      <div className="aspect-[2/3] relative overflow-hidden" style={{ backgroundColor: "var(--border)" }}>
        {book.cover_url ? (
          <img
            src={book.cover_url}
            alt={book.title}
            className="w-full h-full object-cover"
            loading="lazy"
            decoding="async"
            fetchPriority="low"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-4xl opacity-30">📖</div>
        )}
      </div>
      <div className="p-3">
        <h3 className="font-semibold text-sm line-clamp-2 leading-snug">{book.title}</h3>
        <p className="text-xs opacity-60 mt-1 line-clamp-1">
          {book.authors.map((a) => a.name).join(", ") || "Unknown"}
        </p>
        <p className="text-xs opacity-40 mt-1">⬇️ {book.downloads_count.toLocaleString()}</p>
      </div>
    </Link>
  );
}
