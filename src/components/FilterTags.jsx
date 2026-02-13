import React from 'react';
import { X } from 'lucide-react';

const FilterTags = () => {

  const activeFilters = [
    "Samsung",
    "Apple",
    "Poco",
    "Metallic",
    "4 star",
    "3 star"
  ];

  return (
    <div className="flex flex-wrap items-center gap-2 py-4 px-4 md:px-10 lg:px-16 bg-[#F7FAFC]">
      {activeFilters.map((filter, index) => (
        <div 
          key={index} 
          className="flex items-center gap-2 px-3 py-1.5 border border-[#0D6EFD] rounded-md bg-white text-[#505050] hover:bg-blue-50 cursor-pointer transition-colors"
        >
          <span className="text-[14px]">{filter}</span>
          <X size={16} className="text-[#8B96A5] hover:text-[#0D6EFD]" />
        </div>
      ))}
      
      <button className="text-[#0D6EFD] text-[14px] font-medium ml-2 hover:underline">
        Clear all filter
      </button>
    </div>
  );
};

export default FilterTags;