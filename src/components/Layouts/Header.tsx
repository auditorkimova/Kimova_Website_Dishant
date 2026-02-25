"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { m, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/Button/Button";
import { Menu, X, ChevronDown } from "lucide-react";
import { ServicesDropdown, services } from "@/components/Layouts/ServicesDropdown";
import { SearchInput } from "@/components/ui/SearchInput";
import { ThemeToggle } from "../ui/ThemeToggle/ThemeToggle";
import { company } from "@/config/env";

export const Header: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isServicesOpen, setIsServicesOpen] = useState(false);
  const [isMobileServicesOpen, setIsMobileServicesOpen] = useState(false);

  return (
    <>
      <m.header
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: "easeOut", delay: 0 }}
        className="fixed top-4 left-1/2 -translate-x-1/2 z-50 w-[95%] max-w-7xl h-14 rounded-full border border-white/[0.08] bg-background/70 backdrop-blur-2xl shadow-lg shadow-black/20 flex items-center justify-between px-4 sm:px-6 transition-all duration-300"
      >
        {/* Left Side: Logo & Desktop Nav */}
        <div className="flex items-center gap-6 lg:gap-10">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2 group shrink-0 ">
            <div className="w-9 h-9 flex items-center justify-center group-hover:scale-105 transition-transform overflow-hidden">
              <Image
                src="/images/og-image.png"
                alt="Kimova AI Logo"
                width={36}
                height={36}
                className="object-cover"
              />
            </div>
            <span className="text-xl font-bold tracking-tight text-[var(--color-text)] hidden sm:block">
              {company.name.split(' ')[0]}<span className="text-[var(--color-accent)]">.ai</span>
            </span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center space-x-1">
            {["Services", "About", "Team", "Blog", "Contact"].map((item) => {
              if (item === "Services") {
                return (
                  <div
                    key={item}
                    className="relative group"
                    onMouseEnter={() => setIsServicesOpen(true)}
                    onMouseLeave={() => setIsServicesOpen(false)}
                  >
                    <button
                      className={`px-4 py-2 text-sm font-medium rounded-full transition-all duration-300 flex items-center space-x-1 ${isServicesOpen
                        ? "text-[var(--color-text)] bg-[var(--color-secondary)]/10"
                        : "text-[var(--color-secondary-surface)] hover:text-[var(--color-text)] hover:bg-[var(--color-secondary)]/5"
                        }`}
                    >
                      <span>{item}</span>
                      <ChevronDown className={`w-3 h-3 transition-transform duration-200 ${isServicesOpen ? "rotate-180" : ""}`} />
                    </button>

                    <AnimatePresence>
                      {isServicesOpen && (
                        <div className="absolute top-full left-0 pt-4">
                          <ServicesDropdown />
                        </div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              }
              return (
                <Link
                  key={item}
                  href={`/${item.toLowerCase()}`}
                  className="px-4 py-2 text-sm font-medium text-[var(--color-secondary-surface)] hover:text-[var(--color-text)] hover:bg-[var(--color-secondary)]/5 rounded-full transition-all duration-300"
                >
                  {item}
                </Link>
              );
            })}
          </nav>
        </div>

        {/* Right Side: Actions */}
        <div className="flex items-center gap-3">
          <div className="hidden md:block">
            <SearchInput />
          </div>

          <Button variant="primary-slide" size="sm" className="rounded-full shadow-xl shadow-[var(--color-accent)]/30 hidden sm:flex font-bold px-5">
            Get Audit
          </Button>
          <ThemeToggle />
          {/* Mobile Toggle */}
          <button
            className="md:hidden p-2 text-[var(--color-text)] hover:bg-[var(--color-secondary)]/10 rounded-full transition-colors"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </m.header>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMenuOpen && (
          <m.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className="fixed top-24 left-4 right-4 z-40 bg-background/90 backdrop-blur-2xl rounded-3xl border-none shadow-2xl p-6 md:hidden flex flex-col space-y-4"
          >
            {/* Mobile Search */}
            <div className="pb-4 mb-2 border-b border-foreground/5">
              <SearchInput />
            </div>

            {["Services", "About", "Team", "Blog", "Contact"].map((item) => {
              if (item === "Services") {
                return (
                  <div key={item} className="flex flex-col border-b border-foreground/5 last:border-0">
                    <button
                      onClick={() => setIsMobileServicesOpen(!isMobileServicesOpen)}
                      className="flex items-center justify-between py-3 text-lg font-medium text-foreground w-full text-left"
                    >
                      <span>{item}</span>
                      <ChevronDown
                        className={`w-4 h-4 transition-transform duration-300 ${isMobileServicesOpen ? "rotate-180 text-[var(--color-accent)]" : "text-[var(--color-secondary-surface)]"
                          }`}
                      />
                    </button>

                    <AnimatePresence>
                      {isMobileServicesOpen && (
                        <m.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.3 }}
                          className="overflow-hidden"
                        >
                          <div className="flex flex-col space-y-2 pb-4 pl-2">
                            {services.map((service) => (
                              <Link
                                key={service.title}
                                href={service.href}
                                onClick={() => setIsMenuOpen(false)}
                                className="flex items-center space-x-3 px-3 py-2 rounded-xl text-[var(--color-secondary-surface)] hover:text-[var(--color-text)] hover:bg-[var(--color-secondary)]/5 transition-colors"
                              >
                                <div className="p-1.5 rounded-lg bg-[var(--color-secondary)]/5 text-[var(--color-accent)]">
                                  <service.icon className="w-4 h-4" />
                                </div>
                                <span className="text-base font-medium">{service.title}</span>
                              </Link>
                            ))}
                          </div>
                        </m.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              }
              return (
                <Link
                  key={item}
                  href={`/${item.toLowerCase()}`}
                  className="text-lg font-medium text-foreground py-3 border-b border-foreground/5 last:border-0"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {item}
                </Link>
              );
            })}
            <Button variant="primary-slide" size="sm" className="rounded-full shadow-lg shadow-[var(--color-accent)]/20">Get Started</Button>
          </m.div>
        )}
      </AnimatePresence>
    </>
  );
};
