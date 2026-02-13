import React from 'react';
// Assuming your image is located here, adjust path if necessary
import techImage from '../assets/Image/tech/image33.png';

const RelatedProducts = () => {
  const relatedItems = [
    { id: 1, name: "Xiaomi Redmi 8 Original", price: "$32.00-$40.00" },
    { id: 2, name: "Xiaomi Redmi 8 Original", price: "$32.00-$40.00" },
    { id: 3, name: "Xiaomi Redmi 8 Original", price: "$32.00-$40.00" },
    { id: 4, name: "Xiaomi Redmi 8 Original", price: "$32.00-$40.00" },
    { id: 5, name: "Xiaomi Redmi 8 Original", price: "$32.00-$40.00" },
    { id: 6, name: "Xiaomi Redmi 8 Original", price: "$32.00-$40.00" },
  ];

  return (
    <div className="flex flex-col gap-6 w-full">
      {/* 1. Related Products Section */}
      <div className="bg-white border border-gray-200 rounded-md p-6">
        <h3 className="text-lg font-semibold text-[#1C1C1C] mb-5">Related products</h3>
        
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
          {relatedItems.map((item) => (
            <div key={item.id} className="flex flex-col group cursor-pointer">
              {/* Product Image Box */}
              <div className="bg-[#EEEEEE] rounded-md aspect-square flex items-center justify-center p-4 mb-3 group-hover:bg-gray-200 transition-colors">
                <img 
                  src={techImage} 
                  alt={item.name} 
                  className="max-h-full object-contain group-hover:scale-110 transition-transform duration-300" 
                />
              </div>
              {/* Product Text */}
              <p className="text-[#505050] text-sm leading-snug mb-1 group-hover:text-blue-600">
                {item.name}
              </p>
              <p className="text-[#8B96A5] text-sm font-normal">
                {item.price}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* 2. Super Discount Banner */}
      <div className="relative bg-[#237CFF] rounded-md p-7 md:p-10 flex flex-col md:flex-row justify-between items-center overflow-hidden">
        {/* Banner Content */}
        <div className="relative z-10 text-center md:text-left">
          <h2 className="text-white text-2xl font-semibold mb-2">
            Super discount on more than 100 USD
          </h2>
          <p className="text-white text-opacity-80 text-sm">
            Have you ever finally just write dummy info
          </p>
        </div>

        {/* CTA Button */}
        <button className="relative z-10 bg-[#FF9017] text-white px-6 py-2 rounded-md font-medium mt-6 md:mt-0 hover:bg-[#e67e15] shadow-md transition-all active:scale-95">
          Shop now
        </button>

        {/* Diagonal Background Accent */}
        <div 
          className="absolute right-0 top-0 h-full w-1/3 bg-[#0067FF] hidden md:block"
          style={{ 
            clipPath: 'polygon(25% 0%, 100% 0%, 100% 100%, 0% 100%)' 
          }}
        ></div>
      </div>
    </div>
  );
};

export default RelatedProducts;