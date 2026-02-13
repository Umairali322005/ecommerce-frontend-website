import React from 'react'
import bannerImg from '../assets/Image/backgrounds/Banner-board-800x420-2.png';
import { ChevronDown, Handbag, Heart, MessageCircle, ShoppingCart, User2Icon, Menu } from 'lucide-react';
const Banner1 = () => {
  return (
     <div className='w-full flex justify-center mt-5'>
        <div className='h-[400px] w-[100%] border border-gray-200 bg-white rounded flex justify-between  gap-4 overflow-hidden'>
          
          <div className='w-1/4 h-full flex flex-col text-gray-600'>
            {['Automobiles', 'Clothes and wear', 'Home interiors', 'Computer and tech', 'Tools, equipments', 'Sports and outdoor', 'Animal and pets', 'Machinery tools', 'More category'].map((item) => (
              <a 
                key={item}
                className='hover:bg-blue-100 hover:text-black font-medium rounded-lg w-full py-2 px-3 transition-colors' 
                href="#"
              >
                {item}
              </a>
            ))}
          </div>

          <div style={{ 
              backgroundImage: `url("${bannerImg}")`,
              backgroundPosition: 'center',
              backgroundSize: 'cover'
            }} className='flex-grow h-full  relative p-8'>
            <div className='max-w-[250px]'>
              <h2 className='text-2xl mt-4'>Latest trending</h2>
              <h1 className='text-3xl font-bold mb-4'>Electronic items</h1>
              <button className='bg-white text-black px-4 py-2 rounded-md font-medium hover:bg-gray-100 transition-colors'>
                Learn more
              </button>
            </div>
          </div>

          <div className='w-1/5 h-full flex flex-col gap-3'>
            <div className='bg-blue-100 rounded-l-2xl p-4 flex flex-col gap-2'>
              <div className='flex items-center gap-3'>
                <div className='bg-blue-300 rounded-full p-2'><User2Icon size={20}/></div>
                <p className='text-sm'>Hi, user <br/> let's get started</p>
              </div>
              <button className='bg-blue-600 text-white w-full py-1.5 rounded-md text-sm'>Join now</button>
              <button className='bg-white text-blue-600 border border-gray-200 w-full py-1.5 rounded-md text-sm'>Log in</button>
            </div>
            
            <div className='bg-orange-500 rounded-l-2xl p-4 text-white flex-grow'>
              <p>Get US $10 off with a new supplier</p>
            </div>

            <div className='bg-teal-400 rounded-l-2xl p-4 text-white flex-grow'>
              <p>Send quotes with supplier preferences</p>
            </div>
          </div>

        </div>
      </div>
  )
}

export default Banner1