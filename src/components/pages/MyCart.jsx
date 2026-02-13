import React from 'react';
import { ChevronLeft, Trash2, ArrowRight } from 'lucide-react';




import CartItem from '../CartItem';
import TrustBadges from '../TrustBadges';
import SummarySidebar from '../SummarySidebar';
import SavedForLater from '../SavedForLater';

const MyCart = () => {
  const cartProducts = [
    {
      id: 1,
      name: "T-shirts with multiple colors, for men and lady",
      size: "medium", color: "blue", material: "Plastic",
      seller: "Artel Market", price: 78.99, qty: 9
    },
    {
      id: 2,
      name: "T-shirts with multiple colors, for men and lady",
      size: "medium", color: "blue", material: "Plastic",
      seller: "Best factory LLC", price: 39.00, qty: 3
    },
    {
      id: 3,
      name: "T-shirts with multiple colors, for men and lady",
      size: "medium", color: "blue", material: "Plastic",
      seller: "Artel Market", price: 170.50, qty: 1
    }
  ];

  return (
    <div className="bg-[#F7FAFC] min-h-screen py-8 px-4 md:px-16 font-sans">
      <h2 className="text-2xl font-semibold text-[#1C1C1C] mb-6">My cart ({cartProducts.length})</h2>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Side: Cart Items List */}
        <div className="lg:col-span-9">
          <div className="bg-white border border-gray-200 rounded-md p-5 shadow-sm">
            <div className="flex flex-col gap-6">
              {cartProducts.map((product) => (
                 <CartItem key={product.id} product={product}/>
              ))}
            </div>

            {/* Bottom Actions */}
            <div className="mt-6 flex justify-between items-center border-t pt-6">
              <button className="flex items-center gap-2 bg-[#0D6EFD] text-white px-4 py-2 rounded-md font-medium hover:bg-blue-700 transition-colors">
                <ChevronLeft size={18}/> Back to shop
              </button>
              <button className="text-[#0D6EFD] border border-gray-200 px-4 py-2 rounded-md font-medium hover:bg-gray-50 transition-colors">
                Remove all
              </button>
            </div>
          </div>

          {/* Trust Badges */}
          <TrustBadges/>
        </div>

        {/* Right Side: Summary Sidebar */}
        <div className="lg:col-span-3">
          <SummarySidebar/>
        </div>
      </div>

      {/* Saved for Later Section */}
    <SavedForLater/>
      
    </div>
  );
};

export default MyCart;