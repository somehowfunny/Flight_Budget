import { ExternalLink, Plane, Calendar } from "lucide-react";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import type { FlightResult } from "@shared/schema";
import { format } from "date-fns";

interface FlightCardProps {
  flight: FlightResult;
}

const getCountryFlag = (country: string): string => {
  const flagMap: Record<string, string> = {
    spain: "🇪🇸",
    france: "🇫🇷",
    italy: "🇮🇹",
    germany: "🇩🇪",
    portugal: "🇵🇹",
    greece: "🇬🇷",
    netherlands: "🇳🇱",
    belgium: "🇧🇪",
    austria: "🇦🇹",
    switzerland: "🇨🇭",
    uk: "🇬🇧",
    "united kingdom": "🇬🇧",
    usa: "🇺🇸",
    "united states": "🇺🇸",
    canada: "🇨🇦",
    japan: "🇯🇵",
    australia: "🇦🇺",
    thailand: "🇹🇭",
    mexico: "🇲🇽",
    brazil: "🇧🇷",
    argentina: "🇦🇷",
  };

  return flagMap[country.toLowerCase()] || "✈️";
};

export function FlightCard({ flight }: FlightCardProps) {
  const isGreatDeal = flight.pricePerPerson < 300;

  const formatDate = (dateStr: string) => {
    try {
      return format(new Date(dateStr), "MMM dd");
    } catch {
      return dateStr;
    }
  };

  return (
    <Card className="group hover:shadow-xl transition-all duration-300 hover:-translate-y-1 overflow-hidden" data-testid={`card-flight-${flight.id}`}>
      <CardHeader className="space-y-1 pb-4">
        <div className="flex items-start justify-between gap-2">
          <div className="flex-1 min-w-0">
            <h3 className="text-2xl font-bold font-heading truncate flex items-center gap-2" data-testid={`text-destination-${flight.id}`}>
              <span className="text-3xl">{getCountryFlag(flight.country)}</span>
              {flight.destination}
            </h3>
            <p className="text-sm text-muted-foreground mt-1" data-testid={`text-country-${flight.id}`}>
              {flight.country} • {flight.destinationCode}
            </p>
          </div>
          {isGreatDeal && (
            <Badge variant="default" className="bg-chart-2 text-white hover:bg-chart-2/90 whitespace-nowrap" data-testid={`badge-deal-${flight.id}`}>
              Great Deal!
            </Badge>
          )}
        </div>
      </CardHeader>

      <CardContent className="space-y-4">
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <Plane className="h-4 w-4" />
          <span data-testid={`text-airline-${flight.id}`}>{flight.airline}</span>
          {flight.directFlight && (
            <Badge variant="secondary" className="text-xs">
              Direct
            </Badge>
          )}
        </div>

        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <Calendar className="h-4 w-4" />
          <span data-testid={`text-dates-${flight.id}`}>
            {formatDate(flight.departureDate)} - {formatDate(flight.returnDate)}
          </span>
        </div>

        <div className="pt-2">
          <div className="text-4xl font-bold font-heading text-primary" data-testid={`text-price-${flight.id}`}>
            {flight.currency} {flight.pricePerPerson.toLocaleString()}
          </div>
          <div className="text-sm text-muted-foreground">per person</div>
        </div>
      </CardContent>

      <CardFooter>
        <Button
          variant="default"
          className="w-full gap-2 rounded-md font-semibold"
          asChild
          data-testid={`button-book-${flight.id}`}
        >
          <a href={flight.bookingUrl} target="_blank" rel="noopener noreferrer">
            Book Now
            <ExternalLink className="h-4 w-4" />
          </a>
        </Button>
      </CardFooter>
    </Card>
  );
}
