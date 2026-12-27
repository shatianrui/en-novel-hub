export interface Book {
  id: number;
  title: string;
  authors: { name: string; birth_year?: number; death_year?: number }[];
  subjects: string[];
  bookshelves: string[];
  languages: string[];
  downloads_count: number;
  cover_url: string | null;
  formats: Record<string, string>;
  description?: string;
}

export interface SearchResult {
  count: number;
  next: string | null;
  previous: string | null;
  results: Book[];
}

const GUTENBERG_API = "https://gutendex.com/books";
const COVER_BASE = "https://www.gutenberg.org/cache/epub";

const memoryCache = new Map<string, { data: unknown; expiry: number }>();
const CACHE_TTL = 5 * 60 * 1000;

function getCached<T>(key: string): T | null {
  const entry = memoryCache.get(key);
  if (entry && entry.expiry > Date.now()) {
    return entry.data as T;
  }
  if (entry) memoryCache.delete(key);
  return null;
}

function setCache(key: string, data: unknown): void {
  memoryCache.set(key, { data, expiry: Date.now() + CACHE_TTL });
}

const BROWSER_HEADERS = {
  "User-Agent": "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36",
  "Accept": "application/json, text/plain, */*",
  "Accept-Language": "en-US,en;q=0.9",
  "Referer": "https://gutendex.com/",
};

async function fetchWithCache<T>(url: string, revalidate: number): Promise<T> {
  const cacheKey = url;
  const cached = getCached<T>(cacheKey);
  if (cached) return cached;

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 15000);
  try {
    const res = await fetch(url, {
      next: { revalidate },
      signal: controller.signal,
      headers: BROWSER_HEADERS,
    });
    if (!res.ok) throw new Error("Request failed");
    const data = await res.json();
    setCache(cacheKey, data);
    return data as T;
  } finally {
    clearTimeout(timeout);
  }
}

function buildCoverUrl(id: number, formats: Record<string, string>): string | null {
  if (formats["image/jpeg"]) return formats["image/jpeg"].replace(".cover.medium.", ".cover.small.");
  return `${COVER_BASE}/${id}/pg${id}.cover.small.jpg`;
}

function mapBook(raw: any): Book {
  const formats: Record<string, string> = {};
  for (const [mime, url] of Object.entries(raw.formats || {})) {
    formats[mime as string] = url as string;
  }
  return {
    id: raw.id,
    title: raw.title,
    authors: (raw.authors || []).map((a: any) => ({
      name: a.name,
      birth_year: a.birth_year,
      death_year: a.death_year,
    })),
    subjects: raw.subjects || [],
    bookshelves: raw.bookshelves || [],
    languages: raw.languages || [],
    downloads_count: raw.download_count || 0,
    cover_url: buildCoverUrl(raw.id, formats),
    formats,
  };
}

export async function searchBooks(query: string, page = 1): Promise<SearchResult> {
  const url = `${GUTENBERG_API}/?search=${encodeURIComponent(query)}&page=${page}&languages=en`;
  const data = await fetchWithCache<any>(url, 3600);
  return {
    count: data.count,
    next: data.next,
    previous: data.previous,
    results: (data.results || []).map(mapBook),
  };
}

export async function getPopularBooks(page = 1): Promise<SearchResult> {
  const url = `${GUTENBERG_API}/?languages=en&page=${page}&sort=downloads`;
  const data = await fetchWithCache<any>(url, 3600);
  return {
    count: data.count,
    next: data.next,
    previous: data.previous,
    results: (data.results || []).map(mapBook),
  };
}

export async function getBookById(id: number): Promise<Book> {
  const data = await fetchWithCache<any>(`${GUTENBERG_API}/${id}/`, 86400);
  return mapBook(data);
}

export async function getBooksBySubject(subject: string, page = 1): Promise<SearchResult> {
  const url = `${GUTENBERG_API}/?topic=${encodeURIComponent(subject)}&languages=en&page=${page}`;
  const data = await fetchWithCache<any>(url, 3600);
  return {
    count: data.count,
    next: data.next,
    previous: data.previous,
    results: (data.results || []).map(mapBook),
  };
}

export function getTextUrl(book: Book): string | null {
  return (
    book.formats["text/plain; charset=utf-8"] ||
    book.formats["text/plain"] ||
    book.formats["text/plain; charset=us-ascii"] ||
    null
  );
}

export function getEpubUrl(book: Book): string | null {
  return (
    book.formats["application/epub+zip"] ||
    book.formats["application/x-epub+zip"] ||
    null
  );
}

export function getKindleUrl(book: Book): string | null {
  return (
    book.formats["application/x-mobipocket-ebook"] ||
    book.formats["text/html"] ||
    null
  );
}

export async function fetchBookText(book: Book): Promise<string> {
  const url = getTextUrl(book);
  if (!url) throw new Error("No text format available");
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 30000);
  try {
    const res = await fetch(url, { signal: controller.signal, headers: BROWSER_HEADERS });
    if (!res.ok) throw new Error("Failed to fetch text");
    return res.text();
  } finally {
    clearTimeout(timeout);
  }
}

export function splitIntoChapters(text: string): { title: string; content: string }[] {
  const lines = text.split(/\r?\n/);
  const chapters: { title: string; content: string }[] = [];
  let currentTitle = "Full Text";
  let currentLines: string[] = [];

  const chapterPatterns = [
    /^CHAPTER\s+[IVXLCDM0-9]+/i,
    /^Chapter\s+[0-9]+/i,
    /^PART\s+[IVXLCDM0-9]+/i,
    /^BOOK\s+[IVXLCDM0-9]+/i,
    /^PROLOGUE/i,
    /^EPILOGUE/i,
    /^\d+\.\s+/,
  ];

  for (const line of lines) {
    const trimmed = line.trim();
    const isChapter = chapterPatterns.some((p) => p.test(trimmed)) && trimmed.length < 100;
    if (isChapter && currentLines.length > 0) {
      chapters.push({ title: currentTitle, content: currentLines.join("\n") });
      currentTitle = trimmed;
      currentLines = [line];
    } else {
      currentLines.push(line);
    }
  }
  if (currentLines.length > 0) {
    chapters.push({ title: currentTitle, content: currentLines.join("\n") });
  }

  if (chapters.length <= 1) {
    const chunkSize = 4000;
    const words = text.split(/\s+/);
    for (let i = 0; i < words.length; i += chunkSize) {
      const chunk = words.slice(i, i + chunkSize).join(" ");
      chapters.push({ title: `Section ${Math.floor(i / chunkSize) + 1}`, content: chunk });
    }
  }

  return chapters;
}

export const CATEGORIES = [
  { name: "Adventure", topic: "Adventure" },
  { name: "Fantasy", topic: "Fantasy" },
  { name: "Science Fiction", topic: "Science Fiction" },
  { name: "Mystery", topic: "Detective" },
  { name: "Romance", topic: "Love" },
  { name: "Horror", topic: "Horror" },
  { name: "Classics", topic: "Classics" },
  { name: "Philosophy", topic: "Philosophy" },
  { name: "History", topic: "History" },
  { name: "Poetry", topic: "Poetry" },
];
