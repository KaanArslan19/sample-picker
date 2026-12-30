import raw from "../data/genres.json";

export type GenreData = Record<string, Record<string, string[]>>;
export type Pick = { country: string; genre: string; subgenre: string };
export type Locks = { country?: boolean; genre?: boolean; subgenre?: boolean };

const DATA = (raw as { data: GenreData }).data;

// Flatten once: every valid (country, genre, subgenre) combo.
const COMBOS: Pick[] = Object.entries(DATA).flatMap(([country, genres]) =>
  Object.entries(genres).flatMap(([genre, subs]) =>
    subs.map((subgenre) => ({ country, genre, subgenre }))
  )
);

const randomOf = <T,>(arr: T[]): T => arr[Math.floor(Math.random() * arr.length)];

/**
 * Roll the dice. Locked slots keep their current value;
 * unlocked slots are re-rolled from combos that stay valid.
 * Picks the country first, then genre, then subgenre, so small countries
 * get the same chance as big ones (no bias toward the US).
 */
export function roll(current?: Pick, locks: Locks = {}): Pick {
  let pool = COMBOS;
  if (current) {
    if (locks.country) pool = pool.filter((c) => c.country === current.country);
    if (locks.genre) pool = pool.filter((c) => c.genre === current.genre);
    if (locks.subgenre) pool = pool.filter((c) => c.subgenre === current.subgenre);
  }
  if (pool.length === 0) return current ?? randomOf(COMBOS);

  const country = randomOf([...new Set(pool.map((c) => c.country))]);
  const byCountry = pool.filter((c) => c.country === country);
  const genre = randomOf([...new Set(byCountry.map((c) => c.genre))]);
  return randomOf(byCountry.filter((c) => c.genre === genre));
}

export function links(p: Pick) {
  const q = encodeURIComponent(p.subgenre);
  return {
    spotify: `https://open.spotify.com/search/${q}`,
    youtube: `https://www.youtube.com/results?search_query=${q}`,
  };
}

export const stats = {
  countries: Object.keys(DATA).length,
  combos: COMBOS.length,
};
