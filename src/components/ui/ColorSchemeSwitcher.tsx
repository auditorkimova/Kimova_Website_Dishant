// src/components/ui/ColorSchemeSwitcher.tsx
"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { useColorScheme, type ColorScheme } from '@/hooks/useColorScheme';
import { Palette } from 'lucide-react';

export const ColorSchemeSwitcher: React.FC = () => {
    const { scheme, changeScheme, availableSchemes, isLoading } = useColorScheme();

    if (isLoading) {
        return null; // Or a loading skeleton
    }

    return (
        <div className="space-y-3">
            <div className="flex items-center space-x-2 text-[var(--color-text)] text-sm font-semibold">
                <Palette className="w-4 h-4" />
                <span>Color Scheme</span>
            </div>

            <div className="flex items-center space-x-3">
                {availableSchemes.map((colorScheme) => (
                    <motion.button
                        key={colorScheme.value}
                        onClick={() => changeScheme(colorScheme.value)}
                        className="group relative"
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.95 }}
                        aria-label={`Switch to ${colorScheme.name} theme`}
                        title={`${colorScheme.name} - ${colorScheme.description}`}
                    >
                        {/* Color dot */}
                        <div
                            className={`w-8 h-8 rounded-full transition-all duration-300 ${scheme === colorScheme.value
                                ? 'ring-2 ring-offset-2 ring-offset-[var(--color-surface)] shadow-lg'
                                : 'opacity-70 hover:opacity-100'
                                }`}
                            style={{
                                backgroundColor: colorScheme.color,
                                ...(scheme === colorScheme.value && {
                                    boxShadow: `0 0 0 2px var(--color-surface), 0 0 0 4px ${colorScheme.color}`,
                                }),
                            }}
                        />

                        {/* Active indicator */}
                        {scheme === colorScheme.value && (
                            <motion.div
                                layoutId="activeScheme"
                                className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full"
                                style={{ backgroundColor: colorScheme.color }}
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                transition={{ duration: 0.2 }}
                            />
                        )}

                        {/* Tooltip on hover */}
                        <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-2 py-1 bg-[var(--color-surface)] border border-[var(--color-secondary)]/20 rounded text-xs text-[var(--color-text)] whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
                            {colorScheme.name}
                        </div>
                    </motion.button>
                ))}
            </div>

            {/* Current scheme name */}
            <p className="text-xs text-[var(--color-secondary-surface)]">
                Current: <span className="text-[var(--color-accent)] font-medium">
                    {availableSchemes.find(s => s.value === scheme)?.name}
                </span>
            </p>
        </div>
    );
};
