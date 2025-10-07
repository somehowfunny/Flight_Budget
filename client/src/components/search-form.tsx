import { useState } from "react";
import { Calendar, DollarSign, Search, Plane } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card } from "@/components/ui/card";
import { format } from "date-fns";

interface SearchFormProps {
  onSearch: (data: {
    fromDate: string;
    toDate: string;
    maxPricePerPerson: number;
  }) => void;
  isLoading?: boolean;
}

export function SearchForm({ onSearch, isLoading = false }: SearchFormProps) {
  const [fromDate, setFromDate] = useState("");
  const [toDate, setToDate] = useState("");
  const [maxPrice, setMaxPrice] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fromDate || !toDate || !maxPrice) return;

    onSearch({
      fromDate,
      toDate,
      maxPricePerPerson: parseFloat(maxPrice),
    });
  };

  const minToDate = fromDate || undefined;

  return (
    <Card className="p-6 shadow-xl backdrop-blur-sm bg-card/95">
      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="space-y-2">
            <Label htmlFor="from-date" className="text-sm font-medium flex items-center gap-2">
              <Calendar className="h-4 w-4 text-primary" />
              From Date
            </Label>
            <Input
              id="from-date"
              type="date"
              value={fromDate}
              onChange={(e) => setFromDate(e.target.value)}
              min={format(new Date(), "yyyy-MM-dd")}
              required
              data-testid="input-from-date"
              className="h-11 rounded-md border-2 border-transparent focus:border-primary transition-colors"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="to-date" className="text-sm font-medium flex items-center gap-2">
              <Calendar className="h-4 w-4 text-primary" />
              To Date
            </Label>
            <Input
              id="to-date"
              type="date"
              value={toDate}
              onChange={(e) => setToDate(e.target.value)}
              min={minToDate}
              required
              data-testid="input-to-date"
              className="h-11 rounded-md border-2 border-transparent focus:border-primary transition-colors"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="max-price" className="text-sm font-medium flex items-center gap-2">
              <DollarSign className="h-4 w-4 text-primary" />
              Max Price per Person
            </Label>
            <Input
              id="max-price"
              type="number"
              placeholder="500"
              value={maxPrice}
              onChange={(e) => setMaxPrice(e.target.value)}
              min="1"
              step="1"
              required
              data-testid="input-max-price"
              className="h-11 rounded-md border-2 border-transparent focus:border-primary transition-colors"
            />
          </div>
        </div>

        <Button
          type="submit"
          disabled={isLoading}
          size="lg"
          className="w-full md:w-auto rounded-md font-semibold gap-2"
          data-testid="button-search"
        >
          {isLoading ? (
            <>
              <Plane className="h-5 w-5 animate-pulse" />
              Searching Flights...
            </>
          ) : (
            <>
              <Search className="h-5 w-5" />
              Search Deals
            </>
          )}
        </Button>
      </form>
    </Card>
  );
}
