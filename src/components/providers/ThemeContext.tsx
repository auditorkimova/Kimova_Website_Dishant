"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import { setClientCookie } from "@/lib/cookies";

export type ColorScheme = 'blue' | 'red' | 'green' | 'orange' | 'purple';

export interface ColorSchemeConfig {
    name: string;
    value: ColorScheme;
    color: string;
    description: string;
}

export const COLOR_SCHEMES: ColorSchemeConfig[] = [
    { name: 'Blue', value: 'blue', color: '#439bff', description: 'Professional and trustworthy' },
    { name: 'Red', value: 'red', color: '#ef4444', description: 'Bold and energetic' },
    { name: 'Green', value: 'green', color: '#10b981', description: 'Fresh and natural' },
    { name: 'Orange', value: 'orange', color: '#f59e0b', description: 'Warm and creative' },
    { name: 'Purple', value: 'purple', color: '#8b5cf6', description: 'Elegant and innovative' },
];

export type ThemeMode = 'light' | 'dark';

interface ThemeContextType {
    scheme: ColorScheme;
    changeScheme: (scheme: ColorScheme) => void;
    availableSchemes: ColorSchemeConfig[];
    isLoading: boolean;
    mode: ThemeMode;
    toggleMode: () => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export const ThemeProvider = ({
    children,
    initialTheme = 'blue',
    initialMode = 'dark'
}: {
    children: React.ReactNode,
    initialTheme?: ColorScheme,
    initialMode?: ThemeMode
}) => {
    const [scheme, setScheme] = useState<ColorScheme>(initialTheme);
    const [mode, setMode] = useState<ThemeMode>(initialMode);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        // Hydration simulation for the loader effect
        const timer = setTimeout(() => {
            setIsLoading(false);
        }, 1500); // 1.5s loader duration
        return () => clearTimeout(timer);
    }, []);

    const changeScheme = (newScheme: ColorScheme) => {
        setScheme(newScheme);
        setClientCookie('kimova-theme', newScheme);
        applyColorScheme(newScheme);
    };

    const toggleMode = () => {
        const newMode = mode === 'light' ? 'dark' : 'light';
        setMode(newMode);
        setClientCookie('kimova-mode', newMode);

        const root = document.documentElement;
        if (newMode === 'light') {
            root.setAttribute('data-theme', 'light');
        } else {
            root.removeAttribute('data-theme');
        }
    };

    // Helper to apply theme CSS dynamically on client change
    const applyColorScheme = (scheme: ColorScheme) => {
        const existingThemes = document.querySelectorAll('link[data-theme-css]');
        existingThemes.forEach(link => link.remove());

        const link = document.createElement('link');
        link.rel = 'stylesheet';
        link.href = `/styles/themes/${scheme}.css`;
        link.setAttribute('data-theme-css', scheme);
        document.head.appendChild(link);
    };

    // Ensure initial theme CSS is loaded if not already present (failsafe)
    useEffect(() => {
        if (!document.querySelector(`link[data-theme-css="${scheme}"]`)) {
            applyColorScheme(scheme);
        }
    }, [scheme]);

    // Ensure initial mode is applied on mount (failsafe)
    useEffect(() => {
        const root = document.documentElement;
        if (mode === 'light') {
            root.setAttribute('data-theme', 'light');
        } else {
            root.removeAttribute('data-theme');
        }
    }, [mode]);

    return (
        <ThemeContext.Provider value={{
            scheme,
            changeScheme,
            availableSchemes: COLOR_SCHEMES,
            isLoading,
            mode,
            toggleMode
        }}>
            {children}
        </ThemeContext.Provider>
    );
};

export const useTheme = () => {
    const context = useContext(ThemeContext);
    if (context === undefined) {
        throw new Error('useTheme must be used within a ThemeProvider');
    }
    return context;
};
