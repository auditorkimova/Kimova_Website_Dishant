"use client";

import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ShieldCheck } from "lucide-react";

interface ThemeLoaderProps {
    isLoading: boolean;
}

const LOGS = [
    "INITIALIZING_NEURAL_NETS...",
    "CHECKING_SECURITY_PROTOCOLS...",
    "SCANNING_VULNERABILITIES...",
    "ENCRYPTING_DATA_STREAMS...",
    "VERIFYING_COMPLIANCE_MATRIX...",
    "ESTABLISHING_SECURE_UPLINK...",
    "OPTIMIZING_THREAT_DETECTION...",
    "ACCESS_GRANTED_LEVEL_5..."
];

export const ThemeLoader: React.FC<ThemeLoaderProps> = ({ isLoading }) => {
    const [text, setText] = useState("INITIALIZING");
    const [logs, setLogs] = useState<string[]>([]);

    // Cybersecurity Audit Status Sequence
    useEffect(() => {
        if (!isLoading) return;

        const phases = ["SYSTEM_AUDIT", "VULNERABILITY_SCAN", "SECURING_CORE", "KIMOVA AI"];
        let phaseIndex = 0;

        const interval = setInterval(() => {
            setText(phases[phaseIndex]);
            phaseIndex++;
            if (phaseIndex >= phases.length) clearInterval(interval);
        }, 400); // Fast phase switch

        return () => clearInterval(interval);
    }, [isLoading]);

    // Rolling Logs Effect
    useEffect(() => {
        if (!isLoading) return;
        let logIndex = 0;
        const interval = setInterval(() => {
            setLogs(prev => [...prev.slice(-4), LOGS[logIndex]]); // Keep last 5 logs
            logIndex = (logIndex + 1) % LOGS.length;
        }, 150);
        return () => clearInterval(interval);
    }, [isLoading]);

    return (
        <AnimatePresence>
            {isLoading && (
                <motion.div
                    className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-background overflow-hidden"
                    initial={{ opacity: 1 }}
                    exit={{ opacity: 0, scale: 1.1, filter: "blur(10px)", transition: { duration: 0.8, ease: "easeInOut" } }}
                >
                    {/* Background Grid/Matrix Effect */}
                    <div className="absolute inset-0 opacity-[0.03]"
                        style={{
                            backgroundImage: `linear-gradient(var(--color-accent) 1px, transparent 1px), linear-gradient(90deg, var(--color-accent) 1px, transparent 1px)`,
                            backgroundSize: '40px 40px'
                        }}
                    />

                    <div className="relative w-64 h-64 flex items-center justify-center">

                        {/* 1. Cybernetic Rings */}
                        <motion.div
                            className="absolute inset-0 rounded-full border border-[var(--color-accent)]/20 border-t-[var(--color-accent)]"
                            animate={{ rotate: 360 }}
                            transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                        />
                        <motion.div
                            className="absolute inset-4 rounded-full border border-[var(--color-accent)]/20 border-b-[var(--color-accent)]"
                            animate={{ rotate: -360 }}
                            transition={{ duration: 5, repeat: Infinity, ease: "linear" }}
                        />

                        {/* 2. Shield Core */}
                        <motion.div
                            initial={{ scale: 0.5, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            transition={{ duration: 0.5 }}
                            className="relative z-10 text-[var(--color-accent)]"
                        >
                            <ShieldCheck className="w-16 h-16 drop-shadow-[0_0_15px_currentColor]" strokeWidth={1.5} />
                        </motion.div>

                        {/* 3. Radar Sweep */}
                        <motion.div
                            className="absolute inset-0 bg-gradient-to-b from-transparent via-[var(--color-accent)]/10 to-transparent"
                            animate={{ top: ['-100%', '100%'] }}
                            transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
                        />
                    </div>

                    {/* Main Status Text */}
                    <div className="mt-8 font-mono text-xl font-bold tracking-[0.2em] text-[var(--color-accent)]">
                        {text}
                    </div>

                    {/* scrolling terminal logs */}
                    <div className="mt-4 h-24 overflow-hidden flex flex-col items-center justify-end font-mono text-xs text-[var(--color-accent)]/60">
                        {logs.map((log, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                className="whitespace-nowrap"
                            >
                                {">"} {log}
                            </motion.div>
                        ))}
                    </div>

                </motion.div>
            )}
        </AnimatePresence>
    );
};
