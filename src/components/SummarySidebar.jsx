import React from 'react';

const SummarySidebar = () => {
  return (
    <div className="flex flex-col gap-4">
      {/* Coupon Box */}
      <div className="bg-white border border-gray-200 rounded-md p-4 shadow-sm">
        <p className="text-sm text-gray-600 mb-2">Have a coupon?</p>
        <div className="flex border border-gray-200 rounded-md overflow-hidden">
          <input type="text" placeholder="Add coupon" className="w-full px-3 py-2 outline-none text-sm" />
          <button className="text-[#0D6EFD] border-l px-4 font-medium hover:bg-gray-50">Apply</button>
        </div>
      </div>

      {/* Checkout Box */}
      <div className="bg-white border border-gray-200 rounded-md p-4 shadow-sm">
        <div className="space-y-2 mb-4">
          <div className="flex justify-between text-[#505050]"><span>Subtotal:</span> <span>$1403.97</span></div>
          <div className="flex justify-between text-[#FA3434]"><span>Discount:</span> <span>-$60.00</span></div>
          <div className="flex justify-between text-[#00B517]"><span>Tax:</span> <span>+$14.00</span></div>
          <hr className="border-gray-100" />
          <div className="flex justify-between font-bold text-lg text-[#1C1C1C]"><span>Total:</span> <span>$1357.97</span></div>
        </div>
        <button className="w-full bg-[#00B517] text-white py-3 rounded-md font-bold text-lg hover:bg-green-600 transition-colors">
          Checkout
        </button>
        <div className="flex justify-center gap-2 mt-4 opacity-60">
           {/* Replace with payment icon SVGs or Images */}
           <div className="w-8 h-5 bg-gray-200 rounded"></div>
           <div className="w-8 h-5 bg-gray-200 rounded"></div>
           <div className="w-8 h-5 bg-gray-200 rounded"></div>
        </div>
      </div>
    </div>
  );
};

export default SummarySidebar;