"use client";
import { useTheme, COLOR_SCHEMES, type ColorScheme, type ColorSchemeConfig } from "@/components/providers/ThemeContext";

export { COLOR_SCHEMES, type ColorScheme, type ColorSchemeConfig };

export function useColorScheme() {
    return useTheme();
}
