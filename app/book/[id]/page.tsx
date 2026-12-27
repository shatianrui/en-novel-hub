import BookDetailClient from "./BookDetailClient";

export const dynamicParams = false;

export function generateStaticParams() {
  return [{ id: "1" }];
}

export default function Page({ params }: { params: { id: string } }) {
  return <BookDetailClient bookId={parseInt(params.id)} />;
}
