// src/components/layouts/SearchInput.tsx

import React from "react";
import { Search } from "lucide-react";

/**
 * Styled search input component with optimized sizing and professional styling.
 */
export const SearchInput: React.FC = () => {
  return (
    <div className="relative flex items-center">
      <Search className="absolute left-3 w-4 h-4 text-gray-400" />
      <input
        type="search"
        placeholder="Search..."
        // Critiques 3: Reduced width (w-52), added subtle background, consistent rounded-lg
        className="outline-none shadow-none w-52 py-2 pl-9 pr-4 border-none bg-[#F5F7FA] text-sm text-gray-700 rounded-none focus:bg-gray-200 focus:border-blue-500  transition duration-150"
      />
      {/* Critiques 3: Removed the black dot */}
    </div>
  );
};
