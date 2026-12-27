import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex items-center justify-center min-h-[60vh]">
      <div className="text-center">
        <p className="text-6xl mb-4">📭</p>
        <h1 className="text-2xl font-bold mb-2">Page not found</h1>
        <Link href="/" className="text-indigo-500 underline">Go home</Link>
      </div>
    </div>
  );
}
