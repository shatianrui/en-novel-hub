export default function BookCardSkeleton() {
  return (
    <div className="rounded-xl overflow-hidden border animate-pulse" style={{ backgroundColor: "var(--card)", borderColor: "var(--border)" }}>
      <div className="aspect-[2/3]" style={{ backgroundColor: "var(--border)" }} />
      <div className="p-3">
        <div className="h-4 rounded w-full mb-2" style={{ backgroundColor: "var(--border)" }} />
        <div className="h-3 rounded w-2/3 mb-2" style={{ backgroundColor: "var(--border)" }} />
        <div className="h-3 rounded w-1/3" style={{ backgroundColor: "var(--border)" }} />
      </div>
    </div>
  );
}
