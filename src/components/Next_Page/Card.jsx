import React from 'react'
import image from '../../assets/Image/tech/6.png'
import { Star } from 'lucide-react'

const Card = () => {
    const productData = [
  {
    src: image,
    title: "Canon Camera EOS 2000, Black 10x zoom",
    price: 998.00,
    description: "Professional DSLR camera with high-resolution sensor and 4K video capabilities for stunning photography."
  },
  {
    src: image,
    title: "GoPro HERO6 4K Action Camera Black",
    price: 799.00,
    description: "Waterproof rugged action camera featuring advanced stabilization and voice control for ultimate adventure recording."
  },
  {
    src: image,
    title: "MacBook Pro M2 13-inch Space Gray",
    price: 1299.00,
    description: "Powerful laptop with long-lasting battery life and fast processing speed for professional creative tasks."
  },
  {
    src: image,
    title: "Sony WH-1000XM5 Noise Cancelling Headphones",
    price: 348.00,
    description: "Premium wireless headphones offering industry-leading noise cancellation and superior high-resolution audio quality experience."
  },
  {
    src: image,
    title: "Samsung Galaxy Watch 6 Bluetooth",
    price: 329.00,
    description: "Modern smartwatch with personalized sleep coaching and heart monitoring features for a healthier lifestyle."
  },
  {
    src: image,
    title: "Dell XPS 15 Laptop InfinityEdge Display",
    price: 1450.00,
    description: "High-performance Windows laptop with a stunning edge-to-edge display and powerful graphics for intensive work."
  }
];

  return (
   <div>
    {productData.map((elem,idx)=>{
        return  <div key={idx} className='px-4 py-2 bg-white rounded-xl border-[1px] border-gray-300 mt-4 group '>
        <div className='flex justify-between items-center'>
            <div className='w-100 overflow-hidden group'>
                <img className='object-cover object-center w-30 group-hover:scale-110 transition-transform' src={elem.src} alt="" />
            </div>
           <div>
             <div className='w-170 flex flex-col gap-2'>
                <h4 className='text-xl font-light mb-1 '>{elem.title}</h4>
                <h2 className='font-bold text-xl'>{elem.price}</h2>
                <div className='flex'>
                    <Star className='text-orange-400'/>
                    <Star/>
                    <Star/>
                    <Star/>
                </div>
                <p className='text-gray-600'>
                    {elem.description}
                </p>
                <a className='text-xl text-blue-600 mb-3' href='#'>View Details</a>
            </div>
           </div>
        </div>

    </div>
    })}
   </div>
  )
}

export default Card