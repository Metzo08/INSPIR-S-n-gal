"use client";

import { useEffect } from "react";

/**
 * Initialise le thème (clair par défaut ou sombre selon le choix mémorisé)
 * sans insérer de balise script brute dans le rendu React.
 */
export default function ThemeInitializer() {
  useEffect(() => {
    try {
      const stored = localStorage.getItem("inspir-theme-v2") || "light";
      if (stored === "dark") {
        document.documentElement.classList.add("dark");
        document.documentElement.classList.remove("light");
      } else {
        document.documentElement.classList.add("light");
        document.documentElement.classList.remove("dark");
      }
    } catch (_) {
      document.documentElement.classList.add("light");
      document.documentElement.classList.remove("dark");
    }
  }, []);

  return null;
}
