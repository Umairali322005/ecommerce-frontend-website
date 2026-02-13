import React from 'react';
import { 
  Facebook, Twitter, Linkedin, Instagram, Youtube, 
  Mail, ChevronUp 
} from 'lucide-react';

const FooterSection = () => {
  const regions = [
    { name: 'Arabic Emirates', site: 'shopname.ae', flag: '🇦🇪' },
    { name: 'Australia', site: 'shopname.ae', flag: '🇦🇺' },
    { name: 'United States', site: 'shopname.ae', flag: '🇺🇸' },
    { name: 'Russia', site: 'shopname.ru', flag: '🇷🇺' },
    { name: 'Italy', site: 'shopname.it', flag: '🇮🇹' },
    { name: 'Denmark', site: 'denmark.com.dk', flag: '🇩🇰' },
    { name: 'France', site: 'shopname.com.fr', flag: '🇫🇷' },
    { name: 'Arabic Emirates', site: 'shopname.ae', flag: '🇦🇪' },
    { name: 'China', site: 'shopname.ae', flag: '🇨🇳' },
    { name: 'Great Britain', site: 'shopname.co.uk', flag: '🇬🇧' },
  ];

  return (
    <div className="bg-[#f8f9fa] font-sans mt-5">
      <section className="max-w-[1180px] mx-auto py-10 px-4">
        <h2 className="text-xl font-bold mb-6 text-[#1C1C1C]">Suppliers by region</h2>
        <div className="grid grid-cols-2 md:grid-cols-5 gap-y-4 gap-x-2">
          {regions.map((region, idx) => (
            <div key={idx} className="flex items-center gap-3">
              <span className="text-2xl">{region.flag}</span>
              <div>
                <p className="text-sm text-[#1C1C1C] leading-none">{region.name}</p>
                <p className="text-xs text-[#8B96A5]">{region.site}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
      
      
    </div>
  );
};

export default FooterSection;