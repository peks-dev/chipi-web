"use client";

import { createContext, useContext, useEffect, useState } from "react";

type Theme = "light" | "dark";
type ThemeMode = "light" | "dark" | "system";

const ThemeContext = createContext<{
   theme: Theme;
   mode: ThemeMode;
   toggleTheme: () => void;
}>({
   theme: "light",
   mode: "system",
   toggleTheme: () => {},
});

export function ThemeProvider({ children }: { children: React.ReactNode }) {
   const getSystemTheme = (): Theme =>
      window.matchMedia("(prefers-color-scheme: dark)").matches
         ? "dark"
         : "light";

   const getMode = (): ThemeMode => {
      const match = document.cookie
         .split("; ")
         .find((row) => row.startsWith("theme="));
      return (match?.split("=")[1] as ThemeMode) || "system";
   };

   const [mode, setMode] = useState<ThemeMode>(() => {
      if (typeof document !== "undefined") {
         return getMode();
      }
      return "system";
   });

   const [theme, setTheme] = useState<Theme>(() => {
      if (typeof document !== "undefined") {
         const mode = getMode();
         return mode === "system" ? getSystemTheme() : mode;
      }
      return "light";
   });

   function applyTheme(theme: Theme) {
      const root = document.documentElement;
      root.classList.remove("dark", "light");
      root.classList.add(theme);
   }

   // 🔥 reaccionar a cambios del sistema
   useEffect(() => {
      const media = window.matchMedia("(prefers-color-scheme: dark)");

      const handleChange = () => {
         if (mode === "system") {
            const next = getSystemTheme();
            setTheme(next);
            applyTheme(next);
         }
      };

      media.addEventListener("change", handleChange);
      return () => media.removeEventListener("change", handleChange);
   }, [mode]);

   const toggleTheme = () => {
      let nextMode: ThemeMode;

      if (mode === "system") nextMode = "dark";
      else if (mode === "dark") nextMode = "light";
      else nextMode = "system";

      setMode(nextMode);

      const nextTheme = nextMode === "system" ? getSystemTheme() : nextMode;

      setTheme(nextTheme);

      document.cookie = `theme=${nextMode}; path=/; max-age=31536000`;

      applyTheme(nextTheme);
   };

   return (
      <ThemeContext.Provider value={{ theme, mode, toggleTheme }}>
         {children}
      </ThemeContext.Provider>
   );
}

export const useTheme = () => useContext(ThemeContext);
