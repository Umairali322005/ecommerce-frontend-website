import React from 'react';
import { Handbag, User2Icon, Heart, MessageCircle, ShoppingCart, Menu, ChevronDown } from 'lucide-react';

const Header1 = () => {
  const linkStyle = "relative hover:text-blue-600 transition-colors after:absolute after:bottom-[-4px] after:left-0 after:h-[2px] after:w-0 after:bg-blue-600 after:transition-all hover:after:w-full";

  return (
    <header className='w-full bg-white flex flex-col rounded p-4'>
      <nav className='w-full flex justify-between  items-center h-[86px] border-b border-gray-200'>
        <div className='flex gap-3 items-center text-blue-600'>
          <div className='bg-blue-600 w-10 h-10 flex items-center justify-center rounded text-white'>
            <Handbag size={20}/>
          </div>
          <h1 className='text-2xl font-extrabold'>Brand</h1>
        </div>

        <div className='hidden lg:flex w-[665px] h-[40px] rounded overflow-hidden border-2 border-blue-600 relative'>
          <input type="text" placeholder='Search' className='h-full flex-grow px-4 outline-none' />
          <select className='border-l-2 border-blue-600 h-full outline-none bg-transparent px-2'>
            <option>All Category</option>
          </select>
          <button className='bg-blue-600 text-white px-6 h-full font-medium'>Search</button>
        </div>

        <div className='flex gap-5 text-gray-500'>
          <div className='flex flex-col items-center cursor-pointer hover:text-blue-600'>
            <User2Icon size={20}/>
            <p className='text-xs'>Profile</p>
          </div>
          <div className='flex flex-col items-center cursor-pointer hover:text-blue-600'>
            <Heart size={20}/>
            <p className='text-xs'>Order</p>
          </div>
          <div className='flex flex-col items-center cursor-pointer hover:text-blue-600'>
            <MessageCircle size={20}/>
            <p className='text-xs'>Message</p>
          </div>
          <div className='flex flex-col items-center cursor-pointer hover:text-blue-600'>
            <ShoppingCart size={20}/>
            <p className='text-xs'>My Cart</p>
          </div>
        </div>
      </nav>

      <nav className='w-full bg-white flex justify-between h-[56px] border-b border-gray-200 items-center overflow-x-auto'>
        <div className='flex items-center gap-6 font-medium text-gray-700 whitespace-nowrap'>
          <div className='flex items-center gap-2 cursor-pointer'>
            <Menu size={20}/>
            <span className='font-bold'>All Category</span>
          </div>
          <a href='#' className={linkStyle}>Hot Offers</a>
          <a href='#' className={linkStyle}>Gift Boxes</a>
          <a href='#' className={linkStyle}>Projects</a>
          <a href='#' className={linkStyle}>Menu item</a>
          
          <div className='flex items-center gap-1 cursor-pointer hover:text-blue-600'>
            <span>Help</span>
            <ChevronDown size={16}/>
          </div>
        </div>

        <div className='flex gap-5 font-medium ml-4'>
          <select className='bg-transparent outline-none cursor-pointer'>
            <option>English, USD</option>
          </select>
          <select className='bg-transparent outline-none cursor-pointer'>
            <option>Ship To</option>
          </select>
        </div>
      </nav>
    </header>
  );
}

export default Header1;