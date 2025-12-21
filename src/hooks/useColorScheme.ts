// src/hooks/useColorScheme.ts
"use client";

import { useState, useEffect } from 'react';

export type ColorScheme = 'blue' | 'red' | 'green' | 'orange' | 'purple';

export interface ColorSchemeConfig {
    name: string;
    value: ColorScheme;
    color: string; // Display color for the dot
    description: string;
}

export const COLOR_SCHEMES: ColorSchemeConfig[] = [
    {
        name: 'Blue',
        value: 'blue',
        color: '#439bff',
        description: 'Professional and trustworthy',
    },
    {
        name: 'Red',
        value: 'red',
        color: '#ef4444',
        description: 'Bold and energetic',
    },
    {
        name: 'Green',
        value: 'green',
        color: '#10b981',
        description: 'Fresh and natural',
    },
    {
        name: 'Orange',
        value: 'orange',
        color: '#f59e0b',
        description: 'Warm and creative',
    },
    {
        name: 'Purple',
        value: 'purple',
        color: '#8b5cf6',
        description: 'Elegant and innovative',
    },
];

const STORAGE_KEY = 'kimova-color-scheme';

export function useColorScheme() {
    const [scheme, setScheme] = useState<ColorScheme>('blue');
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        // Load saved scheme from localStorage
        const saved = localStorage.getItem(STORAGE_KEY) as ColorScheme | null;
        if (saved && COLOR_SCHEMES.find(s => s.value === saved)) {
            setScheme(saved);
        }
        setIsLoading(false);
    }, []);

    useEffect(() => {
        if (isLoading) return;

        // Save to localStorage
        localStorage.setItem(STORAGE_KEY, scheme);

        // Apply theme by loading the corresponding CSS
        applyColorScheme(scheme);
    }, [scheme, isLoading]);

    const changeScheme = (newScheme: ColorScheme) => {
        setScheme(newScheme);
    };

    return {
        scheme,
        changeScheme,
        availableSchemes: COLOR_SCHEMES,
        isLoading,
    };
}

function applyColorScheme(scheme: ColorScheme) {
    // Remove existing theme stylesheets
    const existingThemes = document.querySelectorAll('link[data-theme-css]');
    existingThemes.forEach(link => link.remove());

    // Create and append new theme stylesheet
    const link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = `/styles/themes/${scheme}.css`;
    link.setAttribute('data-theme-css', scheme);
    document.head.appendChild(link);
}
