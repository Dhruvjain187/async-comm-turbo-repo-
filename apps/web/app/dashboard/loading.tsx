import { Card, CardContent } from "@/components/ui/card";

export default function LoadingDashboard() {
  return (
    <div className="px-8 pb-10 max-w-5xl mx-auto">
      <div className="space-y-8 animate-pulse">

        {/* Header Skeleton */}
        <div className="space-y-2">
          <div className="h-8 w-56 bg-muted rounded-md" />
          <div className="h-4 w-72 bg-muted rounded-md" />
        </div>

        {/* Stats Row Skeleton */}
        <div className="grid grid-cols-3 gap-4">
          {[...Array(3)].map((_, i) => (
            <Card key={i}>
              <CardContent className="p-4 space-y-3">
                <div className="h-3 w-16 bg-muted rounded" />
                <div className="h-6 w-10 bg-muted rounded" />
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Cards Grid Skeleton */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {[...Array(4)].map((_, i) => (
            <Card key={i}>
              <CardContent className="p-5 flex justify-between items-center">
                <div className="h-4 w-40 bg-muted rounded" />
                <div className="h-6 w-16 bg-muted rounded-full" />
              </CardContent>
            </Card>
          ))}
        </div>

      </div>
    </div>
  );
}