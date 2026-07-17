export default function Loading() {
  return (
    <div className="min-h-screen animate-pulse bg-white">
      {/* Top torn-edge bar */}
      <div className="h-[84px] bg-[#111] sm:h-[112px]" />
      {/* Breadcrumb */}
      <div className="mx-auto max-w-[1350px] px-5 py-4 sm:px-8">
        <div className="h-4 w-56 rounded bg-[#F0F0F0]" />
      </div>
      {/* 2-col product layout */}
      <div className="mx-auto grid max-w-[1350px] gap-10 px-5 pb-20 sm:px-8 md:grid-cols-2 lg:gap-16">
        {/* Gallery */}
        <div className="space-y-3">
          <div className="aspect-square w-full rounded-2xl bg-[#F0F0F0]" />
          <div className="flex gap-3">
            {Array.from({ length: 4 }).map((_, i) => (
              <div key={i} className="h-20 w-20 rounded-xl bg-[#F0F0F0]" />
            ))}
          </div>
        </div>
        {/* Info */}
        <div className="space-y-4 pt-2">
          <div className="h-4 w-24 rounded bg-[#F0F0F0]" />
          <div className="h-10 w-3/4 rounded bg-[#F0F0F0]" />
          <div className="h-4 w-32 rounded bg-[#F0F0F0]" />
          <div className="h-8 w-40 rounded bg-[#F0F0F0]" />
          <div className="h-28 w-full rounded-xl bg-[#F0F0F0]" />
          <div className="h-12 w-full rounded-xl bg-[#F0F0F0]" />
          <div className="h-12 w-full rounded-xl bg-[#F0F0F0]" />
          <div className="h-12 w-full rounded-xl bg-[#F0F0F0]" />
        </div>
      </div>
    </div>
  );
}
