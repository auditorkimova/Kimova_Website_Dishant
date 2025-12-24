"use client";
import React from "react";
import { MoonIcon, SunIcon } from "lucide-react";
import { Button } from "@/components/ui/Button/Button";
import { useTheme } from "@/components/providers/ThemeContext";

export const ThemeToggle: React.FC = () => {
  const { mode, toggleMode } = useTheme();

  const Icon =
    mode === "dark" ? (
      <SunIcon className="w-5 h-5" />
    ) : (
      <MoonIcon className="w-5 h-5" />
    );

  // Tooltip/Label for the button
  const label =
    mode === "dark" ? "Switch to Light Mode" : "Switch to Dark Mode";

  return (
    <Button
      variant="ghost"
      size="sm"
      onClick={toggleMode}
      aria-label={label}
      className="rounded-full w-10 h-10 p-0 text-[var(--color-text)]  transition duration-150 flex items-center justify-center"
    >
      {Icon}
    </Button>
  );
};
