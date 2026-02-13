import { ChevronLeft, ChevronRight, MenuIcon, Sidebar } from 'lucide-react'
import React from 'react'
import Sidebar1 from './Sidebar'
import Mininav from './Mininav'
import Card from './Card'
import Newsletter from './Newsletter'
import Footer from './Footer'

const ProductList = () => {
  return (
    <div >
    <div className='w-full h-[64px] -mt-4 pl-4' >
         <ul className='flex gap-3 text-gray-500 font-light text-sm ] '>
        <li>Home <ChevronRight className='inline w-4'/></li>
        <li>Home <ChevronRight className='inline  w-4'/></li>
        <li>Home <ChevronRight className='inline w-4'/></li>
        <li>Home <ChevronRight className='inline w-4'/></li>
     </ul>
    </div>

    <div className='flex justify-between' >
      <Sidebar1/>
      <div className='flex flex-col w-[900px] mr-5'>
        <Mininav/>
        <Card/>
        
      </div>

      
    
    </div>
    <div className='flex justify-end mr-5 mb-10 px-3 py-2 gap-2 '>
     
          <div className='border-gray-300 border-[1px] rounded px-1'>
              <select className='py-2 px-4 ' name="" id="">
            <option>show 10</option>
        </select>

          </div>

          <ul className='flex  border-[1px] border-gray-300 rounded overflow-hidden'>
            <li className='py-2 px-3 border-r-[1px] border-gray-200'><ChevronLeft/> </li>
            <li className=' py-2 px-3 border-r-[1px] border-gray-200'>1</li>
            <li className=' active py-2 px-3 border-r-[1px] border-gray-200'>1</li>
            <li className='py-2 px-3 border-r-[1px] border-gray-200'>1</li>
            <li className='py-2 px-3 border-r-[1px] border-gray-200'><ChevronRight/> </li>
           
            
          </ul>
       
    </div>
   




    </div>
  )
}

export default ProductList