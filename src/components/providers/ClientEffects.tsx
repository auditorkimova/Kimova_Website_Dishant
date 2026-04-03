"use client";

import dynamic from "next/dynamic";
import { ReactNode } from "react";

const MouseGradient = dynamic(() => import("@/components/ui/MouseGradient"), { ssr: false });
const SmoothScroll = dynamic(() => import("@/components/ui/SmoothScroll"), { ssr: false });

export function ClientEffects({ children }: { children: ReactNode }) {
    return (
        <SmoothScroll>
            <MouseGradient />
            {children}
        </SmoothScroll>
    );
}
