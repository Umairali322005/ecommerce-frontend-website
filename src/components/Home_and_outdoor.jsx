import React from 'react'

const Home_and_outdoor = (props) => {
    const products = props.home || props.gadgets || [];

    return (
        <div className='w-full h-[257px] mt-5 grid grid-cols-5 grid-rows-2 border border-gray-200 bg-white overflow-hidden'>
            <div 
                style={{ backgroundImage: `url(${props.banner})` }} 
                className='row-span-2 p-5 bg-center bg-cover border-r border-gray-200 flex flex-col items-start'
            >
                <h3 className='font-bold text-xl w-32 mb-4'>{props.title}</h3>
                <button className='bg-white text-black font-semibold px-4 py-2 rounded-md shadow-sm hover:bg-gray-100 transition-colors'>
                    Source Now
                </button>
            </div>
            {products.map((item, index) => (
                <div 
                    key={index}
                    className='relative p-4 border-r border-b border-gray-200 hover:shadow-md transition-shadow group cursor-pointer bg-white'
                >
                    <div className='flex flex-col'>
                        <h4 className='font-medium text-[16px] text-black leading-tight'>{item.title}</h4>
                        <p className='text-sm text-gray-400 mt-1'>From <br/> USD {item.price}</p>
                    </div>
                    
                    <img 
                        className='absolute bottom-2 right-2 w-16 h-16 object-contain group-hover:scale-110 transition-transform' 
                        src={item.src}
                        alt={item.title} 
                    />
                </div>
            ))}
        </div>
    )
}

export default Home_and_outdoor;