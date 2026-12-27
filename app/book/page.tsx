"use client";

import { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import BookDetailClient from "./BookDetailClient";

function BookContent() {
  const searchParams = useSearchParams();
  const bookId = parseInt(searchParams.get("id") || "0") || 0;
  return <BookDetailClient bookId={bookId} />;
}

export default function BookPage() {
  return (
    <Suspense fallback={<div className="text-center py-20 opacity-60">Loading...</div>}>
      <BookContent />
    </Suspense>
  );
}
