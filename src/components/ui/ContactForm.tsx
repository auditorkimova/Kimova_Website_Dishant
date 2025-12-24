"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { useForm, ValidationError } from "@formspree/react";
import { Button } from "./Button/Button";
import { Send, User, Mail, MessageSquare, Info } from "lucide-react";

export const ContactForm: React.FC = () => {
    const [state, handleSubmit] = useForm(process.env.NEXT_PUBLIC_FORMSPREE_CONTACT_ID || "YOUR_FORM_ID");

    if (state.succeeded) {
        return (
            <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-3xl p-12 text-center"
            >
                <div className="w-20 h-20 bg-[var(--color-accent)]/20 rounded-full flex items-center justify-center mx-auto mb-6 text-[var(--color-accent)]">
                    <Send size={40} />
                </div>
                <h3 className="text-3xl font-bold mb-4 text-[var(--color-text)]">Message Sent!</h3>
                <p className="text-[var(--color-secondary-surface)] text-lg">
                    Thank you for reaching out. Our team will get back to you shortly.
                </p>
                <Button
                    variant="outline"
                    className="mt-8 rounded-full"
                    onClick={() => window.location.reload()}
                >
                    Send Another Message
                </Button>
            </motion.div>
        );
    }

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="backdrop-blur-xl bg-foreground/[0.03] border border-foreground/10 rounded-3xl p-8 sm:p-10 shadow-2xl relative overflow-hidden"
        >
            {/* Decorative gradient flare */}
            <div className="absolute -top-24 -right-24 w-48 h-48 bg-[var(--color-accent)]/10 blur-[80px] rounded-full pointer-events-none" />

            <form onSubmit={handleSubmit} className="space-y-6 relative z-10">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                        <label className="text-sm font-medium text-[var(--color-secondary-surface)] ml-1 flex items-center gap-2">
                            <User size={14} className="text-[var(--color-accent)]" /> Full Name
                        </label>
                        <input
                            required
                            name="name"
                            type="text"
                            placeholder="John Doe"
                            className="w-full bg-foreground/[0.05] border border-foreground/10 rounded-xl px-4 py-4 text-[var(--color-text)] placeholder:text-foreground/30 focus:outline-none focus:ring-2 focus:ring-[var(--color-accent)]/40 transition duration-300"
                        />
                    </div>
                    <div className="space-y-2">
                        <label className="text-sm font-medium text-[var(--color-secondary-surface)] ml-1 flex items-center gap-2">
                            <Mail size={14} className="text-[var(--color-accent)]" /> Email Address
                        </label>
                        <input
                            required
                            name="email"
                            type="email"
                            placeholder="john@example.com"
                            className="w-full bg-foreground/[0.05] border border-foreground/10 rounded-xl px-4 py-4 text-[var(--color-text)] placeholder:text-foreground/30 focus:outline-none focus:ring-2 focus:ring-[var(--color-accent)]/40 transition duration-300"
                        />
                        <ValidationError
                            prefix="Email"
                            field="email"
                            errors={state.errors}
                            className="text-red-500 text-sm mt-1"
                        />
                    </div>
                </div>

                <div className="space-y-2">
                    <label className="text-sm font-medium text-[var(--color-secondary-surface)] ml-1 flex items-center gap-2">
                        <Info size={14} className="text-[var(--color-accent)]" /> Subject
                    </label>
                    <input
                        required
                        name="subject"
                        type="text"
                        placeholder="How can we help you?"
                        className="w-full bg-foreground/[0.05] border border-foreground/10 rounded-xl px-4 py-4 text-[var(--color-text)] placeholder:text-foreground/30 focus:outline-none focus:ring-2 focus:ring-[var(--color-accent)]/40 transition duration-300"
                    />
                </div>

                <div className="space-y-2">
                    <label className="text-sm font-medium text-[var(--color-secondary-surface)] ml-1 flex items-center gap-2">
                        <MessageSquare size={14} className="text-[var(--color-accent)]" /> Message
                    </label>
                    <textarea
                        required
                        name="message"
                        rows={5}
                        placeholder="Tell us more about your inquiry..."
                        className="w-full bg-foreground/[0.05] border border-foreground/10 rounded-xl px-4 py-4 text-[var(--color-text)] placeholder:text-foreground/30 focus:outline-none focus:ring-2 focus:ring-[var(--color-accent)]/40 transition duration-300 resize-none"
                    />
                    <ValidationError
                        prefix="Message"
                        field="message"
                        errors={state.errors}
                        className="text-red-500 text-sm mt-1"
                    />
                </div>

                <Button
                    type="submit"
                    variant="primary-slide"
                    size="lg"
                    fullWidth
                    disabled={state.submitting}
                    className="h-16 rounded-xl text-lg mt-4 shadow-xl shadow-[var(--color-accent)]/20 font-bold"
                >
                    {state.submitting ? "Sending..." : "Send Message"}
                </Button>

                <p className="text-center text-xs text-foreground/40 pt-2 font-medium">
                    Typically responds within 4 business hours.
                </p>
            </form>
        </motion.div>
    );
};
