"use client";

import { useSyncExternalStore } from "react";
import type { Pick } from "./roll";

const KEY = "rgp:history";
const MAX = 10;
const EMPTY: Pick[] = [];

// Tiny localStorage-backed store. The server snapshot is empty, so the
// server and the first client render match; saved history shows up right after.
let cache: Pick[] | null = null;
const listeners = new Set<() => void>();

function read(): Pick[] {
  if (cache) return cache;
  try {
    const parsed = JSON.parse(localStorage.getItem(KEY) ?? "[]");
    cache = Array.isArray(parsed) ? parsed.slice(0, MAX) : EMPTY;
  } catch {
    cache = EMPTY;
  }
  return cache;
}

function write(next: Pick[]) {
  cache = next;
  localStorage.setItem(KEY, JSON.stringify(next));
  listeners.forEach((l) => l());
}

function subscribe(l: () => void) {
  listeners.add(l);
  return () => listeners.delete(l);
}

const add = (p: Pick) => write([p, ...read()].slice(0, MAX));
const clear = () => write(EMPTY);

export function useHistory() {
  const history = useSyncExternalStore(subscribe, read, () => EMPTY);
  return { history, add, clear };
}
