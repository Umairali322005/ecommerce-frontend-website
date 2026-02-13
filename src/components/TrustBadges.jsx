import React from 'react';
import { ShieldCheck, MessageSquare, Truck } from 'lucide-react';

const TrustBadges = () => {
  const badges = [
    {
      icon: <ShieldCheck size={24} className="text-gray-400" />,
      title: "Secure payment",
      desc: "Have you ever finally just"
    },
    {
      icon: <MessageSquare size={24} className="text-gray-400" />,
      title: "Customer support",
      desc: "Have you ever finally just"
    },
    {
      icon: <Truck size={24} className="text-gray-400" />,
      title: "Free delivery",
      desc: "Have you ever finally just"
    }
  ];

  return (
    <div className="flex flex-wrap gap-8 mt-6">
      {badges.map((badge, index) => (
        <div key={index} className="flex items-center gap-3">
        
          <div className="w-12 h-12 bg-[#DEE2E7] rounded-full flex items-center justify-center flex-shrink-0">
            {badge.icon}
          </div>
          {/* Text Content */}
          <div>
            <h4 className="text-[#1C1C1C] font-medium text-sm leading-tight">
              {badge.title}
            </h4>
            <p className="text-[#8B96A5] text-sm">
              {badge.desc}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
};

export default TrustBadges;