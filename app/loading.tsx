export default function Loading() {
  return (
    <div className="min-h-screen animate-pulse bg-white">
      {/* Hero */}
      <div className="h-[55vh] bg-[#F0F0F0]" />
      {/* Category strip */}
      <div className="mx-auto max-w-[1350px] px-5 py-10">
        <div className="flex gap-4 overflow-hidden">
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="h-28 w-36 flex-shrink-0 rounded-xl bg-[#F0F0F0]" />
          ))}
        </div>
      </div>
      {/* Product grid */}
      <div className="mx-auto max-w-[1350px] px-5 pb-16">
        <div className="mb-6 h-7 w-48 rounded bg-[#F0F0F0]" />
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {Array.from({ length: 8 }).map((_, i) => (
            <div key={i} className="rounded-xl bg-[#F0F0F0]" style={{ aspectRatio: "3/3.8" }} />
          ))}
        </div>
      </div>
    </div>
  );
}
