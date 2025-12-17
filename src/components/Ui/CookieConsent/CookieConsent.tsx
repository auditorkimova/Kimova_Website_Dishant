// src/components/Ui/CookieConsent/CookieConsent.tsx
"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

export const CookieConsent = () => {
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        // Check if user has already made a choice
        const consent = localStorage.getItem("cookie_consent");
        if (!consent) {
            // Small delay for better UX
            const timer = setTimeout(() => setIsVisible(true), 1500);
            return () => clearTimeout(timer);
        }
    }, []);

    const handleConsent = (choice: "accepted" | "rejected") => {
        localStorage.setItem("cookie_consent", choice);
        setIsVisible(false);
    };

    return (
        <AnimatePresence>
            {isVisible && (
                <motion.div
                    initial={{ y: 100, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: 100, opacity: 0 }}
                    transition={{ duration: 0.5, type: "spring", bounce: 0.3 }}
                    className="fixed bottom-4 left-4 right-4 md:left-8 md:right-auto md:w-[400px] z-[100] p-6 rounded-2xl bg-[var(--color-surface)]/90 backdrop-blur-xl border border-[var(--color-secondary)]/10 shadow-2xl"
                >
                    <h3 className="text-lg font-bold text-[var(--color-text)] mb-2">We value your privacy</h3>
                    <p className="text-sm text-[var(--color-secondary-surface)] mb-6 leading-relaxed">
                        We use cookies to enhance your browsing experience, serve personalized content, and analyze our traffic.
                    </p>
                    <div className="flex gap-3">
                        <button
                            onClick={() => handleConsent("rejected")}
                            className="flex-1 px-4 py-2.5 rounded-full text-sm font-medium border border-[var(--color-secondary)]/20 text-[var(--color-text)] hover:bg-[var(--color-secondary)]/5 transition-colors"
                        >
                            Reject
                        </button>
                        <button
                            onClick={() => handleConsent("accepted")}
                            className="flex-1 px-4 py-2.5 rounded-full text-sm font-medium bg-[var(--color-accent)] text-white hover:opacity-90 transition-opacity shadow-lg shadow-[var(--color-accent)]/20"
                        >
                            Accept
                        </button>
                    </div>
                </motion.div>
            )}
        </AnimatePresence>
    );
};
