"use client";

import React, { useState } from "react";
import Link from "next/link";
import { DropdownItemData } from "./Dropdown";

interface DropdownItemProps {
  item: DropdownItemData;
  level?: number;
}

export const DropdownItem: React.FC<DropdownItemProps> = ({
  item,
  level = 0,
}) => {
  const [isSubMenuOpen, setIsSubMenuOpen] = useState(false);
  const hasChildren = item.children && item.children.length > 0;

  // 1. Styling Classes (Unchanged)
  const baseClasses = `flex justify-between items-center w-full py-2 text-sm text-gray-700 
                       hover:bg-blue-50 hover:text-blue-600 transition duration-150 rounded-md`;
  const paddingClass = `pl-${3 + level * 2} pr-3`;
  const isLink = !!item.href;

  // 2. Shared Content (The visual structure of the menu item)
  const ItemContent = (
    <div className={`${baseClasses} ${paddingClass}`}>
      <div className="flex items-center space-x-2">
        {item.icon && <span className="text-lg">{item.icon}</span>}
        <span className="truncate">{item.label}</span>
      </div>
      {hasChildren && (
        <svg
          className={`w-4 h-4 text-gray-400 transform transition-transform duration-200 ${
            isSubMenuOpen ? "rotate-90" : "rotate-0"
          }`}
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
            d="M9 5l7 7-7 7"
          />
        </svg>
      )}
    </div>
  );

  const handleItemClick = () => {
    if (hasChildren) {
      setIsSubMenuOpen(!isSubMenuOpen);
    }
  };

  return (
    <div className="relative">
      {/* 3. REFACRORED LINK RENDERING */}
      {isLink ? (
        // Now, we wrap the ItemContent directly with Link and treat it like a button/div
        <Link
          href={item.href!}
          passHref
          className="block w-full"
          onClick={handleItemClick}
        >
          {ItemContent}
        </Link>
      ) : (
        // Renders as a button if it only serves to open a sub-menu
        <button
          type="button"
          className="w-full text-left"
          onClick={handleItemClick}
        >
          {ItemContent}
        </button>
      )}

      {/* Recursive Rendering of Children (Unchanged) */}
      {hasChildren && (
        <div
          className={`transition-all duration-300 ease-in-out overflow-hidden 
                      ${
                        isSubMenuOpen
                          ? "max-h-96 opacity-100"
                          : "max-h-0 opacity-0"
                      } 
                      ml-2`}
        >
          {item.children?.map((child) => (
            <DropdownItem key={child.id} item={child} level={level + 1} />
          ))}
        </div>
      )}
    </div>
  );
};
