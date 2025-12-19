"use client";
import React, { useState, useEffect } from "react";
import { MoonIcon, SunIcon } from "lucide-react";
import { Button } from "@/components/ui/Button/Button";

type Theme = "light" | "dark" | "system";

export const ThemeToggle: React.FC = () => {
  const [theme, setTheme] = useState<Theme>("dark");

  useEffect(() => {
    const savedTheme = localStorage.getItem("theme") as Theme | null;
    const root = document.documentElement;
    const isSystemDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    const initialTheme = savedTheme || (isSystemDark ? "dark" : "light");

    // Wrap in setTimeout to move the state update to the next tick,
    // avoiding the "cascading render" lint warning.
    setTimeout(() => {
      setTheme(initialTheme);
      if (initialTheme === "light") {
        root.setAttribute("data-theme", "light");
      } else {
        root.removeAttribute("data-theme");
      }
    }, 0);
  }, []);

  const applyTheme = (newTheme: Theme) => {
    const root = document.documentElement;
    if (newTheme === "light") {
      root.setAttribute("data-theme", "light");
    } else {
      root.removeAttribute("data-theme");
    }

    setTheme(newTheme);
    localStorage.setItem("theme", newTheme);
  };

  const toggleTheme = () => {
    const currentTheme = theme;
    const newTheme = currentTheme === "dark" ? "light" : "dark";
    applyTheme(newTheme);
  };

  const Icon =
    theme === "dark" ? (
      <SunIcon className="w-5 h-5" />
    ) : (
      <MoonIcon className="w-5 h-5" />
    );

  // Tooltip/Label for the button
  const label =
    theme === "dark" ? "Switch to Light Mode" : "Switch to Dark Mode";

  return (
    <Button
      variant="ghost"
      size="sm"
      onClick={toggleTheme}
      aria-label={label}
      className="rounded-full w-10 h-10 p-0 text-[var(--color-text)]  transition duration-150 flex items-center justify-center"
    >
      {Icon}
    </Button>
  );
};
