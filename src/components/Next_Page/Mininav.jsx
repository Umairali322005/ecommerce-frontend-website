import { MenuIcon } from 'lucide-react'
import React from 'react'


const Mininav = () => {
  return (
      <div className='h-[64px]  w-[900px] rounded border-[1px] border-gray-300 px-2 py-4 flex justify-between items-center mr-5'>
   <div>
    <p className=' font-normal'>1230 items in<span className='font-bold uppercase'> Mobile accesorries</span></p>
   </div>
   <div>
   <div className='flex gap-3'>
     <div className='flex gap-4 items-center'>
         <input className='w-5 h-5' type="checkbox" />
     <label className='font-semibold' >Varified Only</label>
    </div>
    <select className='px-3 py-2 border-[1px] border-gray-300 rounded w-40'>
        <option className='font-normal text-xl' value="">Featured</option>
    </select>
    <div className='flex justify-between items-center border-gray-300 rounded py-3'>
        <MenuIcon/>
    </div>
   </div>

   </div>
      </div>
  )
}

export default Mininav