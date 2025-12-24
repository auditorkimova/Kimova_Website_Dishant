"use client";

import React from "react";
import { SmoothScroll } from "@/components/ui/SmoothScroll";
import { ThemeLoader } from "@/components/ui/ThemeLoader";
import { useTheme } from "@/components/providers/ThemeContext";

export const LoadWrapper = ({ children }: { children: React.ReactNode }) => {
    const { isLoading } = useTheme();

    return (
        <>
            <ThemeLoader isLoading={isLoading} />
            <SmoothScroll>{children}</SmoothScroll>
        </>
    );
};
