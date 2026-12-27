import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";

export const metadata: Metadata = {
  title: "EnNovel Hub — Free English Novels",
  description: "Read and download 70,000+ free English novels from Project Gutenberg. Search classics, adventure, fantasy, sci-fi and more.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://gutendex.com" />
        <link rel="preconnect" href="https://www.gutenberg.org" crossOrigin="anonymous" />
        <link rel="dns-prefetch" href="https://gutendex.com" />
        <link rel="dns-prefetch" href="https://www.gutenberg.org" />
      </head>
      <body className="font-sans antialiased min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-1">{children}</main>
        <footer className="border-t py-6 mt-12" style={{ borderColor: "var(--border)" }}>
          <div className="max-w-6xl mx-auto px-4 text-center text-sm opacity-60">
            EnNovel Hub — Powered by{" "}
            <a href="https://www.gutenberg.org" target="_blank" rel="noopener noreferrer" className="underline">
              Project Gutenberg
            </a>
            . All books are in the public domain.
          </div>
        </footer>
      </body>
    </html>
  );
}
