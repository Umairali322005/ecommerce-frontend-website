import { ChevronUp, ChevronDown, Star } from 'lucide-react'
import React, { useState } from 'react'
import PriceRange from './PriceRange'

const Sidebar1 = () => {

  const [openSections, setOpenSections] = useState({
    category: true,
    brands: true,
    features: true,
    condition: true,
    ratings: true,
  });

  // 2. Toggle function
  const toggleSection = (section) => {
    setOpenSections((prev) => ({
      ...prev,
      [section]: !prev[section],
    }));
  };

  return (
    <div className='w-[240px] h-auto'>
      {/* --- Category Section --- */}
      <div className='ml-4 flex flex-col gap-4 border-t-[1px] border-gray-300 pt-4 mb-4'>
        <div 
          className='flex justify-between items-center cursor-pointer' 
          onClick={() => toggleSection('category')}
        >
          <h2 className='font-bold text-xl'>Category</h2>
          {openSections.category ? <ChevronUp /> : <ChevronDown />}
        </div>
        
        {openSections.category && (
          <div className='flex flex-col gap-4 animate-in fade-in duration-300'>
            <p className='font-normal text-gray-400'>Mobile Accessories</p>
            <p className='font-normal text-gray-400'>Tablets</p>
            <p className='font-normal text-gray-400'>Laptops</p>
            <p className='font-normal text-gray-400'>Smartwatches</p>
            <a href="#" className='text-blue-600 hover:underline'>See All</a>
          </div>
        )}
      </div>

      {/* --- Brands Section --- */}
      <div className='ml-4 flex flex-col gap-4 border-t-[1px] border-gray-300 pt-4 mb-4'>
        <div 
          className='flex justify-between items-center cursor-pointer' 
          onClick={() => toggleSection('brands')}
        >
          <h2 className='font-bold text-xl'>Brands</h2>
          {openSections.brands ? <ChevronUp /> : <ChevronDown />}
        </div>

        {openSections.brands && (
          <div className='flex flex-col gap-4'>
            {['Samsung', 'Apple', 'Poco', 'Huawei'].map((brand) => (
              <div key={brand} className='flex gap-4 items-center h-6'>
                <input className='w-5 h-5 cursor-pointer' type="checkbox" id={brand} />
                <label className='font-medium cursor-pointer' htmlFor={brand}>{brand}</label>
              </div>
            ))}
            <a href="#" className='text-blue-600 hover:underline'>See All</a>
          </div>
        )}
      </div>

      {/* --- Features Section (Price Range inside) --- */}
      <div className='ml-4 flex flex-col gap-4 border-t-[1px] border-gray-300 pt-4 mb-4'>
        <div 
          className='flex justify-between items-center cursor-pointer' 
          onClick={() => toggleSection('features')}
        >
          <h2 className='font-bold text-xl'>Features</h2>
          {openSections.features ? <ChevronUp /> : <ChevronDown />}
        </div>

        {openSections.features && (
          <div className='flex flex-col gap-4'>
            {['Metallic back', 'Black', '8Gb Ram', 'Super Power'].map((feat) => (
              <div key={feat} className='flex gap-4 items-center h-6'>
                <input className='w-5 h-5' type="checkbox" id={feat} />
                <label className='font-medium' htmlFor={feat}>{feat}</label>
              </div>
            ))}
            <a href="#" className='text-blue-600 hover:underline'>See All</a>
            <PriceRange />
          </div>
        )}
      </div>

      {/* --- Condition Section --- */}
      <div className='ml-4 flex flex-col gap-4 border-t-[1px] border-gray-300 pt-4 mb-4'>
        <div 
          className='flex justify-between items-center cursor-pointer' 
          onClick={() => toggleSection('condition')}
        >
          <h2 className='font-bold text-xl'>Condition</h2>
          {openSections.condition ? <ChevronUp /> : <ChevronDown />}
        </div>

        {openSections.condition && (
          <div className='flex flex-col gap-4'>
            {['New', 'Used', 'Refurbished'].map((cond) => (
              <div key={cond} className='flex gap-4 items-center h-6'>
                <input className='w-5 h-5 cursor-pointer' type="radio" name="condition" id={cond} />
                <label className='font-medium cursor-pointer' htmlFor={cond}>{cond}</label>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* --- Ratings Section --- */}
      <div className='ml-4 flex flex-col gap-4 border-t-[1px] border-gray-300 border-b-[1px] pt-4 pb-4'>
        <div 
          className='flex justify-between items-center cursor-pointer' 
          onClick={() => toggleSection('ratings')}
        >
          <h2 className='font-bold text-xl'>Ratings</h2>
          {openSections.ratings ? <ChevronUp /> : <ChevronDown />}
        </div>

        {openSections.ratings && (
          <div className='flex flex-col gap-4'>
            {[5, 4, 3, 2].map((stars) => (
              <div key={stars} className='flex gap-4 items-center'>
                <input className='w-4 h-4' type="checkbox" />
                <div className='flex text-[#FF9017]'>
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={16} fill={i < stars ? "#FF9017" : "none"} />
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

export default Sidebar1;