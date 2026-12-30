import raw from "../data/genres.json";
import type { GenreData, Locks, Pick } from "./roll";

// UI-side helpers: slot reel values and "can this roll change anything?".
const DATA = (raw as { data: GenreData }).data;

const COMBOS: Pick[] = Object.entries(DATA).flatMap(([country, genres]) =>
  Object.entries(genres).flatMap(([genre, subs]) =>
    subs.map((subgenre) => ({ country, genre, subgenre }))
  )
);

export type SlotKey = keyof Pick;

export const COLUMNS: Record<SlotKey, string[]> = {
  country: [...new Set(COMBOS.map((c) => c.country))],
  genre: [...new Set(COMBOS.map((c) => c.genre))],
  subgenre: [...new Set(COMBOS.map((c) => c.subgenre))],
};

/** How many different combos a roll could land on with these locks. */
export function optionCount(current: Pick, locks: Locks): number {
  return COMBOS.filter(
    (c) =>
      (!locks.country || c.country === current.country) &&
      (!locks.genre || c.genre === current.genre) &&
      (!locks.subgenre || c.subgenre === current.subgenre)
  ).length;
}
