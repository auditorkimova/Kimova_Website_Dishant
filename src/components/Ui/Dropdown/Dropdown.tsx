"use client";
import React, { useState, useRef, useEffect } from "react";
import { DropdownItem } from "./DropdownItem";
import { Button } from "../Button/Button";

// 1. Define the Hierarchical Data Structure (MUST be exported)
export interface DropdownItemData {
  id: string | number;
  label: string;
  href?: string; // Optional link for the item
  icon?: React.ReactNode; // Optional icon for the item
  children?: DropdownItemData[]; // The key for hierarchy
}

// 2. Props for the Main Dropdown Component
interface DropdownProps {
  data: DropdownItemData[];
  title: string;
  className?: string;
  align?: "left" | "right"; // Control where the menu opens
}

export const Dropdown: React.FC<DropdownProps> = ({
  data,
  title,
  className,
  align = "right",
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Hook to close menu when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [dropdownRef]);

  // Positioning classes for the menu container
  const alignmentClass = align === "right" ? "right-0" : "left-0";

  return (
    <div
      className={`relative inline-block text-left ${className}`}
      ref={dropdownRef}
    >
      {/* Trigger Button */}
      <Button
        type="button"
        variant="ghost"
        onClick={() => setIsOpen(!isOpen)}
        className="w-full justify-center"
      >
        {title}
        {/* Dropdown arrow icon */}
        <svg
          className={`w-4 h-4 ml-2 transition-transform duration-200 ${
            isOpen ? "rotate-180" : "rotate-0"
          }`}
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
            d="M19 9l-7 7-7-7"
          />
        </svg>
      </Button>

      {/* Dropdown Panel */}
      <div
        className={`absolute mt-2 w-64 origin-top-right bg-white rounded-lg shadow-2xl ring-1 ring-black ring-opacity-5 transition-all duration-200 
                    ${alignmentClass} ${
          isOpen
            ? "scale-100 opacity-100"
            : "scale-95 opacity-0 pointer-events-none"
        }`}
        style={{ zIndex: 50 }} // Ensure it sits above other elements
        role="menu"
        aria-orientation="vertical"
        aria-labelledby="menu-button"
      >
        <div className="py-2 space-y-1">
          {data.map((item) => (
            <DropdownItem key={item.id} item={item} />
          ))}
        </div>
      </div>
    </div>
  );
};
