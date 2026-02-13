import React from 'react'
import product1 from '../assets/Layout/alibaba/Image/cloth/21.png'



const Recommended = () => {
    const recommendedData = [
  { src: product1, price: "$10.30", title: "T-shirts with multiple colors for men" },
  { src: product1, price: "$12.50", title: "Casual slim fit summer t-shirt" },
  { src: product1, price: "$15.00", title: "Premium cotton basic tee" },
  { src: product1, price: "$9.99", title: "V-neck lightweight workout shirt" },
  { src: product1, price: "$18.25", title: "Graphic print urban streetwear" },
  { src: product1, price: "$11.40", title: "Soft-touch moisture wicking shirt" },
  { src: product1, price: "$14.60", title: "Classic crew neck jersey tee" },
  { src: product1, price: "$13.10", title: "Breathable athletic performance top" },
  { src: product1, price: "$16.80", title: "Vintage wash relaxed fit t-shirt" },
  { src: product1, price: "$10.00", title: "Eco-friendly organic cotton tee" },
];
  return (
    <div  >
        <h2 className='font-semibold text-xl mb-5 mt-5'>Recommended Items</h2>

        <div className='h-[696px] w-full   rounded mt-5 grid grid-cols-5 grid-rows-2 gap-2 shrink-0 gap-2 overflow-auto  '>
         {recommendedData.map((elem,idx)=>{
            return <div className='w-[200px] h-[300px] bg-white flex flex-col p-2 justify-center border-[1px] border-gray-200 rounded cursor-pointer group'>
              <div className='w-50 h-50 overflow-hidden'>
                  <img className='group-hover:scale-110 transition-transform  object-fit object-cover' src={elem.src} alt="" />
              </div>
                <h2 className='font-bold'>{elem.price}</h2>
                <p className='text-gray-400 font-light'>{elem.title}</p>

            </div> 
              
           
         })}  
           
           
            
         
        </div>
    </div>
  )
}

export default Recommended