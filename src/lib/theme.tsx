import { createContext, useContext, useEffect, useMemo, useState } from "react";

type Theme = "light" | "dark" | "system";
type ThemeCtx = {
  theme: Theme;
  setTheme: (t: Theme) => void;
  resolved: "light" | "dark";
};

const ThemeContext = createContext<ThemeCtx | null>(null);

function getSystem(): "light" | "dark" {
  return window.matchMedia &&
    window.matchMedia("(prefers-color-scheme: dark)").matches
    ? "dark"
    : "light";
}

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setTheme] = useState<Theme>(() => {
    const saved = localStorage.getItem("theme") as Theme | null;
    return saved ?? "system";
  });

  const resolved = useMemo<"light" | "dark">(() => {
    return theme === "system" ? getSystem() : theme;
  }, [theme]);

  // Apply/remove .dark on <html>
  useEffect(() => {
    const root = document.documentElement;
    const apply = () => {
      if (theme === "system") {
        const sys = getSystem();
        root.classList.toggle("dark", sys === "dark");
      } else {
        root.classList.toggle("dark", theme === "dark");
      }
    };
    apply();
    localStorage.setItem("theme", theme);

    // Listen to OS theme changes only when system mode
    if (theme !== "system") return;
    const mq = window.matchMedia("(prefers-color-scheme: dark)");
    const handler = () => apply();
    mq.addEventListener?.("change", handler);
    return () => mq.removeEventListener?.("change", handler);
  }, [theme]);

  return (
    <ThemeContext.Provider value={{ theme, setTheme, resolved }}>
      {children}
    </ThemeContext.Provider>
  );
}

export const useTheme = () => {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error("useTheme must be used within ThemeProvider");
  return ctx;
};
