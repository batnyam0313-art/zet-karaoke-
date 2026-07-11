"use client";

import { useEffect, useState } from "react";

export function useLocalStorage<T>(key: string, initialValue: T) {
  const [value, setValue] = useState<T>(initialValue);
  const [isHydrated, setIsHydrated] = useState(false);

  useEffect(() => {
    // One-time read from localStorage on mount to avoid SSR/CSR hydration mismatch.
    try {
      const stored = window.localStorage.getItem(key);
      // eslint-disable-next-line react-hooks/set-state-in-effect
      if (stored !== null) setValue(JSON.parse(stored));
    } catch {
      // ignore malformed storage
    }
    setIsHydrated(true);
  }, [key]);

  const updateValue = (next: T) => {
    setValue(next);
    try {
      window.localStorage.setItem(key, JSON.stringify(next));
    } catch {
      // ignore quota / privacy-mode errors
    }
  };

  return [value, updateValue, isHydrated] as const;
}
