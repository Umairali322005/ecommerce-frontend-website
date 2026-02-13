import React from 'react';
import { Facebook, Twitter, Linkedin, Instagram, Youtube, ChevronUp, ShoppingBag } from 'lucide-react';

const Footer = () => {
  const footerLinks = [
    { title: "About", links: ["About Us", "Find store", "Categories", "Blogs"] },
    { title: "Partnership", links: ["About Us", "Find store", "Categories", "Blogs"] },
    { title: "Information", links: ["Help Center", "Money Refund", "Shipping", "Contact us"] },
    { title: "For users", links: ["Login", "Register", "Settings", "My Orders"] },
  ];

  return (
    <footer className="w-full bg-white pt-12">
      <div className="max-w-[1440px] mx-auto px-8 grid grid-cols-1 md:grid-cols-6 lg:grid-cols-12 gap-8 pb-12">
        
   
        <div className="lg:col-span-3">
          <div className="flex items-center gap-2 text-[#8cb7f5] mb-4">
            <div className="bg-[#8cb7f5] p-1.5 rounded-lg">
              <ShoppingBag size={24} className="text-white" />
            </div>
            <h2 className="text-2xl font-bold tracking-tight">Brand</h2>
          </div>
          <p className="text-[#505050] text-sm leading-relaxed mb-6 max-w-[240px]">
            Best information about the company gies here but now lorem ipsum is
          </p>
          <div className="flex gap-3">
            {[Facebook, Twitter, Linkedin, Instagram, Youtube].map((Icon, idx) => (
              <span key={idx} className="bg-[#bdc3c7] text-white p-2 rounded-full cursor-pointer hover:bg-[#127fff] transition-all">
                <Icon size={18} />
              </span>
            ))}
          </div>
        </div>


        {footerLinks.map((section, idx) => (
          <div key={idx} className="lg:col-span-2">
            <h4 className="font-bold text-[#1c1c1c] mb-4">{section.title}</h4>
            <ul className="text-[#8b96a5] space-y-2.5 text-sm">
              {section.links.map((link, i) => (
                <li key={i} className="hover:text-[#127fff] cursor-pointer">{link}</li>
              ))}
            </ul>
          </div>
        ))}

  
        <div className="lg:col-span-1">
          <h4 className="font-bold text-[#1c1c1c] mb-4 whitespace-nowrap">Get app</h4>
          <div className="flex flex-col gap-2">
            <img src="https://upload.wikimedia.org/wikipedia/commons/3/3c/Download_on_the_App_Store_Badge.svg" alt="App Store" className="w-32 cursor-pointer hover:opacity-80 transition-opacity" />
            <img src="https://upload.wikimedia.org/wikipedia/commons/7/78/Google_Play_Store_badge_EN.svg" alt="Google Play" className="w-32 cursor-pointer hover:opacity-80 transition-opacity" />
          </div>
        </div>
      </div>

     
      <div className="bg-[#eff2f4] border-t border-gray-200 py-5 px-8">
        <div className="max-w-[1440px] mx-auto flex justify-between items-center text-[#606060] text-sm">
          <p>© 2023 Ecommerce.</p>
          <div className="flex items-center gap-1 cursor-pointer hover:text-black transition-colors">
             <img src="https://flagcdn.com/w20/us.png" alt="USA Flag" className="w-5 h-3 object-cover rounded-sm" />
             <span>English</span>
             <ChevronUp size={16} />
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;