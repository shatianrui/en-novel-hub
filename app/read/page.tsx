"use client";

import { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import ReaderClient from "./ReaderClient";

function ReadContent() {
  const searchParams = useSearchParams();
  const bookId = parseInt(searchParams.get("id") || "0") || 0;
  const chapterIdx = parseInt(searchParams.get("chapter") || "0") || 0;
  return <ReaderClient bookId={bookId} chapterIdx={chapterIdx} />;
}

export default function ReadPage() {
  return (
    <Suspense fallback={<div className="text-center py-20 opacity-60">Loading...</div>}>
      <ReadContent />
    </Suspense>
  );
}
