import ReaderClient from "./ReaderClient";

export const dynamicParams = false;

export function generateStaticParams() {
  return [{ id: "1", chapter: "0" }];
}

export default function Page({ params }: { params: { id: string; chapter: string } }) {
  return <ReaderClient bookId={parseInt(params.id)} chapterIdx={parseInt(params.chapter) || 0} />;
}
