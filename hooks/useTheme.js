"use client";

import { useEffect, useState } from "react";

const STORAGE_KEY = "jj-theme";

function readPreferredTheme() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved === "light" || saved === "dark") return saved;
  } catch (error) {
    console.error("Could not read saved theme", error);
  }
  return "light";
}

export function useTheme() {
  const [theme, setTheme] = useState("light");

  useEffect(() => {
    const next = readPreferredTheme();
    setTheme(next);
    document.documentElement.dataset.theme = next;
  }, []);

  const toggleTheme = () => {
    const next = theme === "light" ? "dark" : "light";
    setTheme(next);
    document.documentElement.dataset.theme = next;
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch (error) {
      console.error("Could not save theme", error);
    }
  };

  return { theme, toggleTheme };
}
