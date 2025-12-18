"use client";
import React, { useState, useEffect } from "react";
import { MoonIcon, SunIcon } from "lucide-react";
import { Button } from "@/components/ui/Button/Button";

type Theme = "light" | "dark" | "system";

export const ThemeToggle: React.FC = () => {
  const [theme, setTheme] = useState<Theme>("dark");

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

  useEffect(() => {
    const savedTheme = localStorage.getItem("theme") as Theme | null;
    if (savedTheme) {
      applyTheme(savedTheme);
    } else {
      const isSystemDark = window.matchMedia(
        "(prefers-color-scheme: dark)"
      ).matches;
      setTheme(isSystemDark ? "system" : "system");
    }
  }, []);

  const toggleTheme = () => {
    const currentTheme = localStorage.getItem("theme") as Theme | null;
    let newTheme: Theme;

    if (currentTheme === "dark") {
      newTheme = "light";
    } else {
      newTheme = "dark";
    }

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
