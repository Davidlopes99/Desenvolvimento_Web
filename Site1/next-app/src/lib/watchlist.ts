"use client";

import { useSyncExternalStore } from "react";
import { titles } from "./catalog";

const key = "sessao-aberta:watchlist:v1";
const event = "sessao-aberta:watchlist";
const known = new Set<string>(titles.map(({ slug }) => slug));
let session = "[]";
let memoryOnly = false;

function read() {
  if (memoryOnly) return session;
  try {
    return localStorage.getItem(key) ?? "[]";
  } catch {
    return session;
  }
}

function subscribe(callback: () => void) {
  const onStorage = (change: StorageEvent) => {
    if (change.key === key || change.key === null) callback();
  };
  window.addEventListener("storage", onStorage);
  window.addEventListener(event, callback);
  return () => {
    window.removeEventListener("storage", onStorage);
    window.removeEventListener(event, callback);
  };
}

function decode(raw: string): string[] {
  try {
    const data: unknown = JSON.parse(raw);
    if (Array.isArray(data)) return [...new Set(data.filter((item): item is string => typeof item === "string" && known.has(item)))];
  } catch {
    // Saved data can be edited in the browser; ignore invalid payloads.
  }
  return [];
}

export function useWatchlist() {
  return decode(useSyncExternalStore(subscribe, read, () => "[]"));
}

export function toggleWatchlist(slug: string) {
  const current = decode(read());
  session = JSON.stringify(current.includes(slug) ? current.filter((item) => item !== slug) : [...current, slug]);
  try {
    localStorage.setItem(key, session);
    memoryOnly = false;
  } catch {
    memoryOnly = true;
  }
  window.dispatchEvent(new Event(event));
}
