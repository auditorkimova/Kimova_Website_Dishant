"use client";

import React from "react";
import { motion } from "framer-motion";
import { useForm, ValidationError } from "@formspree/react";
import { Button } from "./Button/Button";
import { ChevronDown, Send } from "lucide-react";

const services = [
    "General AI Audit",
    "Financial Compliance Audit",
    "ISO 42001 Certification Guide",
    "Tax Advisory (AI Optimized)",
    "Custom Enterprise Solution",
];

export const ScheduleDemoForm: React.FC = () => {
    const [state, handleSubmit] = useForm(process.env.NEXT_PUBLIC_FORMSPREE_DEMO_ID || "YOUR_FORM_ID");

    if (state.succeeded) {
        return (
            <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-3xl p-12 text-center"
            >
                <div className="w-20 h-20 bg-accent-main/20 rounded-full flex items-center justify-center mx-auto mb-6 text-accent-main">
                    <Send size={40} />
                </div>
                <h3 className="text-3xl font-bold mb-4">Request Received!</h3>
                <p className="text-secondary-surface text-lg">
                    Our team will reach out to you within 24 hours to schedule your personalized demo.
                </p>
                <Button
                    variant="outline"
                    className="mt-8 rounded-full"
                    onClick={() => window.location.reload()}
                >
                    Book Another Demo
                </Button>
            </motion.div>
        );
    }

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="backdrop-blur-xl bg-foreground/[0.03] border border-foreground/20 rounded-3xl p-8 sm:p-12 shadow-2xl relative overflow-hidden"
        >
            {/* Decorative gradient flare */}
            <div className="absolute -top-24 -right-24 w-48 h-48 bg-accent-main/10 blur-[80px] rounded-full pointer-events-none" />

            <form onSubmit={handleSubmit} className="space-y-6 relative z-10">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                        <label className="text-sm font-medium text-secondary-surface ml-1">Full Name</label>
                        <input
                            required
                            name="name"
                            type="text"
                            placeholder="John Doe"
                            className="w-full bg-foreground/[0.05] border border-foreground/20 rounded-xl px-4 py-4 text-foreground placeholder:text-foreground/40 focus:outline-none focus:ring-2 focus:ring-accent-main/50 transition duration-300"
                        />
                    </div>
                    <div className="space-y-2">
                        <label className="text-sm font-medium text-secondary-surface ml-1">Work Email</label>
                        <input
                            required
                            name="email"
                            type="email"
                            placeholder="john@company.com"
                            className="w-full bg-foreground/[0.05] border border-foreground/20 rounded-xl px-4 py-4 text-foreground placeholder:text-foreground/40 focus:outline-none focus:ring-2 focus:ring-accent-main/50 transition duration-300"
                        />
                        <ValidationError
                            prefix="Email"
                            field="email"
                            errors={state.errors}
                            className="text-red-500 text-sm mt-1"
                        />
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                        <label className="text-sm font-medium text-secondary-surface ml-1">Company</label>
                        <input
                            required
                            name="company"
                            type="text"
                            placeholder="Company Name"
                            className="w-full bg-foreground/[0.05] border border-foreground/20 rounded-xl px-4 py-4 text-foreground placeholder:text-foreground/40 focus:outline-none focus:ring-2 focus:ring-accent-main/50 transition duration-300"
                        />
                    </div>
                    <div className="space-y-2">
                        <label className="text-sm font-medium text-secondary-surface ml-1">Service of Interest</label>
                        <div className="relative">
                            <select
                                required
                                name="service"
                                defaultValue=""
                                className="w-full appearance-none bg-foreground/[0.05] border border-foreground/20 rounded-xl px-4 py-4 text-foreground pr-10 focus:outline-none focus:ring-2 focus:ring-accent-main/50 transition duration-300 cursor-pointer"
                            >
                                <option value="" disabled className="text-foreground bg-background">Select a service</option>
                                {services.map((service) => (
                                    <option key={service} value={service} className="text-foreground bg-background">
                                        {service}
                                    </option>
                                ))}
                            </select>
                            <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 text-foreground/40 pointer-events-none" size={20} />
                        </div>
                    </div>
                </div>

                <div className="space-y-2">
                    <label className="text-sm font-medium text-secondary-surface ml-1">Message (Optional)</label>
                    <textarea
                        name="message"
                        rows={4}
                        placeholder="Tell us about your requirements..."
                        className="w-full bg-foreground/[0.05] border border-foreground/20 rounded-xl px-4 py-4 text-foreground placeholder:text-foreground/40 focus:outline-none focus:ring-2 focus:ring-accent-main/50 transition duration-300 resize-none"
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
                    className="h-16 rounded-xl text-lg mt-4 shadow-xl shadow-accent-main/20 font-bold"
                >
                    {state.submitting ? "Processing..." : "Book Your Demo"}
                </Button>

                <p className="text-center text-xs text-foreground/40 pt-2 font-medium">
                    By submitting this form, you agree to our privacy policy.
                </p>
            </form>
        </motion.div>
    );
};
