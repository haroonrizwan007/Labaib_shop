export default function Loading() {
  return (
    <div className="min-h-screen animate-pulse bg-white">
      {/* Category header */}
      <div className="bg-[#111] py-10 px-5 text-center">
        <div className="mx-auto mb-3 h-3 w-40 rounded bg-[#333]" />
        <div className="mx-auto h-9 w-56 rounded bg-[#333]" />
        <div className="mx-auto mt-2 h-3 w-24 rounded bg-[#333]" />
      </div>
      {/* Grid area */}
      <div className="mx-auto max-w-[1350px] px-5 py-10 sm:px-10">
        <div className="flex gap-8 lg:gap-10">
          {/* Sidebar */}
          <div className="hidden w-[200px] flex-shrink-0 space-y-3 lg:block">
            <div className="h-4 w-24 rounded bg-[#F0F0F0]" />
            {Array.from({ length: 8 }).map((_, i) => (
              <div key={i} className="h-9 rounded bg-[#F0F0F0]" />
            ))}
          </div>
          {/* Product cards */}
          <div className="flex-1">
            <div className="mb-6 h-4 w-28 rounded bg-[#F0F0F0]" />
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {Array.from({ length: 12 }).map((_, i) => (
                <div key={i} className="rounded-xl bg-[#F0F0F0]" style={{ aspectRatio: "3/3.8" }} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
