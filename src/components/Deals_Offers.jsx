import React, { useState } from 'react'
import product1 from '../assets/Image/tech/image34.png'
import product2 from '../assets/Image/tech/image29.png'
import product3 from '../assets/Image/tech/image32.png'
import product4 from '../assets/Image/tech/image34.png'
import product5 from '../assets/Image/tech/image32.png'
import product6 from '../assets/Image/tech/image86.png'

const Deals_Offers = () => {
    const [Cards, setCards] = useState([{src:product1,category:'Laptop',Discount:'25%'},{src:product2,category:'HeadPhone',Discount:'35%'},{src:product3,category:'Ipad',Discount:'55%'},{src:product4,category:'Laptop',Discount:'20%'},{src:product5,category:'Ipad',Discount:'60%'},])
    
  return (
    <div className='mt-5 w-full h-[240px] bg-white border-[1px] border-gray-200 flex overflow-x-auto shrink-0'>
        <div className='w-1/5 border-r-[1px] border-gray-200 p-3'>
          
            <h3 className='font-bold text-xl'>Deals And Offers</h3>
          <p className='text-gray-400 font-sm text-sm'>Hygiene and equipments</p>
         <div className='flex mt-5 gap-2'>
             <div className='bg-gray-700 text-white flex justify-between items-center flex-col w-13 rounded'>
            <h4 className='font-bold text-xl'>04</h4>
            <p className='text-sm font-light text-gray-200'>Days</p>
          </div>
             <div className='bg-gray-700 text-white flex justify-between items-center flex-col w-13 rounded'>
            <h4 className='font-bold text-xl'>8</h4>
            <p className='text-sm font-light text-gray-200'>hours</p>
          </div>
             <div className='bg-gray-700 text-white flex justify-between items-center flex-col w-13 rounded'>
            <h4 className='font-bold text-xl'>30</h4>
            <p className='text-sm font-light text-gray-200'>minutes</p>
          </div>
             <div className='bg-gray-700 text-white flex justify-between items-center flex-col w-13 rounded'>
            <h4 className='font-bold text-xl'>24</h4>
            <p className='text-sm font-light text-gray-200'>seconds</p>
          </div>
         
          
         </div>
        
        </div>
      {Cards.map((elem, idx) => {
    return (
        <div key={idx} className='w-1/6 border-r-[1px] border-gray-200 flex flex-col justify-between items-center py-4'>
            <div className='flex flex-col gap-3 items-center'>
                <div className="h-24 flex items-center justify-center">
                    <img src={elem.src} alt="" className="max-h-full object-contain hover:scale-110 transition-transform" />
                </div>
                <p className='font-normal text-center'>{elem.category}</p>
            </div>

            <div className='bg-red-200 px-2 py-1 rounded-full h-8 flex justify-center items-center w-20 mb-2'>
                <p className='font-bold text-red-700'>{elem.Discount}</p>
            </div>
        </div>
    )
})}
        
    </div>
  )
}

export default Deals_Offers