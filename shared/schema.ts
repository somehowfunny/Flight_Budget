import { sql } from "drizzle-orm";
import { pgTable, text, varchar, decimal, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
});

export const insertUserSchema = createInsertSchema(users).pick({
  username: true,
  password: true,
});

export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;

export const searchRequestSchema = z.object({
  fromDate: z.string(),
  toDate: z.string(),
  maxPricePerPerson: z.number().positive(),
  origins: z.array(z.string()).min(1).optional(),
});

export type SearchRequest = z.infer<typeof searchRequestSchema>;

export const flightResultSchema = z.object({
  id: z.string(),
  destination: z.string(),
  destinationCode: z.string(),
  country: z.string(),
  airline: z.string(),
  pricePerPerson: z.number(),
  currency: z.string(),
  departureDate: z.string(),
  returnDate: z.string(),
  bookingUrl: z.string(),
  outboundFlightNumber: z.string().optional(),
  returnFlightNumber: z.string().optional(),
  directFlight: z.boolean().optional(),
  originCode: z.string().optional(),
});

export type FlightResult = z.infer<typeof flightResultSchema>;

export const searchResponseSchema = z.object({
  results: z.array(flightResultSchema),
  totalResults: z.number(),
  searchedAt: z.string(),
});

export type SearchResponse = z.infer<typeof searchResponseSchema>;
