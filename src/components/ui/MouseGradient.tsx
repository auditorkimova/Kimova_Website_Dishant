"use client";

import { useMotionTemplate, useMotionValue, m, useSpring } from "framer-motion";
import { useEffect, useState } from "react";

export default function MouseGradient() {
    const [isHoverable, setIsHoverable] = useState(true);

    const springConfig = { damping: 25, stiffness: 150, mass: 0.5 };
    const mouseX = useSpring(0, springConfig);
    const mouseY = useSpring(0, springConfig);

    const radius = useMotionValue(600);
    const radiusSpring = useSpring(radius, { damping: 20, stiffness: 200 });

    useEffect(() => {
        // Disable on touch devices
        if (!window.matchMedia('(hover: hover)').matches) {
            setIsHoverable(false);
            return;
        }

        let ticking = false;
        function handleMouseMove({ clientX, clientY }: MouseEvent) {
            if (!ticking) {
                window.requestAnimationFrame(() => {
                    mouseX.set(clientX);
                    mouseY.set(clientY);
                    ticking = false;
                });
                ticking = true;
            }
        }

        function handleMouseDown() {
            radius.set(1200);
        }

        function handleMouseUp() {
            radius.set(600);
        }

        window.addEventListener("mousemove", handleMouseMove);
        window.addEventListener("mousedown", handleMouseDown);
        window.addEventListener("mouseup", handleMouseUp);

        return () => {
            window.removeEventListener("mousemove", handleMouseMove);
            window.removeEventListener("mousedown", handleMouseDown);
            window.removeEventListener("mouseup", handleMouseUp);
        };
    }, [mouseX, mouseY, radius]);

    const background = useMotionTemplate`
        radial-gradient(
            ${radiusSpring}px circle at ${mouseX}px ${mouseY}px,
            rgba(var(--color-accent-rgb), 0.25),
            transparent 80%
        )
    `;

    if (!isHoverable) return null;

    return (
        <m.div
            className="pointer-events-none fixed inset-0 z-50 transition-opacity duration-300"
            style={{ background }}
        />
    );
}
