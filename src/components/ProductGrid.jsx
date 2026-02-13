import React from 'react';
import { Heart, Star, ChevronLeft, ChevronRight, ChevronDown } from 'lucide-react';
import techimage from '../assets/Image/tech/image33.png'

const ProductGrid = () => {
  const products = [
    { id: 1, image: techimage, price: '$99.50', oldPrice: '$1128.00', rating: 7.5, title: 'GoPro HERO6 4K Action Camera - Black', description: 'Camera - Black' },
    { id: 2, image: techimage, price: '$99.50', oldPrice: '$1128.00', rating: 5.9, title: 'GoPro HERO6 4K Action Camera - Black', description: 'Camera - Black' },
    { id: 3, image: techimage, price: '$99.50', oldPrice: '$1128.00', rating: 7.5, title: 'GoPro HERO6 4K Action Camera - Black', description: 'Camera - Black' },
    { id: 4, image: techimage, price: '$99.50', oldPrice: '$1128.00', rating: 7.5, title: 'GoPro HERO6 4K Action Camera - Black', description: 'Camera - Black' },
    { id: 5, image: techimage, price: '$99.50', oldPrice: '$1128.00', rating: 7.5, title: 'GoPro HERO6 4K Action Camera - Black', description: 'Camera - Black' },
    { id: 6, image: techimage, price: '$99.50', oldPrice: '$1128.00', rating: 7.5, title: 'GoPro HERO6 4K Action Camera - Black', description: 'Camera - Black' },
    { id: 7, image: techimage, price: '$99.50', oldPrice: '$1128.00', rating: 7.5, title: 'GoPro HERO6 4K Action Camera - Black', description: 'Camera - Black' },
    { id: 8, image: techimage, price: '$99.50', oldPrice: '$1128.00', rating: 7.5, title: 'GoPro HERO6 4K Action Camera - Black', description: 'Camera - Black' },
    { id: 9, image: techimage, price: '$99.50', oldPrice: '$1128.00', rating: 7.5, title: 'GoPro HERO6 4K Action Camera - Black', description: 'Camera - Black' },
    { id: 9, image: techimage, price: '$99.50', oldPrice: '$1128.00', rating: 7.5, title: 'GoPro HERO6 4K Action Camera - Black', description: 'Camera - Black' },
    { id: 9, image: techimage, price: '$99.50', oldPrice: '$1128.00', rating: 7.5, title: 'GoPro HERO6 4K Action Camera - Black', description: 'Camera - Black' },
    { id: 9, image: techimage, price: '$99.50', oldPrice: '$1128.00', rating: 7.5, title: 'GoPro HERO6 4K Action Camera - Black', description: 'Camera - Black' },
  ];

  return (
    <div className="bg-[#F7FAFC] min-h-screen py-6 px-4 md:px-10 lg:px-16 font-sans">
      {/* Grid: 4 columns for desktop to match the design spacing better */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
        {products.map((product) => (
          <div 
            key={product.id} 
            className="bg-white border border-gray-200 rounded-md flex flex-col hover:shadow-md transition-shadow group cursor-pointer"
          >
            {/* 1. Image on Top */}
            <div className="h-48 flex items-center justify-center p-4 border-b border-gray-100">
              <img 
                src={product.image} 
                alt={product.title} 
                className="object-contain h-full group-hover:scale-105 transition-transform" 
              />
            </div>

            {/* 2. Content at Bottom */}
            <div className="p-4 flex flex-col gap-1">
              <div className="flex justify-between items-start">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-lg font-bold text-[#1C1C1C]">{product.price}</span>
                  </div>
                  <span className="text-sm text-[#8B96A5] line-through decoration-1">{product.oldPrice}</span>
                </div>
                {/* Heart icon button in top right of content area */}
                <button className="p-2 border border-gray-200 rounded-md text-[#0D6EFD] hover:bg-blue-50 transition-colors">
                  <Heart size={18} />
                </button>
              </div>
              
              {/* Star Rating Row */}
              <div className="flex items-center gap-1 mt-1">
                <div className="flex text-[#FF9017]">
                  {[...Array(5)].map((_, i) => (
                    <Star 
                      key={i} 
                      size={14} 
                      fill={i < 4 ? "#FF9017" : "none"} 
                    />
                  ))}
                </div>
                <span className="text-sm text-[#FF9017] ml-1 font-medium">{product.rating}</span>
              </div>
              
              {/* Title & Category */}
              <h3 className="text-[#505050] text-[15px] mt-1 leading-snug line-clamp-2">
                {product.title}
              </h3>
              <p className="text-[#8B96A5] text-sm">
                {product.description}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Footer Controls */}
      <div className="mt-8 flex justify-end items-center gap-3">
        <div className="relative">
          <select className="appearance-none border border-gray-300 rounded-md px-4 py-2 pr-10 text-sm bg-white focus:outline-none cursor-pointer">
            <option>Show 10</option>
            <option>Show 20</option>
          </select>
          <ChevronDown size={16} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
        </div>

        <div className="flex border border-gray-300 rounded-md overflow-hidden bg-white shadow-sm">
          <button className="px-3 py-2 border-r border-gray-300 hover:bg-gray-50"><ChevronLeft size={18}/></button>
          <button className="px-4 py-2 bg-gray-100 font-bold border-r border-gray-300">1</button>
          <button className="px-4 py-2 border-r border-gray-300 hover:bg-gray-50">2</button>
          <button className="px-4 py-2 border-r border-gray-300 hover:bg-gray-50">3</button>
          <button className="px-3 py-2 hover:bg-gray-50"><ChevronRight size={18}/></button>
        </div>
      </div>
    </div>
  );
};

export default ProductGrid;