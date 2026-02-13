import React, { useState } from 'react';
import { Star, Check, MessageSquare, ShoppingBag, ShieldCheck, Globe, Heart } from 'lucide-react';
import techImage from '../assets/Image/tech/image33.png';

const ProductDetail = () => {
  const [activeTab, setActiveTab] = useState('Description');

  // Related products data to ensure the sidebar doesn't crash
  const relatedProducts = [
    { id: 1, title: "Men Blazers Sets Elegant Formal", price: "$7.00 - $99.50" },
    { id: 2, title: "Men Shirt Sleeve Polo Contrast", price: "$7.00 - $99.50" },
    { id: 3, title: "Apple Watch Series Space Gray", price: "$7.00 - $99.50" },
    { id: 4, title: "Basketball Crew Socks Long Stuff", price: "$7.00 - $99.50" },
    { id: 5, title: "New Summer Men's castrol T-Shirts", price: "$7.00 - $99.50" },
  ];

  return (
    <div className="bg-[#F7FAFC] min-h-screen p-4 md:px-16 py-8 font-sans">
      {/* Breadcrumbs */}
      <nav className="text-sm text-[#8B96A5] mb-6">
        Home &gt; Clothings &gt; Men's wear &gt; <span className="text-gray-600">Summer clothing</span>
      </nav>

      {/* Main Product Card */}
      <div className="bg-white border border-gray-200 rounded-md p-6 grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left: Gallery */}
        <div className="lg:col-span-4 flex flex-col gap-4">
          <div className="border border-gray-200 rounded-md p-4 flex items-center justify-center h-[380px]">
             <img src={techImage} alt="Main" className="max-h-full object-contain" />
          </div>
          <div className="grid grid-cols-6 gap-2">
            {[...Array(6)].map((_, i) => (
              <div key={i} className="border border-gray-200 rounded p-1 cursor-pointer hover:border-[#0D6EFD] transition-colors">
                <img src={techImage} alt="thumb" className="w-full object-contain" />
              </div>
            ))}
          </div>
        </div>

        {/* Middle: Info */}
        <div className="lg:col-span-5">
          <div className="flex items-center gap-2 text-[#00B517] mb-2 font-medium">
            <Check size={18} /> <span>In stock</span>
          </div>
          <h1 className="text-xl font-semibold text-[#1C1C1C] mb-3 leading-tight">
            Mens Long Sleeve T-shirt Cotton Base Layer Slim Muscle
          </h1>
          
          <div className="flex items-center gap-4 text-sm mb-4">
            <div className="flex text-[#FF9017] items-center gap-1">
              {[...Array(5)].map((_, i) => (
                <Star key={i} size={16} fill={i < 4 ? "#FF9017" : "none"} />
              ))}
              <span className="ml-1 font-medium">9.3</span>
            </div>
            <div className="text-[#8B96A5] flex items-center gap-1">
              <MessageSquare size={16} /> 32 reviews
            </div>
            <div className="text-[#8B96A5] flex items-center gap-1">
              <ShoppingBag size={16} /> 154 sold
            </div>
          </div>

          {/* Pricing Grid */}
          <div className="bg-[#FFF0DF] p-4 flex mb-6 rounded-sm">
            <div className="flex-1">
              <p className="text-[#FA3434] text-xl font-bold">$98.00</p>
              <p className="text-xs text-[#8B96A5]">50-100 pcs</p>
            </div>
            <div className="flex-1 border-l border-[#FAD3A5] px-6">
              <p className="text-[#1C1C1C] text-xl font-bold">$90.00</p>
              <p className="text-xs text-[#8B96A5]">100-700 pcs</p>
            </div>
            <div className="flex-1 border-l border-[#FAD3A5] pl-6">
              <p className="text-[#1C1C1C] text-xl font-bold">$78.00</p>
              <p className="text-xs text-[#8B96A5]">700+ pcs</p>
            </div>
          </div>

          <div className="space-y-4 text-sm border-b border-gray-100 pb-6">
            <div className="flex"><span className="w-32 text-[#8B96A5]">Price:</span> <span className="text-[#505050]">Negotiable</span></div>
            <div className="flex"><span className="w-32 text-[#8B96A5]">Type:</span> <span className="text-[#505050]">Classic shoes</span></div>
            <div className="flex"><span className="w-32 text-[#8B96A5]">Material:</span> <span className="text-[#505050]">Plastic material</span></div>
            <div className="flex"><span className="w-32 text-[#8B96A5]">Design:</span> <span className="text-[#505050]">Modern nice</span></div>
          </div>
        </div>

        {/* Right: Supplier Card */}
        <div className="lg:col-span-3">
          <div className="border border-gray-200 rounded-md p-4 bg-white shadow-sm">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 bg-[#C6F3F1] rounded-md flex items-center justify-center text-[#4CA7A7] font-bold text-xl">R</div>
              <div>
                <p className="text-[#1C1C1C] font-medium leading-tight text-sm">Supplier</p>
                <p className="text-[#1C1C1C] text-sm">Guanjoi Trading LLC</p>
              </div>
            </div>
            <div className="space-y-3 text-sm text-[#8B96A5] border-t pt-4">
              <div className="flex items-center gap-2">🇩🇪 <span>Germany, Berlin</span></div>
              <div className="flex items-center gap-2"><ShieldCheck size={16}/> <span>Verified Seller</span></div>
              <div className="flex items-center gap-2"><Globe size={16}/> <span>Worldwide shipping</span></div>
            </div>
            <button className="w-full bg-[#0D6EFD] text-white py-2 rounded-md mt-6 font-medium hover:bg-blue-700 transition-colors">Send inquiry</button>
            <button className="w-full border border-gray-200 text-[#0D6EFD] py-2 rounded-md mt-2 font-medium hover:bg-gray-50">Seller's profile</button>
          </div>
          <button className="flex items-center justify-center gap-2 w-full text-[#0D6EFD] mt-4 font-medium hover:underline">
            <Heart size={18} /> Save for later
          </button>
        </div>
      </div>

      {/* Tabs & Sidebar */}
      <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-9 bg-white border border-gray-200 rounded-md shadow-sm h-fit">
          <div className="flex border-b border-gray-200">
            {['Description', 'Reviews', 'Shipping', 'About seller'].map(tab => (
              <button 
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-6 py-4 text-sm font-medium transition-all ${activeTab === tab ? 'text-[#0D6EFD] border-b-2 border-[#0D6EFD]' : 'text-[#8B96A5] hover:text-[#505050]'}`}
              >
                {tab}
              </button>
            ))}
          </div>
          <div className="p-6">
            <div className="text-[#505050] text-sm leading-relaxed space-y-4">
              <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.</p>
              
              <table className="w-full max-w-md border border-gray-200 mt-4">
                <tbody className="divide-y divide-gray-200">
                  <tr><td className="p-3 bg-[#F7FAFC] w-1/2 text-[#8B96A5]">Model</td><td className="p-3 text-[#505050]">#8786867</td></tr>
                  <tr><td className="p-3 bg-[#F7FAFC] text-[#8B96A5]">Style</td><td className="p-3 text-[#505050]">Classic style</td></tr>
                  <tr><td className="p-3 bg-[#F7FAFC] text-[#8B96A5]">Certificate</td><td className="p-3 text-[#505050]">ISO-898921212</td></tr>
                  <tr><td className="p-3 bg-[#F7FAFC] text-[#8B96A5]">Size</td><td className="p-3 text-[#505050]">34mm x 450mm</td></tr>
                </tbody>
              </table>

              <ul className="mt-6 space-y-2">
                {["Some great feature name here", "Lorem ipsum dolor sit amet", "Duis aute irure dolor"].map((item, idx) => (
                  <li key={idx} className="flex items-center gap-2 text-[#8B96A5]">
                    <Check size={16} className="text-[#8B96A5]"/> {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* You May Like */}
        <div className="lg:col-span-3 bg-white border border-gray-200 rounded-md p-4 h-fit shadow-sm">
          <h3 className="font-semibold text-[#1C1C1C] mb-4">You may like</h3>
          {relatedProducts.map((item) => (
            <div key={item.id} className="flex gap-3 mb-4 last:mb-0 cursor-pointer group">
              <div className="w-16 h-16 border border-gray-200 rounded-md p-1 flex-shrink-0">
                <img src={techImage} alt="related" className="w-full h-full object-contain" />
              </div>
              <div className="flex flex-col justify-center">
                <p className="text-sm text-[#505050] line-clamp-2 group-hover:text-[#0D6EFD] leading-snug">{item.title}</p>
                <p className="text-sm text-[#8B96A5] mt-1">{item.price}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;