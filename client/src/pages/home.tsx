import { useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { SearchForm } from "@/components/search-form";
import { FlightCard } from "@/components/flight-card";
import { FlightSkeletonGrid } from "@/components/flight-skeleton";
import { EmptyState } from "@/components/empty-state";
import { ErrorState } from "@/components/error-state";
import { ThemeToggle } from "@/components/theme-toggle";
import { apiRequest } from "@/lib/queryClient";
import type { FlightResult, SearchRequest } from "@shared/schema";
import { Plane, AlertCircle } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Alert, AlertDescription } from "@/components/ui/alert";

export default function Home() {
  const [searchResults, setSearchResults] = useState<FlightResult[] | null>(null);
  const [hasSearched, setHasSearched] = useState(false);
  const [isDemoMode, setIsDemoMode] = useState(false);

  const searchMutation = useMutation({
    mutationFn: async (data: SearchRequest) => {
      const response = await apiRequest("POST", "/api/search", data);
      const json = await response.json();
      return json as { results: FlightResult[], _demo?: boolean };
    },
    onSuccess: (data) => {
      setSearchResults(data.results);
      setHasSearched(true);
      setIsDemoMode(data._demo || false);
    },
  });

  const handleSearch = (data: SearchRequest) => {
    searchMutation.mutate(data);
  };

  const handleRetry = () => {
    searchMutation.reset();
  };

  return (
    <div className="min-h-screen bg-background">
      <header className="sticky top-0 z-50 backdrop-blur-lg bg-background/80 border-b">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="rounded-md bg-primary p-2">
                <Plane className="h-6 w-6 text-primary-foreground" />
              </div>
              <h1 className="text-2xl font-bold font-heading" data-testid="text-app-title">
                FlightFinder
              </h1>
            </div>
            <div className="flex items-center gap-4">
              {searchResults && searchResults.length > 0 && (
                <Badge variant="secondary" className="hidden sm:flex" data-testid="text-results-count">
                  Found {searchResults.length} {searchResults.length === 1 ? 'deal' : 'deals'}
                </Badge>
              )}
              <ThemeToggle />
            </div>
          </div>
        </div>
      </header>

      <main>
        <section className="relative overflow-hidden bg-gradient-to-br from-primary via-chart-3 to-primary py-20 md:py-28">
          <div className="absolute inset-0 bg-gradient-to-b from-black/20 to-black/40" />
          <div className="container mx-auto px-4 relative z-10">
            <div className="max-w-4xl mx-auto text-center mb-12">
              <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold font-heading text-white mb-4">
                Discover Amazing Flight Deals{" "}
                <span className="text-chart-2 drop-shadow-lg">Anywhere</span>
              </h2>
              <p className="text-lg md:text-xl text-white/90 max-w-2xl mx-auto">
                Find the best flights based on your budget and dates. Explore destinations worldwide without breaking the bank.
              </p>
            </div>

            <div className="max-w-4xl mx-auto">
              <SearchForm
                onSearch={handleSearch}
                isLoading={searchMutation.isPending}
              />
            </div>
          </div>
        </section>

        <section className="container mx-auto px-4 py-12">
          {searchMutation.isPending && (
            <div>
              <h3 className="text-2xl font-bold font-heading mb-6">
                Searching for the best deals...
              </h3>
              <FlightSkeletonGrid count={9} />
            </div>
          )}

          {searchMutation.isError && (
            <ErrorState
              error={searchMutation.error instanceof Error ? searchMutation.error.message : undefined}
              onRetry={handleRetry}
            />
          )}

          {searchMutation.isSuccess && searchResults && (
            <>
              {isDemoMode && (
                <Alert className="mb-6 bg-chart-4/10 border-chart-4">
                  <AlertCircle className="h-5 w-5 text-chart-4" />
                  <AlertDescription className="text-sm">
                    <strong>Demo Mode:</strong> Showing sample data. Please verify your Amadeus API credentials (AMADEUS_CLIENT_ID and AMADEUS_CLIENT_SECRET) are correct to see real flight results.
                  </AlertDescription>
                </Alert>
              )}
              {searchResults.length === 0 ? (
                <EmptyState variant="no-results" />
              ) : (
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <h3 className="text-2xl font-bold font-heading">
                      Available Deals
                    </h3>
                    <p className="text-muted-foreground">
                      {searchResults.length} {searchResults.length === 1 ? 'result' : 'results'}
                    </p>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {searchResults.map((flight) => (
                      <FlightCard key={flight.id} flight={flight} />
                    ))}
                  </div>
                </div>
              )}
            </>
          )}

          {!hasSearched && !searchMutation.isPending && (
            <EmptyState variant="no-search" />
          )}
        </section>
      </main>

      <footer className="border-t mt-20">
        <div className="container mx-auto px-4 py-8">
          <p className="text-center text-sm text-muted-foreground">
            FlightFinder - Discover the world, one deal at a time
          </p>
        </div>
      </footer>
    </div>
  );
}
