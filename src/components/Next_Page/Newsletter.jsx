import React from 'react';
import { Mail } from 'lucide-react';

const Newsletter = () => {
  return (
    <section className="w-full bg-[#f7f8f9] py-10 border-y border-gray-200">
      <div className="max-w-[1440px] mx-auto text-center px-4">
        <h3 className="text-xl font-bold text-[#1c1c1c]">Subscribe on our newsletter</h3>
        <p className="text-[#606060] mt-1 mb-6">
          Get daily news on upcoming offers from many suppliers all over the world
        </p>
        
        <form className="flex justify-center items-center gap-2 max-w-md mx-auto">
          <div className="relative flex-1">
            <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
            <input 
              type="email" 
              placeholder="Email" 
              className="w-full pl-10 pr-4 py-2.5 bg-white border border-gray-300 rounded-lg outline-none focus:border-blue-500 transition-colors"
            />
          </div>
          <button 
            type="submit" 
            className="bg-[#127fff] text-white px-6 py-2.5 rounded-lg font-bold hover:bg-blue-600 transition-colors shadow-sm"
          >
            Subscribe
          </button>
        </form>
      </div>
    </section>
  );
};

export default Newsletter;