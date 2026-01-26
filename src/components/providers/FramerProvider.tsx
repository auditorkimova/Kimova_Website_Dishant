"use client";

import { LazyMotion, domMax } from "framer-motion";
import React from "react";

export const FramerProvider = ({ children }: { children: React.ReactNode }) => {
    return (
        <LazyMotion features={domMax} strict>
            {children}
        </LazyMotion>
    );
};
