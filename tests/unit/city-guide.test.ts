import { describe, expect, it } from "vitest";
import { CLUB_GROUPS, HOTELS, HOTEL_TIERS, PRIVATE_CLUBS } from "@/lib/domain/city-guide";
import { NEIGHBORHOOD_SLUGS, VENUE_NEIGHBORHOOD_SLUGS, neighborhoodsByBorough } from "@/lib/domain/neighborhoods";
import { neighborhoodSchema, venueNeighborhoodSchema } from "@/lib/validation/common";

describe("city guide data", () => {
  it("has the 47 clubs and 55 hotels from the directory, plus Reserve Padel, each in a known group", () => {
    expect(PRIVATE_CLUBS).toHaveLength(48);
    expect(HOTELS).toHaveLength(55);
    const groups = new Set(CLUB_GROUPS.map((g) => g.value));
    const tiers = new Set(HOTEL_TIERS.map((t) => t.value));
    expect(PRIVATE_CLUBS.every((c) => groups.has(c.group))).toBe(true);
    expect(HOTELS.every((h) => tiers.has(h.tier))).toBe(true);
    expect(HOTELS.map((h) => h.rank)).toEqual(Array.from({ length: 55 }, (_, i) => i + 1));
  });
});

describe("venue areas", () => {
  it("lets venues sit in outer-borough areas that members cannot choose", () => {
    expect(venueNeighborhoodSchema.safeParse("bronx").success).toBe(true);
    expect(neighborhoodSchema.safeParse("bronx").success).toBe(false);
    expect(VENUE_NEIGHBORHOOD_SLUGS).toEqual(expect.arrayContaining(NEIGHBORHOOD_SLUGS));
  });

  it("keeps the member neighbourhood picker unchanged", () => {
    const slugs = neighborhoodsByBorough().flatMap(([, list]) => list.map((n) => n.slug));
    expect(slugs.sort()).toEqual([...NEIGHBORHOOD_SLUGS].sort());
  });
});

describe("restaurants", () => {
  it("lists each restaurant once, at $$$ or above, with a known cuisine and setting", async () => {
    const { CUISINES, RESTAURANTS, SETTINGS } = await import("@/lib/domain/restaurants");
    const names = RESTAURANTS.map((r) => r.name);
    expect(new Set(names).size).toBe(names.length);
    const cuisines = new Set(CUISINES.map((c) => c.value));
    const settings = new Set(SETTINGS.map((s) => s.value));
    for (const r of RESTAURANTS) {
      expect(r.price).toBeGreaterThanOrEqual(3);
      expect(cuisines.has(r.cuisine)).toBe(true);
      expect(settings.has(r.setting)).toBe(true);
    }
  });
});
