import type { Express } from "express";
import { createServer, type Server } from "http";
import { searchRequestSchema } from "@shared/schema";
import { fromZodError } from "zod-validation-error";

const AMADEUS_CLIENT_ID = process.env.AMADEUS_CLIENT_ID;
const AMADEUS_CLIENT_SECRET = process.env.AMADEUS_CLIENT_SECRET;

interface AmadeusAuthResponse {
  access_token: string;
  expires_in: number;
}

interface AmadeusFlightOffer {
  id: string;
  source: string;
  price: {
    total: string;
    currency: string;
  };
  itineraries: Array<{
    segments: Array<{
      departure: {
        iataCode: string;
        at: string;
      };
      arrival: {
        iataCode: string;
        at: string;
      };
      carrierCode: string;
      number: string;
    }>;
  }>;
}

interface AmadeusLocation {
  iataCode: string;
  name: string;
  address: {
    cityName: string;
    countryName: string;
  };
}

let cachedToken: { token: string; expiresAt: number } | null = null;

async function getAmadeusToken(): Promise<string> {
  if (cachedToken && cachedToken.expiresAt > Date.now()) {
    return cachedToken.token;
  }

  const response = await fetch("https://test.api.amadeus.com/v1/security/oauth2/token", {
    method: "POST",
    headers: {
      "Content-Type": "application/x-www-form-urlencoded",
    },
    body: new URLSearchParams({
      grant_type: "client_credentials",
      client_id: AMADEUS_CLIENT_ID || "",
      client_secret: AMADEUS_CLIENT_SECRET || "",
    }),
  });

  if (!response.ok) {
    const errorText = await response.text();
    console.error("Amadeus auth error:", response.status, errorText);
    throw new Error(`Failed to authenticate with Amadeus API: ${response.status} - ${errorText}`);
  }

  const data: AmadeusAuthResponse = await response.json();
  cachedToken = {
    token: data.access_token,
    expiresAt: Date.now() + (data.expires_in - 60) * 1000,
  };

  return cachedToken.token;
}

