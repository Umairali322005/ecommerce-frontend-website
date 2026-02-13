import React from 'react'
import image from '../assets/Image/backgrounds/Maskgroup.png'
import { SearchIcon } from 'lucide-react'
import { Send, ShieldCheck, Search, Settings } from 'lucide-react';

const OurExtraServices = () => {
    
// Import your background images


const servicesData = [
  {
    id: 1,
    title: "Source from Industry Hubs",
    icon: <Search size={20} />,
    image: image
  },
  {
    id: 2,
    title: "Customize Your Products",
    icon: <Settings size={20} />,
    image: image
  },
  {
    id: 3,
    title: "Fast, Reliable Shipping by Ocean or Air",
    icon: <Send size={20} />,
    image: image
  },
  {
    id: 4,
    title: "Product Monitoring and Inspection",
    icon: <ShieldCheck size={20} />,
    image: image
  }
];
  return (
    <div className='mt-5 '>
       
            <h2 className='font-bold text-xl mb-5'>Our extra Serivices</h2>
            <div className='w-full flex gap-3 '>
                {servicesData.map((elem,idx)=>{
                return <div className='w-[280px] h-[220px] overflow-hidden
                rounded bg-white relative'> 
               
                    <img className='opacity-100'  src={elem.image} alt="" />

                    <p className=' text-xl p-4 text-wrap'>{elem.title}</p>
            <div className='w-13 h-13 rounded-full bg-blue-200 flex justify-center items-center absolute top-[40%] right-3'>
               {elem.icon}
            </div>
            </div>
            })}
            </div>
            

        
    </div>
  )
}

export default OurExtraServices