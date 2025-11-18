"use client";

import { useEffect, useState } from "react";

export function usePersistentState<T>(key: string, defaultValue: T) {
  const [state, setState] = useState<T>(defaultValue);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    if (!hydrated) {
      try {
        const raw = window.localStorage.getItem(key);
        if (raw) {
          setState(JSON.parse(raw));
        }
      } catch (error) {
        console.warn("Failed to restore state", error);
      }
      setHydrated(true);
    }
  }, [hydrated, key]);

  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(key, JSON.stringify(state));
    } catch (error) {
      console.warn("Failed to persist state", error);
    }
  }, [hydrated, key, state]);

  return [state, setState] as const;
}
