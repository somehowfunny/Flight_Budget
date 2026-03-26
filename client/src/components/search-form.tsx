import { useState } from "react";
import { Calendar, DollarSign, Search, Plane, MapPin, Check, ChevronsUpDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { format } from "date-fns";
import { cn } from "@/lib/utils";

interface Airport {
  code: string;
  name: string;
  city: string;
  country: string;
}

const DEPARTURE_AIRPORTS: { region: string; airports: Airport[] }[] = [
  {
    region: "Austria",
    airports: [
      { code: "VIE", name: "Vienna International Airport", city: "Vienna", country: "Austria" },
      { code: "GRZ", name: "Graz Airport", city: "Graz", country: "Austria" },
      { code: "INN", name: "Innsbruck Airport", city: "Innsbruck", country: "Austria" },
      { code: "SZG", name: "Salzburg Airport", city: "Salzburg", country: "Austria" },
      { code: "LNZ", name: "Linz Airport", city: "Linz", country: "Austria" },
      { code: "KLU", name: "Klagenfurt Airport", city: "Klagenfurt", country: "Austria" },
    ],
  },
  {
    region: "Germany",
    airports: [
      { code: "MUC", name: "Munich Airport", city: "Munich", country: "Germany" },
    ],
  },
  {
    region: "Italy",
    airports: [
      { code: "VCE", name: "Venice Marco Polo Airport", city: "Venice", country: "Italy" },
      { code: "TSF", name: "Venice Treviso Airport", city: "Treviso / Venice", country: "Italy" },
      { code: "TRS", name: "Trieste Airport", city: "Trieste", country: "Italy" },
    ],
  },
  {
    region: "Slovenia",
    airports: [
      { code: "LJU", name: "Ljubljana Jože Pučnik Airport", city: "Ljubljana", country: "Slovenia" },
    ],
  },
];

const ALL_AIRPORTS: Airport[] = DEPARTURE_AIRPORTS.flatMap((r) => r.airports);

interface SearchFormProps {
  onSearch: (data: {
    fromDate: string;
    toDate: string;
    maxPricePerPerson: number;
    origins: string[];
  }) => void;
  isLoading?: boolean;
}

export function SearchForm({ onSearch, isLoading = false }: SearchFormProps) {
  const [fromDate, setFromDate] = useState("");
  const [toDate, setToDate] = useState("");
  const [maxPrice, setMaxPrice] = useState("");
  const [selectedCodes, setSelectedCodes] = useState<string[]>(["VIE"]);
  const [open, setOpen] = useState(false);

  const toggleAirport = (code: string) => {
    setSelectedCodes((prev) =>
      prev.includes(code) ? prev.filter((c) => c !== code) : [...prev, code]
    );
  };

  const selectAll = () => setSelectedCodes(ALL_AIRPORTS.map((a) => a.code));
  const clearAll = () => setSelectedCodes([]);

  const selectedLabel = () => {
    if (selectedCodes.length === 0) return "Select airports...";
    if (selectedCodes.length === ALL_AIRPORTS.length) return "All airports";
    if (selectedCodes.length === 1) {
      const airport = ALL_AIRPORTS.find((a) => a.code === selectedCodes[0]);
      return airport ? `${airport.city} (${airport.code})` : selectedCodes[0];
    }
    return `${selectedCodes.length} airports selected`;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fromDate || !toDate || !maxPrice || selectedCodes.length === 0) return;

    onSearch({
      fromDate,
      toDate,
      maxPricePerPerson: parseFloat(maxPrice),
      origins: selectedCodes,
    });
  };

  const minToDate = fromDate || undefined;

  return (
    <Card className="p-6 shadow-xl backdrop-blur-sm bg-card/95">
      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-2 md:col-span-2">
            <Label className="text-sm font-medium flex items-center gap-2">
              <MapPin className="h-4 w-4 text-primary" />
              Departure Airports
            </Label>
            <Popover open={open} onOpenChange={setOpen}>
              <PopoverTrigger asChild>
                <Button
                  type="button"
                  variant="outline"
                  role="combobox"
                  aria-expanded={open}
                  className="w-full justify-between font-normal"
                  data-testid="select-departure-airports"
                >
                  <span className="truncate">{selectedLabel()}</span>
                  <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-full p-0" align="start" style={{ width: "var(--radix-popover-trigger-width)" }}>
                <div className="p-2 border-b flex items-center gap-2">
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    onClick={selectAll}
                    className="text-xs h-7"
                  >
                    Select all
                  </Button>
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    onClick={clearAll}
                    className="text-xs h-7"
                  >
                    Clear all
                  </Button>
                  {selectedCodes.length > 0 && (
                    <div className="flex flex-wrap gap-1 ml-auto">
                      {selectedCodes.map((code) => (
                        <Badge key={code} variant="secondary" className="text-xs">
                          {code}
                        </Badge>
                      ))}
                    </div>
                  )}
                </div>
                <div className="max-h-72 overflow-y-auto">
                  {DEPARTURE_AIRPORTS.map((region) => (
                    <div key={region.region}>
                      <div className="px-3 py-1.5 text-xs font-semibold text-muted-foreground bg-muted/50 sticky top-0">
                        {region.region}
                      </div>
                      {region.airports.map((airport) => (
                        <button
                          key={airport.code}
                          type="button"
                          onClick={() => toggleAirport(airport.code)}
                          className={cn(
                            "w-full flex items-center gap-3 px-3 py-2.5 text-left text-sm hover-elevate transition-colors",
                            selectedCodes.includes(airport.code) && "bg-primary/10"
                          )}
                          data-testid={`option-airport-${airport.code}`}
                        >
                          <div className={cn(
                            "h-4 w-4 rounded border flex items-center justify-center shrink-0",
                            selectedCodes.includes(airport.code)
                              ? "bg-primary border-primary"
                              : "border-input"
                          )}>
                            {selectedCodes.includes(airport.code) && (
                              <Check className="h-3 w-3 text-primary-foreground" />
                            )}
                          </div>
                          <div className="min-w-0">
                            <span className="font-medium">{airport.code}</span>
                            <span className="text-muted-foreground ml-2">{airport.city}</span>
                            <div className="text-xs text-muted-foreground truncate">{airport.name}</div>
                          </div>
                        </button>
                      ))}
                    </div>
                  ))}
                </div>
              </PopoverContent>
            </Popover>
            {selectedCodes.length === 0 && (
              <p className="text-xs text-destructive">Please select at least one departure airport.</p>
            )}
          </div>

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
              className="rounded-md border-2 border-transparent focus:border-primary transition-colors"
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
              className="rounded-md border-2 border-transparent focus:border-primary transition-colors"
            />
          </div>
        </div>

        <div className="flex flex-wrap items-end gap-4">
          <div className="space-y-2 flex-1 min-w-40">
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
              className="rounded-md border-2 border-transparent focus:border-primary transition-colors"
            />
          </div>

          <Button
            type="submit"
            disabled={isLoading || selectedCodes.length === 0}
            size="lg"
            className="rounded-md font-semibold gap-2"
            data-testid="button-search"
          >
            {isLoading ? (
              <>
                <Plane className="h-5 w-5 animate-pulse" />
                Searching...
              </>
            ) : (
              <>
                <Search className="h-5 w-5" />
                Search Deals
              </>
            )}
          </Button>
        </div>
      </form>
    </Card>
  );
}