async function getLocationDetails(iataCode: string, token: string): Promise<AmadeusLocation | null> {
  try {
    const response = await fetch(
      `https://test.api.amadeus.com/v1/reference-data/locations?keyword=${iataCode}&subType=CITY,AIRPORT`,
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    if (!response.ok) return null;

    const data = await response.json();
    return data.data?.[0] || null;
  } catch {
    return null;
  }
}

const airlineNames: Record<string, string> = {
  AA: "American Airlines",
  BA: "British Airways",
  LH: "Lufthansa",
  AF: "Air France",
  KL: "KLM",
  IB: "Iberia",
  VY: "Vueling",
  FR: "Ryanair",
  U2: "easyJet",
  DL: "Delta Air Lines",
  UA: "United Airlines",
  EK: "Emirates",
  QR: "Qatar Airways",
  SQ: "Singapore Airlines",
  TK: "Turkish Airlines",
  EI: "Aer Lingus",
  W6: "Wizz Air",
  TP: "TAP Portugal",
  AZ: "ITA Airways",
  OS: "Austrian Airlines",
};

function generateMockResults(fromDate: string, toDate: string, maxPrice: number) {
  const mockDestinations = [
    { code: "PAR", city: "Paris", country: "France", airline: "Air France", price: 280 },
    { code: "BCN", city: "Barcelona", country: "Spain", airline: "Vueling", price: 195 },
    { code: "ROM", city: "Rome", country: "Italy", airline: "ITA Airways", price: 320 },
    { code: "LIS", city: "Lisbon", country: "Portugal", airline: "TAP Portugal", price: 240 },
    { code: "AMS", city: "Amsterdam", country: "Netherlands", airline: "KLM", price: 310 },
    { code: "BER", city: "Berlin", country: "Germany", airline: "Lufthansa", price: 265 },
  ];

  return mockDestinations
    .filter(dest => dest.price <= maxPrice)
    .map((dest, idx) => ({
      id: `demo-${dest.code}-${idx}`,
      destination: dest.city,
      destinationCode: dest.code,
      country: dest.country,
      airline: dest.airline,
      pricePerPerson: dest.price,
      currency: "USD",
      departureDate: fromDate,
      returnDate: toDate,
      bookingUrl: `https://www.google.com/travel/flights?q=flights+to+${dest.code}+on+${fromDate}`,
      directFlight: Math.random() > 0.5,
    }));
}

export async function registerRoutes(app: Express): Promise<Server> {
  app.post("/api/search", async (req, res) => {
    try {
      const validation = searchRequestSchema.safeParse(req.body);
      
      if (!validation.success) {
        const errorMessage = fromZodError(validation.error).message;
        return res.status(400).json({ error: errorMessage });
      }

      const { fromDate, toDate, maxPricePerPerson, origins = ["VIE"] } = validation.data;

      if (!AMADEUS_CLIENT_ID || !AMADEUS_CLIENT_SECRET) {
        return res.status(500).json({ 
          error: "Amadeus API credentials not configured. Please add AMADEUS_CLIENT_ID and AMADEUS_CLIENT_SECRET to your secrets." 
        });
      }

      let token: string;
      try {
        token = await getAmadeusToken();
      } catch (authError) {
        console.error("Failed to get Amadeus token:", authError);
        
        return res.status(200).json({
          results: generateMockResults(fromDate, toDate, maxPricePerPerson),
          totalResults: 0,
          searchedAt: new Date().toISOString(),
          _demo: true,
          _message: "Using demo data - please verify your Amadeus API credentials are correct"
        });
      }

      const popularDestinations = [
        "PAR", "LON", "BCN", "ROM", "BER", "AMS",
        "LIS", "MAD", "DUB", "PRG", "ATH", "IST"
      ];

      // Search each origin → destination pair in parallel
      const searchPairs: { origin: string; destination: string }[] = [];
      for (const origin of origins) {
        for (const destination of popularDestinations) {
          // Skip if origin and destination are the same airport/city area
          if (origin !== destination) {
            searchPairs.push({ origin, destination });
          }
        }
      }

      const searchPromises = searchPairs.map(async ({ origin, destination }) => {
        try {
          const url = new URL("https://test.api.amadeus.com/v2/shopping/flight-offers");
          url.searchParams.append("originLocationCode", origin);
          url.searchParams.append("destinationLocationCode", destination);
          url.searchParams.append("departureDate", fromDate);
          url.searchParams.append("returnDate", toDate);
          url.searchParams.append("adults", "1");
          url.searchParams.append("max", "3");
          url.searchParams.append("currencyCode", "USD");

          const response = await fetch(url.toString(), {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          });

          if (!response.ok) {
            return [];
          }

          const data = await response.json();
          const offers: AmadeusFlightOffer[] = data.data || [];

          const locationDetails = await getLocationDetails(destination, token);

          return offers
            .filter((offer) => parseFloat(offer.price.total) <= maxPricePerPerson)
            .map((offer) => {
              const outbound = offer.itineraries[0]?.segments[0];
              const returnFlight = offer.itineraries[1]?.segments[0];
              const carrierCode = outbound?.carrierCode || "XX";

              return {
                id: `${origin}-${offer.id}`,
                destination: locationDetails?.address?.cityName || destination,
                destinationCode: destination,
                country: locationDetails?.address?.countryName || "Unknown",
                airline: airlineNames[carrierCode] || carrierCode,
                pricePerPerson: parseFloat(offer.price.total),
                currency: offer.price.currency,
                departureDate: fromDate,
                returnDate: toDate,
                bookingUrl: `https://www.google.com/travel/flights?q=flights+from+${origin}+to+${destination}+on+${fromDate}`,
                outboundFlightNumber: outbound ? `${outbound.carrierCode}${outbound.number}` : undefined,
                returnFlightNumber: returnFlight ? `${returnFlight.carrierCode}${returnFlight.number}` : undefined,
                directFlight: offer.itineraries[0]?.segments?.length === 1,
                originCode: origin,
              };
            });
        } catch {
          return [];
        }
      });

      const resultsArrays = await Promise.all(searchPromises);
      const allResults = resultsArrays.flat();

      // Deduplicate: for each destination keep the cheapest offer across all origins
      const bestByDestination = new Map<string, typeof allResults[0]>();
      for (const result of allResults) {
        const key = result.destinationCode;
        const existing = bestByDestination.get(key);
        if (!existing || result.pricePerPerson < existing.pricePerPerson) {
          bestByDestination.set(key, result);
        }
      }

      const sortedResults = Array.from(bestByDestination.values())
        .sort((a, b) => a.pricePerPerson - b.pricePerPerson);

      res.json({
        results: sortedResults,
        totalResults: sortedResults.length,
        searchedAt: new Date().toISOString(),
      });
    } catch (error) {
      console.error("Search error:", error);
      res.status(500).json({ 
        error: error instanceof Error ? error.message : "Failed to search flights. Please try again." 
      });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
