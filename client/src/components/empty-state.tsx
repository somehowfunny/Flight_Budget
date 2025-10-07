import { Plane, Search } from "lucide-react";

interface EmptyStateProps {
  variant?: "no-search" | "no-results";
}

export function EmptyState({ variant = "no-search" }: EmptyStateProps) {
  if (variant === "no-results") {
    return (
      <div className="flex flex-col items-center justify-center py-16 px-4 text-center" data-testid="empty-state-no-results">
        <div className="rounded-full bg-muted p-6 mb-6">
          <Search className="h-12 w-12 text-muted-foreground" />
        </div>
        <h3 className="text-2xl font-bold font-heading mb-2">No Deals Found</h3>
        <p className="text-muted-foreground max-w-md mb-6">
          We couldn't find any flights matching your criteria. Try adjusting your dates or increasing your budget to see more options.
        </p>
        <div className="flex flex-wrap gap-2 justify-center">
          <div className="px-3 py-1 rounded-full bg-muted text-sm">
            Try different dates
          </div>
          <div className="px-3 py-1 rounded-full bg-muted text-sm">
            Increase budget
          </div>
          <div className="px-3 py-1 rounded-full bg-muted text-sm">
            Search again
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center justify-center py-16 px-4 text-center" data-testid="empty-state-start-search">
      <div className="rounded-full bg-gradient-to-br from-primary/20 to-chart-3/20 p-8 mb-6">
        <Plane className="h-16 w-16 text-primary" />
      </div>
      <h3 className="text-2xl font-bold font-heading mb-2">Ready to Discover?</h3>
      <p className="text-muted-foreground max-w-md">
        Enter your travel dates and budget above to find amazing flight deals to destinations worldwide. Let's find your next adventure!
      </p>
    </div>
  );
}
