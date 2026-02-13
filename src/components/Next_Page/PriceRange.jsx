import React, { useState } from 'react';
import { ChevronUp } from 'lucide-react';

const PriceRange = () => {
  const [min, setMin] = useState(0);
  const [max, setMax] = useState(999999);
  const totalMax = 1000000;

  const handleMin = (e) => {
    const value = Math.min(Number(e.target.value), max - 50000);
    setMin(value);
  };

  const handleMax = (e) => {
    const value = Math.max(Number(e.target.value), min + 50000);
    setMax(value);
  };

  return (
    <div className="w-[280px]  border-blue-400 border-b-[1px] border-gray-300  ">
      <div className="flex justify-between items-center ">
        <h3 className="text-lg font-bold text-gray-800">Price range</h3>
        <div className=" p-1 rounded cursor-pointer">
          <ChevronUp size={18}  />
        </div>
      </div>

     
      <div className="relative w-full h-8 mb-4">
        <div className="absolute top-1/2 -translate-y-1/2 w-full h-1.5 bg-blue-100 rounded-full" />
        
        <div 
          className="absolute top-1/2 -translate-y-1/2 h-1.5 bg-blue-600 z-10"
          style={{ 
            left: `${(min / totalMax) * 100}%`, 
            right: `${100 - (max / totalMax) * 100}%` 
          }}
        />
        <input
          type="range"
          min="0"
          max={totalMax}
          value={min}
          onChange={handleMin}
          className="absolute w-full top-1/2 -translate-y-1/2 pointer-events-none appearance-none bg-transparent z-20"
        />

        <input
          type="range"
          min="0"
          max={totalMax}
          value={max}
          onChange={handleMax}
          className="absolute w-full top-1/2 -translate-y-1/2 pointer-events-none appearance-none bg-transparent z-30"
        />
      </div>
      <div className="flex gap-3 mb-5">
        <div className="flex-1">
          <label className="block text-sm font-medium text-black mb-1">Min</label>
          <input
            type="number"
            value={min}
            onChange={(e) => setMin(Number(e.target.value))}
            className="w-full border border-gray-200 rounded-lg py-2.5 px-3 text-gray-400 outline-none focus:border-blue-400"
            placeholder="0"
          />
        </div>
        <div className="flex-1">
          <label className="block text-sm font-medium text-black mb-1">Max</label>
          <input
            type="number"
            value={max}
            onChange={(e) => setMax(Number(e.target.value))}
            className="w-full border border-gray-200 rounded-lg py-2.5 px-3 text-gray-400 outline-none focus:border-blue-400"
            placeholder="999999"
          />
        </div>
      </div>


      <button className="w-full border-2 border-blue-500 text-blue-600 font-bold py-2 rounded-lg hover:bg-blue-50 transition-colors mb-5">
        Apply
      </button>

      <style dangerouslySetInnerHTML={{ __html: `
        input[type='range']::-webkit-slider-thumb {
          -webkit-appearance: none;
          height: 20px;
          width: 20px;
          border-radius: 50%;
          background: white;
          border: 1px solid #3b82f6; /* Blue-600 border */
          cursor: pointer;
          pointer-events: auto;
          box-shadow: 0 2px 4px rgba(0,0,0,0.1);
        }
        input[type='range']::-moz-range-thumb {
          height: 20px;
          width: 20px;
          border-radius: 50%;
          background: white;
          border: 1px solid #3b82f6;
          cursor: pointer;
          pointer-events: auto;
        }
      ` }} />
    </div>
  );
};

export default PriceRange;