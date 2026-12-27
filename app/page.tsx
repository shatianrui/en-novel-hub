import Link from "next/link";
import { getPopularBooks, CATEGORIES } from "@/lib/gutenberg";
import BookCard from "@/components/BookCard";
import PopularBooksFallback from "@/components/PopularBooksFallback";

export const revalidate = 3600;

export default async function HomePage() {
  let featured: Awaited<ReturnType<typeof getPopularBooks>>["results"] = [];
  let trending: Awaited<ReturnType<typeof getPopularBooks>>["results"] = [];

  try {
    const popular = await getPopularBooks(1);
    featured = popular.results.slice(0, 6);
    trending = popular.results.slice(6, 18);
  } catch (e) {
    console.error("Failed to load popular books at build time:", e);
  }

  const hasServerData = featured.length > 0 || trending.length > 0;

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

      {hasServerData ? (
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
      ) : (
        <PopularBooksFallback />
      )}
    </div>
  );
}
