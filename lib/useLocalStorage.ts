"use client";

import { useCallback, useSyncExternalStore } from "react";

const LOCAL_STORAGE_EVENT = "local-storage-update";

function subscribe(callback: () => void) {
  window.addEventListener(LOCAL_STORAGE_EVENT, callback);
  return () => window.removeEventListener(LOCAL_STORAGE_EVENT, callback);
}

export function useLocalStorage<T>(key: string, initialValue: T) {
  const getSnapshot = useCallback(() => {
    try {
      return window.localStorage.getItem(key);
    } catch {
      return null;
    }
  }, [key]);

  const getServerSnapshot = () => null;

  const stored = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  const value = stored !== null ? (JSON.parse(stored) as T) : initialValue;

  const setValue = useCallback(
    (next: T | ((prev: T) => T)) => {
      const resolved = typeof next === "function" ? (next as (prev: T) => T)(value) : next;
      try {
        window.localStorage.setItem(key, JSON.stringify(resolved));
        window.dispatchEvent(new Event(LOCAL_STORAGE_EVENT));
      } catch {
        // localStorage unavailable; change just won't persist
      }
    },
    [key, value]
  );

  return [value, setValue] as const;
}
