import { useEffect, useState } from "react";

export type ThemePreference = "system" | "light" | "dark";

// Same key as public/theme-init.js, which applies the stored choice before React loads.
const STORAGE_KEY = "qts-landing-theme";
const ORDER: ThemePreference[] = ["system", "light", "dark"];

function readStored(): ThemePreference {
  try {
    const value = window.localStorage.getItem(STORAGE_KEY);
    return value === "light" || value === "dark" ? value : "system";
  } catch {
    return "system";
  }
}

function apply(preference: ThemePreference) {
  const root = document.documentElement;
  if (preference === "system") delete root.dataset.theme;
  else root.dataset.theme = preference;
}

export function nextTheme(preference: ThemePreference): ThemePreference {
  return ORDER[(ORDER.indexOf(preference) + 1) % ORDER.length]!;
}

export function useTheme(): [ThemePreference, () => void] {
  const [preference, setPreference] = useState<ThemePreference>(readStored);

  useEffect(() => {
    apply(preference);
    try {
      if (preference === "system") window.localStorage.removeItem(STORAGE_KEY);
      else window.localStorage.setItem(STORAGE_KEY, preference);
    } catch {
      // Storage blocked: the choice still applies for this page view.
    }
  }, [preference]);

  return [preference, () => setPreference(nextTheme)];
}
