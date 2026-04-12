import { useEffect, useState } from "react";

export function useTheme() {
  // Estado inicial basado en localStorage o sistema
  const getInitialTheme = () => {
    const saved = localStorage.getItem("theme");
    if (saved) return saved;

    // Si no hay tema guardado, usar el del sistema
    const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    return prefersDark ? "dark" : "light";
  };

  // const [theme, setTheme] = useState(getInitialTheme);

  const [theme, setTheme] = useState<"light" | "dark">(
  (localStorage.getItem("theme") as "light" | "dark") || "dark");


  // Aplicar tema cuando cambia
  useEffect(() => {
    const root = document.documentElement;

    if (theme === "dark") {
      root.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      root.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
  }, [theme]);

  // Toggle
  const toggleTheme = () => {
    setTheme((prev) => (prev === "dark" ? "light" : "dark"));
  };

  return { theme, toggleTheme };
}