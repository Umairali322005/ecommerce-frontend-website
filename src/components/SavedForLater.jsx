import React from 'react';
import { ShoppingCart } from 'lucide-react';

const SavedForLater = () => {
  const savedItems = [
    { id: 1, name: "GoPro HERO6 4K Action Camera - Black", price: 99.50 },
    { id: 2, name: "GoPro HERO6 4K Action Camera - Black", price: 99.50 },
    { id: 3, name: "GoPro HERO6 4K Action Camera - Black", price: 99.50 },
    { id: 4, name: "GoPro HERO6 4K Action Camera - Black", price: 99.50 },
  ];

  return (
    <div className="mt-8 bg-white border border-gray-200 rounded-md p-6 shadow-sm">
      <h3 className="text-xl font-semibold mb-6">Saved for later</h3>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {savedItems.map((item) => (
          <div key={item.id} className="group">
            <div className="bg-[#EEEEEE] rounded-md aspect-square flex items-center justify-center p-6 mb-3">
               <div className="w-full h-full bg-gray-300 rounded"></div> {/* Placeholder for Image */}
            </div>
            <p className="font-bold text-[#1C1C1C] mb-1">${item.price}</p>
            <p className="text-[#606060] text-sm line-clamp-2 mb-3">{item.name}</p>
            <button className="flex items-center gap-2 text-[#0D6EFD] border border-gray-200 px-4 py-2 rounded-md text-sm font-medium hover:bg-blue-50">
              <ShoppingCart size={16}/> Move to cart
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default SavedForLater;