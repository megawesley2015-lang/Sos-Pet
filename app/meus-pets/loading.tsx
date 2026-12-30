import { TopBar } from "@/components/layout/TopBar";
import { Skeleton } from "@/components/ui/Skeleton";

export default function Loading() {
  return (
    <div data-theme="light" className="min-h-screen bg-warm-50">
      <TopBar />
      <main className="mx-auto max-w-6xl px-4 pb-20 pt-6">
        <Skeleton className="mb-2 h-10 w-56 bg-warm-200" />
        <Skeleton className="mb-6 h-4 w-72 bg-warm-200" />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 3 }).map((_, index) => (
            <div
              key={index}
              className="space-y-3 rounded-2xl border border-warm-200 bg-white p-3 shadow-warm-card"
            >
              <Skeleton className="h-32 w-full bg-warm-200" />
              <Skeleton className="h-4 w-2/3 bg-warm-200" />
              <Skeleton className="h-3 w-1/2 bg-warm-200" />
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}
