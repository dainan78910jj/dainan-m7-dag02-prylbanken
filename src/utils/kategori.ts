// Bonus · Record<Kategori, string>: ett objekt med EN nyckel för varje kategori.
// UPPGIFT: Fyll i en kort beskrivning för varje kategori. TypeScript klagar om du glömmer en.
import type { Kategori } from "../types.ts";

export const kategoriBeskrivning: Record<Kategori, string> = {
  Verktyg: "Tools and equipment for repairs, construction, and maintenance.",
  Sport: "Items for exercise, outdoor activities, and team games.",
  Fest: "Supplies for celebrations, parties, and social gatherings.",
  Trädgård: "Tools and accessories for growing and maintaining gardens.",
  Teknik:
    "Devices and equipment for communication, computing, and entertainment.",
};

// UPPGIFT: returnera beskrivningen för kategorin
export function beskrivKategori(kategori: Kategori): string {
  return kategoriBeskrivning[kategori];
}
