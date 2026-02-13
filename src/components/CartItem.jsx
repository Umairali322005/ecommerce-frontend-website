import React from 'react';

const CartItem = ({ product }) => {
  return (
    <div className="flex flex-col md:flex-row gap-4 py-4 border-b last:border-b-0 border-gray-100">
      <div className="w-24 h-24 bg-[#F7FAFC] border border-gray-200 rounded-md p-2 flex-shrink-0">
        <div className="w-full h-full bg-gray-200 rounded animate-pulse"></div> {/* Placeholder for Image */}
      </div>
      
      <div className="flex-grow">
        <h4 className="text-[#1C1C1C] font-medium mb-1">{product.name}</h4>
        <p className="text-[#8B96A5] text-sm">Size: {product.size}, Color: {product.color}, Material: {product.material}</p>
        <p className="text-[#8B96A5] text-sm mb-3">Seller: {product.seller}</p>
        
        <div className="flex gap-2">
          <button className="text-[#FA3434] text-xs border border-gray-200 px-2 py-1 rounded hover:bg-red-50">Remove</button>
          <button className="text-[#0D6EFD] text-xs border border-gray-200 px-2 py-1 rounded hover:bg-blue-50">Save for later</button>
        </div>
      </div>

      <div className="flex flex-col items-end gap-2">
        <p className="font-semibold text-[#1C1C1C]">${product.price}</p>
        <select className="border border-gray-200 rounded-md p-1 text-sm outline-none bg-white">
          <option>Qty: {product.qty}</option>
          {[1,2,3,4,5,6,7,8,9,10].map(n => <option key={n} value={n}>{n}</option>)}
        </select>
      </div>
    </div>
  );
};

export default CartItem;